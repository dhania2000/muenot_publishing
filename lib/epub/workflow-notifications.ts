export type WorkflowNoticePayload={noticeId:string}
import 'server-only'
import {enqueueBackgroundJobInTransaction,type BackgroundJob} from '@/lib/background-jobs'
import {withTransaction} from '@/lib/db'
import {currentTenantId,runForTenant} from '@/lib/tenant-scope'
import {sendMail} from '@/lib/mailer'
import {JobCancelledError} from '@/lib/job-retry-policy'
import {projectRow} from './workbench-store'
import {inputHash} from './input-common'
import type {WorkflowState} from './production-workflow'
import type {WorkflowCommand} from './workflow-action'
import type {PoolConnection} from 'mysql2/promise'
export function workflowEmailState(){return process.env.EPUB_WORKFLOW_EMAIL_ENABLED!=='true'?'disabled':process.env.RESEND_API_KEY&&process.env.EMAIL_FROM?'queued':'configuration_required'}
const categories:Partial<Record<WorkflowCommand['kind'],'stage'|'blocks'|'approvals'|'sla'|'delivery'>>={initialize:'stage',transition:'stage',assign:'stage',accept_assignment:'stage',task:'stage',assess:'approvals',clarify:'blocks',resolve:'blocks',sla:'sla',review_sla:'sla',pause:'sla',resume:'sla',quote:'approvals',revision:'blocks',job:'blocks'}
export async function queueWorkflowNotices(conn:PoolConnection,p:any,workflow:WorkflowState,version:number,command:WorkflowCommand,actorId:number){
 const category=command.kind==='transition'&&command.to==='delivered'?'delivery':categories[command.kind];if(!category)return
 const staffOnly=command.kind==='clarify'&&command.visibility==='staff',recipients=[...new Set([...(staffOnly?[]:[Number(p.created_by)]),...workflow.assignments.map(a=>a.userId)])],tenant=currentTenantId(),mailStatus=workflowEmailState()
 for(const recipientId of recipients){if(workflow.preferences[String(recipientId)]?.[category]===false)continue;const [users]=await conn.query<any[]>("SELECT id FROM users WHERE tenant_id=? AND id=? AND status='active'",[tenant,recipientId]);if(!users.length)continue;const h=inputHash(`${tenant}:${p.id}:${p.revision}:${version}:${recipientId}:${category}`),id=`${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20,32)}`
  const [inserted]=await conn.query<any>('INSERT IGNORE INTO conversion_workflow_notices (tenant_id,id,project_id,project_revision,workflow_version,recipient_id,kind,mail_status) VALUES (?,?,?,?,?,?,?,?)',[tenant,id,p.id,p.revision,version,recipientId,category,mailStatus]);if(!inserted.affectedRows||mailStatus!=='queued')continue
  const job=await enqueueBackgroundJobInTransaction(conn as any,{jobType:'epub.workflow_notice',tenantId:tenant,payload:{noticeId:id},idempotencyKey:'epub-workflow-notice:'+id,createdBy:actorId,triggerSource:'system',priority:5,maxAttempts:3,timeoutSeconds:30,concurrencyKey:'epub:workflow-notices:'+tenant,concurrencyLimit:1});await conn.query('UPDATE conversion_workflow_notices SET mail_job_id=? WHERE tenant_id=? AND id=?',[job.jobId,tenant,id])
 }
}
/** Fixed status template only; no manuscript, free-text clarification, guideline excerpt or signed URL. */
export function workflowNoticeTemplate(projectId:string,revision:number,kind:string,workflowVersion:number){return {subject:'EPUB project status update',text:`An EPUB project has a recorded ${kind} update.\nProject: ${projectId}\nProject revision: ${revision}\nProduction plan version: ${workflowVersion}\nSign in to the project portal to view the authorized current status and required action. This notice does not establish conversion, approval or delivery.`}}
export async function runWorkflowNoticeJob(payload:{noticeId:string},ctx:{job:BackgroundJob;signal:AbortSignal}){
 return runForTenant({tenantId:ctx.job.tenant_id},async()=>{
  const tenant=currentTenantId(),lease=async(conn:PoolConnection)=>{if(ctx.signal.aborted||ctx.job.cancel_requested)throw new JobCancelledError();const [rows]=await conn.query<any[]>("SELECT id FROM platform_background_jobs WHERE tenant_id=? AND id=? AND job_type='epub.workflow_notice' AND status='running' AND worker_id=? AND lease_expires_at>UTC_TIMESTAMP() AND cancel_requested=0 FOR UPDATE",[tenant,ctx.job.id,ctx.job.worker_id]);if(!rows.length)throw new JobCancelledError()}
  const packet=await withTransaction(async conn=>{
   await lease(conn);const [rows]=await conn.query<any[]>("SELECT n.*,u.email,u.role FROM conversion_workflow_notices n JOIN users u ON u.tenant_id=n.tenant_id AND u.id=n.recipient_id AND u.status='active' WHERE n.tenant_id=? AND n.id=? AND n.mail_job_id=? FOR UPDATE",[tenant,payload.noticeId,ctx.job.id]),n=rows[0];if(!n)throw Error('WORKFLOW_NOTICE_AUTHORITY_CHANGED');if(n.mail_status==='sent')return null
   const p=await projectRow(n.project_id,{userId:Number(n.recipient_id),role:n.role},conn),[owners]=await conn.query<any[]>("SELECT id FROM users WHERE tenant_id=? AND id=? AND status='active'",[tenant,p.created_by]);if(!owners.length)throw Error('WORKFLOW_NOTICE_AUTHORITY_CHANGED')
   const [latest]=await conn.query<any[]>('SELECT state_json FROM conversion_workflow_versions WHERE tenant_id=? AND project_id=? AND project_revision=? ORDER BY version DESC LIMIT 1',[tenant,p.id,p.revision]);if(latest[0]){const state=typeof latest[0].state_json==='string'?JSON.parse(latest[0].state_json):latest[0].state_json;if(state.workflow?.preferences?.[String(n.recipient_id)]?.[n.kind]===false){await conn.query("UPDATE conversion_workflow_notices SET mail_status='disabled' WHERE tenant_id=? AND id=?",[tenant,payload.noticeId]);return null}}
   if(workflowEmailState()!=='queued')throw Error('WORKFLOW_MAIL_NOT_CONFIGURED');if(typeof n.email!=='string'||n.email.length>254||!/^[^\s@<>\x00-\x1f\x7f]+@[^\s@<>\x00-\x1f\x7f]+\.[^\s@<>\x00-\x1f\x7f]+$/.test(n.email))throw Error('WORKFLOW_NOTICE_RECIPIENT_INVALID')
   if(n.prepared_json){const raw=typeof n.prepared_json==='string'?n.prepared_json:JSON.stringify(n.prepared_json);if(Buffer.byteLength(raw)>16384)throw Error('WORKFLOW_NOTICE_PACKET_INVALID');const saved=JSON.parse(raw),age=Date.now()-Date.parse(saved.preparedAt);if(!Number.isFinite(age)||age< -60000||age>23*3600000||saved.from!==process.env.EMAIL_FROM||saved.mail.to!==n.email)throw Error('WORKFLOW_NOTICE_DELIVERY_UNKNOWN_REVIEW');return saved.mail}
   const template=workflowNoticeTemplate(n.project_id,Number(n.project_revision),n.kind,Number(n.workflow_version)),mail={to:n.email,...template,html:'<p>'+template.text.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!)).replaceAll('\n','<br/>')+'</p>'};await conn.query('UPDATE conversion_workflow_notices SET prepared_json=? WHERE tenant_id=? AND id=? AND mail_job_id=?',[JSON.stringify({preparedAt:new Date().toISOString(),from:process.env.EMAIL_FROM,mail}),tenant,payload.noticeId,ctx.job.id]);return mail
  })
  if(!packet)return {sent:false,alreadyRecorded:true}
  await sendMail(packet,{requireConfiguration:true,idempotencyKey:`epub-workflow:${tenant}:${payload.noticeId}`,signal:AbortSignal.any([ctx.signal,AbortSignal.timeout(10000)])})
  await withTransaction(async conn=>{await lease(conn);await conn.query("UPDATE conversion_workflow_notices SET mail_status='sent' WHERE tenant_id=? AND id=? AND mail_job_id=?",[tenant,payload.noticeId,ctx.job.id]);await conn.query('INSERT INTO conversion_project_events (tenant_id,project_id,revision,event_type,actor_id,detail_json) SELECT tenant_id,project_id,project_revision,?, ?,JSON_OBJECT(\'noticeId\',id,\'jobId\',mail_job_id) FROM conversion_workflow_notices WHERE tenant_id=? AND id=? AND mail_job_id=?',['workflow_notice_sent',ctx.job.created_by,tenant,payload.noticeId,ctx.job.id])})
  return {sent:true}
 })
}
