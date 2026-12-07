import type {EpubDraft} from './intake-plan'
import {requestedDateEndUtc} from './service-request'

export const PRODUCTION_STATES=['submitted','preflight','ready','processing','review','qa','revision','approved','delivered','failed','cancelled'] as const
export type ProductionState=typeof PRODUCTION_STATES[number]
export const LEGACY_PRODUCTION_STATE:Record<ProductionState,string>={submitted:'held',preflight:'held',ready:'queued',processing:'running',review:'in_review',qa:'in_review',revision:'held',approved:'approved',delivered:'delivered',failed:'failed',cancelled:'cancelled'}
export type Stage={id:string;title:string;kind:'automated'|'manual';dependsOn:string[];role:'operator'|'editor'|'reviewer'|'owner';available:boolean;checkpointOf?:string}
export type StageProof={scopeSha256?:string;stageId:string;status:'passed'|'failed';method:'job'|'human'|'artifact'|'receipt';reference:string;sha256:string;actorId:number;at:string}
export type StageTask={id:string;ownerId:number|null;dueAt:string|null;blockedReason:string|null;proof:StageProof|null}
export type WorkflowAssignment={role:'operator'|'editor'|'reviewer';userId:number;skills:string;availability:string;conflictDeclaration:string;conflictFree:true;accepted:boolean}
export type BusinessCalendar={timeZone:string;weekdays:number[];holidays:string[]}
export type WorkflowSla={contractReference:string;evidence:string;deadlineAt:string;calendar:BusinessCalendar;pauses:{start:string;end:string|null;reason:string}[]}
export type WorkflowState={schemaVersion:1;status:ProductionState;stages:Stage[];tasks:StageTask[];assignments:WorkflowAssignment[];clarifications:{id:string;stageIds:string[];question:string;decision:string|null;actorId:number;openedAt:string;closedAt:string|null;visibility:'client'|'staff'}[];sla:WorkflowSla|null;quote:{currency:string;amount:string;assumptions:string;approvedBy:number|null;approvedAt:string|null}|null;notices:{key:string;kind:string;at:string;recipientId:number;read:boolean}[];preferences:Record<string,{stage:boolean;blocks:boolean;approvals:boolean;sla:boolean;delivery:boolean}>;rework:{fromOutputId:string;fromSha256:string;reason:string;stageIds:string[];at:string}[]}
const edges:Record<ProductionState,ProductionState[]>={submitted:['preflight','cancelled'],preflight:['ready','failed','cancelled'],ready:['processing','review','revision','cancelled'],processing:['review','failed','cancelled'],review:['qa','revision','failed','cancelled'],qa:['approved','revision','failed','cancelled'],revision:['preflight','cancelled'],approved:['delivered','revision'],delivered:['revision'],failed:['preflight','cancelled'],cancelled:[]}
export type LifecycleFacts={authorized:boolean;staff:boolean;owner:boolean;sourceClean:boolean;sourceReviewed:boolean;guidelinesReady:boolean;workerAvailable:boolean;preflightRecorded:boolean;preflightPassed:boolean;buildCompleted:boolean;runningJob:boolean;failedJob:boolean;activeJobs:number;output:{id:string;sha256:string;createdBy:number}|null;editorialPassed:boolean;qualityPassed:boolean;independentReview:boolean;ownerAccepted:boolean;deliveryReceipt:{outputId:string;sha256:string}|null;changeRequestBound:boolean}
export function productionTransition(from:ProductionState,to:ProductionState,f:LifecycleFacts){
 if(!f.authorized||!edges[from]?.includes(to))throw Error('WORKFLOW_TRANSITION_FORBIDDEN')
 if(!f.staff&&!(to==='cancelled'&&f.owner))throw Error('WORKFLOW_STAFF_REQUIRED')
 if(to==='preflight'&&!f.preflightRecorded)throw Error('WORKFLOW_PREFLIGHT_REQUIRED')
 if(['ready','processing','review','qa','approved','delivered'].includes(to)&&(!f.sourceClean||!f.sourceReviewed||!f.guidelinesReady))throw Error('WORKFLOW_SOURCE_GATES_REQUIRED')
 if(['ready','processing'].includes(to)&&!f.preflightPassed)throw Error('WORKFLOW_PREFLIGHT_REQUIRED')
 if(['ready','processing'].includes(to)&&!f.workerAvailable)throw Error('WORKFLOW_CONVERTER_UNAVAILABLE')
 if(to==='processing'&&!f.runningJob)throw Error('WORKFLOW_RUNNING_JOB_REQUIRED')
 if(to==='review'&&!f.buildCompleted)throw Error('WORKFLOW_BUILD_REQUIRED')
 if(['review','qa','approved','delivered'].includes(to)&&!f.output)throw Error('WORKFLOW_OUTPUT_REQUIRED')
 if(to==='qa'&&!f.editorialPassed)throw Error('WORKFLOW_EDITORIAL_REQUIRED')
 if(['approved','delivered'].includes(to)&&(!f.editorialPassed||!f.qualityPassed||!f.independentReview||!f.ownerAccepted))throw Error('WORKFLOW_APPROVALS_REQUIRED')
 if(to==='delivered'&&(!f.deliveryReceipt||f.deliveryReceipt.outputId!==f.output?.id||f.deliveryReceipt.sha256!==f.output?.sha256))throw Error('WORKFLOW_DELIVERY_RECEIPT_REQUIRED')
 if(to==='revision'&&!f.changeRequestBound)throw Error('WORKFLOW_CHANGE_REFERENCE_REQUIRED')
 if(to==='failed'&&!f.failedJob)throw Error('WORKFLOW_FAILED_JOB_REQUIRED')
 if(to==='cancelled'&&f.activeJobs)throw Error('WORKFLOW_CANCELLATION_PENDING')
 return {state:to,legacyStatus:LEGACY_PRODUCTION_STATE[to]}
}
/** Source transformations remain checkpoints of the existing import job, not duplicate queue work. */
export function composeProductionStages(plan:EpubDraft,guidelinesProvided:boolean):Stage[]{
 const stages:Stage[]=[]
 const add=(id:string,title:string,dependsOn:string[],kind:Stage['kind'],role:Stage['role'],available=true,checkpointOf?:string)=>stages.push({id,title,dependsOn,kind,role,available,...checkpointOf?{checkpointOf}:{}})
 add('source_security','Source security and bindings',[],'automated','operator')
 add('preflight','Submitted metadata preflight',['source_security'],'automated','operator')
 add('normalization','Source content inspection',['source_security'],'automated','operator')
 if(plan.sources.some(s=>s.kind==='pdf'||s.kind==='images'))add('ocr_review','Page OCR and transcription review',['normalization'],'manual','operator',true,'normalization')
 if(plan.selection.profile==='stem')add('stem_review','Scientific source review',['normalization'],'manual','editor',true,'normalization')
 if(plan.selection.layout!=='reflowable')add('layout_review','Source geometry and reader requirements',['normalization'],'manual','editor')
 if(guidelinesProvided)add('guidelines','Supplied guideline approval',['source_security'],'manual','editor')
 add('source_review','Source corrections and dependencies',stages.filter(s=>s.id!=='source_security'&&s.id!=='preflight').map(s=>s.id),'manual','editor')
 add('build','EPUB generation',['preflight','source_review',...guidelinesProvided?['guidelines']:[]],'automated','operator',false)
 add('validation','Output standards checks',['build'],'automated','reviewer',false)
 add('editorial','Editorial output review',['build'],'manual','editor')
 add('quality','Independent accessibility and reader QA',['validation','editorial'],'manual','reviewer')
 add('owner_accept','Owner acceptance',['quality'],'manual','owner')
 add('delivery','Verified artifact delivery',['owner_accept'],'automated','operator',false)
 validateStageGraph(stages);return stages
}
export function validateStageGraph(stages:Stage[]){
 if(stages.length>64||new Set(stages.map(s=>s.id)).size!==stages.length)throw Error('WORKFLOW_GRAPH_INVALID')
 const known=new Map(stages.map(s=>[s.id,s])),visiting=new Set<string>(),done=new Set<string>()
 const visit=(id:string)=>{if(visiting.has(id))throw Error('WORKFLOW_DEPENDENCY_CYCLE');if(done.has(id))return;const node=known.get(id);if(!node)throw Error('WORKFLOW_DEPENDENCY_MISSING');visiting.add(id);for(const dep of node.dependsOn)visit(dep);visiting.delete(id);done.add(id)};for(const s of stages)visit(s.id)
}
export function stageDisposition(state:WorkflowState,stageId:string){
 const stage=state.stages.find(s=>s.id===stageId),task=state.tasks.find(t=>t.id===stageId);if(!stage||!task)throw Error('WORKFLOW_STAGE_NOT_FOUND')
 if(task.proof?.status==='failed')return 'failed'
 if(!stage.available)return 'unavailable'
 if(task.blockedReason||state.clarifications.some(c=>!c.closedAt&&c.stageIds.includes(stageId)))return 'blocked'
 if(stage.dependsOn.some(id=>state.tasks.find(t=>t.id===id)?.proof?.status!=='passed'))return 'waiting'
 if(task.proof?.status==='passed')return 'completed'
 return 'ready'
}
export function affectedStages(stages:Stage[],changed:string[]){validateStageGraph(stages);if(changed.some(id=>!stages.some(s=>s.id===id)))throw Error('WORKFLOW_DEPENDENCY_MISSING');const affected=new Set(changed);let grew=true;while(grew){grew=false;for(const s of stages)if(!affected.has(s.id)&&s.dependsOn.some(d=>affected.has(d))){affected.add(s.id);grew=true}}return stages.filter(s=>affected.has(s.id)).map(s=>s.id)}
export function emptyWorkflow(plan:EpubDraft,guidelinesProvided:boolean):WorkflowState{const stages=composeProductionStages(plan,guidelinesProvided);return {schemaVersion:1,status:'submitted',stages,tasks:stages.map(s=>({id:s.id,ownerId:null,dueAt:null,blockedReason:null,proof:null})),assignments:[],clarifications:[],sla:null,quote:null,notices:[],preferences:{},rework:[]}}
export function parseBusinessCalendar(r:any):BusinessCalendar|null{if(!r||typeof r!=='object'||Array.isArray(r)||Object.keys(r).sort().join()!=='holidays,timeZone,weekdays'||typeof r.timeZone!=='string'||r.timeZone.length>80||!Array.isArray(r.weekdays)||!r.weekdays.length||r.weekdays.length>7||new Set(r.weekdays).size!==r.weekdays.length||r.weekdays.some((d:any)=>!Number.isInteger(d)||d<0||d>6)||!Array.isArray(r.holidays)||r.holidays.length>366||r.holidays.some((s:any)=>typeof s!=='string'||!/^20\d\d-\d\d-\d\d$/.test(s)||!Number.isFinite(Date.parse(s))||new Date(s+'T00:00:00Z').toISOString().slice(0,10)!==s))return null;try{new Intl.DateTimeFormat('en',{timeZone:r.timeZone}).format()}catch{return null}return structuredClone(r)}
export const isInstant=(s:unknown):s is string=>typeof s==='string'&&/^20\d\d-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString()===s
const civilDate=(at:number,timeZone:string)=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(at),get=(kind:string)=>parts.find(p=>p.type===kind)!.value;return get('year')+'-'+get('month')+'-'+get('day')}
/** Full civil business days, not unconfigured office shifts. Counts actual elapsed DST hours. */
export function businessElapsedMs(start:string,end:string,calendar:BusinessCalendar,pauses:WorkflowSla['pauses']=[]){
 if(!isInstant(start)||!isInstant(end)||!parseBusinessCalendar(calendar)||Date.parse(end)<Date.parse(start)||Date.parse(end)-Date.parse(start)>367*86400000)throw Error('WORKFLOW_TIME_RANGE_INVALID')
 const from=Date.parse(start),to=Date.parse(end),ranges=pauses.map(p=>{if(!isInstant(p.start)||p.end!==null&&!isInstant(p.end)||p.end&&Date.parse(p.end)<Date.parse(p.start))throw Error('WORKFLOW_PAUSE_INVALID');return [Math.max(from,Date.parse(p.start)),Math.min(to,p.end?Date.parse(p.end):to)]}).filter(([a,b])=>b>a).sort((a,b)=>a[0]-b[0]),merged:number[][]=[]
 for(const pair of ranges){const previous=merged.at(-1);if(previous&&pair[0]<=previous[1])previous[1]=Math.max(previous[1],pair[1]);else merged.push([...pair])}
 let cursor=from,total=0,count=0
 while(cursor<to){if(++count>369)throw Error('WORKFLOW_TIME_RANGE_INVALID');const day=civilDate(cursor,calendar.timeZone),last=requestedDateEndUtc(day,calendar.timeZone);if(!last)throw Error('WORKFLOW_CALENDAR_DATE_INVALID');const boundary=Math.min(to,Date.parse(last)+1);if(boundary<=cursor)throw Error('WORKFLOW_CALENDAR_DATE_INVALID');const weekday=new Date(day+'T12:00:00Z').getUTCDay();if(calendar.weekdays.includes(weekday)&&!calendar.holidays.includes(day)){let duration=boundary-cursor;for(const [a,b]of merged)duration-=Math.max(0,Math.min(boundary,b)-Math.max(cursor,a));total+=duration}cursor=boundary}
 return total
}
export function measuredSla(sla:WorkflowSla|null,startedAt:string,now:string){if(!sla)return {configured:false,elapsedBusinessMs:null,deadlineAt:null,breached:null,method:'not_configured'};if(Date.parse(now)-Date.parse(startedAt)>367*86400000)return {configured:true,elapsedBusinessMs:null,deadlineAt:sla.deadlineAt,breached:Date.parse(now)>Date.parse(sla.deadlineAt),method:'bounded_calendar_window_exceeded',contractReference:sla.contractReference};return {configured:true,elapsedBusinessMs:businessElapsedMs(startedAt,now,sla.calendar,sla.pauses),deadlineAt:sla.deadlineAt,breached:Date.parse(now)>Date.parse(sla.deadlineAt),paused:sla.pauses.some(p=>p.end===null),method:'actual_elapsed_full_civil_business_days',contractReference:sla.contractReference}}
export function advisoryEffort(facts:{pages:number;ocrPages:number;equations:number;figures:number;tables:number;fixedLayout:boolean;accessible:boolean;clientRuleCount:number}){
 for(const v of [facts.pages,facts.ocrPages,facts.equations,facts.figures,facts.tables,facts.clientRuleCount])if(!Number.isSafeInteger(v)||v<0||v>100000)throw Error('WORKFLOW_EFFORT_FACTS_INVALID')
 const units=facts.pages+facts.ocrPages*3+facts.equations*4+facts.figures*2+facts.tables*3+facts.clientRuleCount*2+(facts.fixedLayout?facts.pages*2:0)+(facts.accessible?facts.pages:0)
 return {version:'advisory-work-units-v1',facts,workUnits:units,complexity:units>500?'high':units>100?'medium':'low',measured:false,price:null,assumptions:['Heuristic relative work units, not hours, contractual turnaround or approved price.','Uncertain source facts and missing evidence require human estimation.'],approvalRequired:true}
}
export function bulkProgress(books:{id:string;status:string;jobs:{id:number;status:string}[];outputs:{id:string;sha256:string}[]}[]){const failed=books.filter(b=>b.status==='failed'||b.jobs.some(j=>['failed','dead_letter'].includes(j.status))),completed=books.filter(b=>b.status==='delivered'),retryable=failed.flatMap(b=>b.jobs.filter(j=>['failed','dead_letter'].includes(j.status)).map(j=>({projectId:b.id,jobId:j.id})));return {books:books.length,delivered:completed.length,failed:failed.length,status:failed.length&&completed.length?'partial_success':failed.length?'needs_attention':completed.length===books.length&&books.length?'completed':'in_progress',retryable,preservedOutputs:books.flatMap(b=>b.outputs.map(o=>({projectId:b.id,...o}))),deliveryInferred:false}}
export function workflowMetrics(jobs:{status:string;createdAt:string;startedAt:string|null;completedAt:string|null}[],now:string){if(!isInstant(now))throw Error('WORKFLOW_TIME_RANGE_INVALID');const wait=jobs.filter(j=>j.startedAt&&isInstant(j.createdAt)&&isInstant(j.startedAt)).map(j=>Math.max(0,Date.parse(j.startedAt!)-Date.parse(j.createdAt))),age=jobs.filter(j=>j.status==='queued'&&isInstant(j.createdAt)).map(j=>Math.max(0,Date.parse(now)-Date.parse(j.createdAt)));return {recordedJobs:jobs.length,completed:jobs.filter(j=>j.status==='completed').length,failed:jobs.filter(j=>['failed','dead_letter'].includes(j.status)).length,averageMeasuredQueueWaitMs:wait.length?wait.reduce((a,b)=>a+b,0)/wait.length:null,oldestQueuedAgeMs:age.length?Math.max(...age):null,estimated:false,asOf:now}}
