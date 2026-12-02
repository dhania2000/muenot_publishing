import {it,expect,vi,beforeEach,afterEach} from 'vitest'
import {emptyEpubDraft} from '@/lib/epub/intake-plan'
import {emptyWorkflow} from '@/lib/epub/production-workflow'
const d=vi.hoisted(()=>({notices:[] as any[],jobs:[] as any[],send:vi.fn(),active:true,lease:true,access:true,preference:true,role:'client'}))
vi.mock('@/lib/tenant-scope',()=>({currentTenantId:()=>9,runForTenant:async(_scope:any,fn:any)=>fn()}))
vi.mock('@/lib/background-jobs',()=>({enqueueBackgroundJobInTransaction:async(_conn:any,input:any)=>{d.jobs.push(input);return {jobId:10}}}))
vi.mock('@/lib/mailer',()=>({sendMail:d.send}))
vi.mock('@/lib/epub/workbench-store',()=>({projectRow:async()=>{if(!d.access)throw Error('Access changed');return {id:'11111111-1111-4111-8111-111111111111',revision:1,created_by:5}}}))
async function sql(s:string,p:any[]):Promise<any>{
 if(s.startsWith('SELECT id FROM platform_background_jobs'))return d.lease?[{id:10}]:[]
 if(s.startsWith('SELECT id FROM users'))return d.active?[{id:p[1]}]:[]
 if(s.startsWith('INSERT IGNORE INTO conversion_workflow_notices')){if(d.notices.some(n=>n.id===p[1]))return {affectedRows:0};d.notices.push({tenant_id:p[0],id:p[1],project_id:p[2],project_revision:p[3],workflow_version:p[4],recipient_id:p[5],kind:p[6],mail_status:p[7],mail_job_id:null,prepared_json:null,email:'client@example.test',role:'client'});return {affectedRows:1}}
 if(s.startsWith('UPDATE conversion_workflow_notices SET mail_job_id')){d.notices.find(n=>n.id===p[2]).mail_job_id=p[0];return {affectedRows:1}}
 if(s.startsWith('SELECT n.*,u.email'))return d.active?d.notices.filter(n=>n.tenant_id===p[0]&&n.id===p[1]&&n.mail_job_id===p[2]):[]
 if(s.startsWith('SELECT state_json'))return [{state_json:{workflow:{preferences:{5:{stage:d.preference}}}}}]
 if(s.startsWith('UPDATE conversion_workflow_notices SET prepared_json')){d.notices.find(n=>n.id===p[2]).prepared_json=p[0];return {affectedRows:1}}
 if(s.startsWith("UPDATE conversion_workflow_notices SET mail_status='sent'")){d.notices.find(n=>n.id===p[1]).mail_status='sent';return {affectedRows:1}}
 if(s.startsWith("UPDATE conversion_workflow_notices SET mail_status='disabled'")){d.notices.find(n=>n.id===p[1]).mail_status='disabled';return {affectedRows:1}}
 if(s.startsWith('INSERT INTO conversion_project_events'))return {affectedRows:1}
 throw Error('Unmodelled notice SQL '+s)
}
vi.mock('@/lib/db',()=>({withTransaction:async(fn:any)=>fn({query:async(s:string,p:any[])=>[await sql(s,p)]})}))
import {queueWorkflowNotices,runWorkflowNoticeJob,workflowNoticeTemplate} from '@/lib/epub/workflow-notifications'
const project={id:'11111111-1111-4111-8111-111111111111',revision:1,created_by:5},conn={query:async(s:string,p:any[])=>[await sql(s,p)]} as any,ctx=()=>({job:{id:10,tenant_id:9,created_by:7,worker_id:'fixture',cancel_requested:false} as any,signal:new AbortController().signal})
beforeEach(()=>{vi.stubEnv('EPUB_WORKFLOW_EMAIL_ENABLED','true');vi.stubEnv('RESEND_API_KEY','fixture-only');vi.stubEnv('EMAIL_FROM','service@example.test');d.notices=[];d.jobs=[];d.active=true;d.lease=true;d.access=true;d.preference=true;d.send.mockReset().mockResolvedValue(undefined)})
afterEach(()=>vi.unstubAllEnvs())
it('deduplicates event-recipient notices and enqueues only a private reference payload',async()=>{const state=emptyWorkflow(emptyEpubDraft(),false);await queueWorkflowNotices(conn,project,state,1,{kind:'initialize'},7);await queueWorkflowNotices(conn,project,state,1,{kind:'initialize'},7);expect(d.notices).toHaveLength(1);expect(d.jobs).toHaveLength(1);expect(Object.keys(d.jobs[0].payload)).toEqual(['noticeId']);expect(JSON.stringify(d.jobs)).not.toContain('example.test')})
it('honors preferences at enqueue and again before sending and excludes client from internal clarification',async()=>{const state=emptyWorkflow(emptyEpubDraft(),false);state.preferences['5']={stage:false,blocks:false,approvals:false,sla:false,delivery:false};await queueWorkflowNotices(conn,project,state,1,{kind:'initialize'},7);expect(d.notices).toEqual([]);await queueWorkflowNotices(conn,project,emptyWorkflow(emptyEpubDraft(),false),1,{kind:'clarify',stageIds:['source_review'],question:'Internal details only',visibility:'staff'},7);expect(d.notices).toEqual([]);await queueWorkflowNotices(conn,project,emptyWorkflow(emptyEpubDraft(),false),1,{kind:'initialize'},7);d.preference=false;expect(await runWorkflowNoticeJob({noticeId:d.notices[0].id},ctx())).toMatchObject({sent:false});expect(d.send).not.toHaveBeenCalled()})
it('uses fixed non-manuscript template and stable remote idempotency key; completed replay never sends twice',async()=>{await queueWorkflowNotices(conn,project,emptyWorkflow(emptyEpubDraft(),false),1,{kind:'initialize'},7);const id=d.notices[0].id;await runWorkflowNoticeJob({noticeId:id},ctx());await runWorkflowNoticeJob({noticeId:id},ctx());expect(d.send).toHaveBeenCalledOnce();expect(d.send.mock.calls[0][1].idempotencyKey).toBe(`epub-workflow:9:${id}`);expect(d.notices[0].mail_status).toBe('sent');expect(workflowNoticeTemplate(project.id,1,'blocks',1).text).toContain('Sign in to the project portal');expect(d.send.mock.calls[0][0].text).not.toContain('manuscript source')})
it('does not send on revoked project access, lost lease, inactive recipient or disabled deployment',async()=>{await queueWorkflowNotices(conn,project,emptyWorkflow(emptyEpubDraft(),false),1,{kind:'initialize'},7);const id=d.notices[0].id;for(const mode of ['access','lease','active','disabled']){d.access=mode!=='access';d.lease=mode!=='lease';d.active=mode!=='active';vi.stubEnv('EPUB_WORKFLOW_EMAIL_ENABLED',mode==='disabled'?'false':'true');await expect(runWorkflowNoticeJob({noticeId:id},ctx())).rejects.toThrow()}expect(d.send).not.toHaveBeenCalled()})
