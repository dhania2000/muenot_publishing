import {PRODUCTION_STATES,parseBusinessCalendar,isInstant,type ProductionState,type BusinessCalendar} from './production-workflow'
const object=(r:any):r is Record<string,any>=>!!r&&typeof r==='object'&&!Array.isArray(r)
const text=(r:any,n:number,min=1)=>typeof r==='string'&&r.trim().length>=min&&r.length<=n&&r.isWellFormed()&&!/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(r)
const id=(r:any)=>typeof r==='string'&&/^[a-z][a-z0-9_-]{0,63}$/.test(r)
export type WorkflowCommand=
 |{kind:'initialize'}
 |{kind:'review_sla';reason:string}
 |{kind:'notice_read';noticeId:string}
 |{kind:'transition';to:ProductionState;reason:string}
 |{kind:'assign';role:'operator'|'editor'|'reviewer';userId:number|null;conflictFree:boolean;skills:string;availability:string;conflictDeclaration:string}
 |{kind:'accept_assignment';role:'operator'|'editor'|'reviewer';evidence:string}
 |{kind:'task';stageId:string;ownerId:number|null;dueAt:string|null;blockedReason:string|null;dependsOn:string[]}
 |{kind:'assess';stageId:string;evidence:string}
 |{kind:'clarify';stageIds:string[];question:string;visibility:'client'|'staff'}
 |{kind:'resolve';clarificationId:string;decision:string}
 |{kind:'sla';contractReference:string;evidence:string;deadlineAt:string;calendar:BusinessCalendar}
 |{kind:'pause';reason:string}|{kind:'resume';reason:string}
 |{kind:'quote';currency:string;amount:string;assumptions:string;approve:boolean}
 |{kind:'revision';outputId:string;reason:string;changedStageIds:string[]}
 |{kind:'job';jobId:number;operation:'retry'|'priority';priority:number;reason:string}
 |{kind:'preferences';stage:boolean;blocks:boolean;approvals:boolean;sla:boolean;delivery:boolean}
export function parseWorkflowCommand(v:unknown):WorkflowCommand|null{
 if(!object(v))return null
 const keys:Record<string,string>={notice_read:'kind,noticeId',initialize:'kind',review_sla:'kind,reason',transition:'kind,reason,to',assign:'availability,conflictDeclaration,conflictFree,kind,role,skills,userId',accept_assignment:'evidence,kind,role',task:'blockedReason,dependsOn,dueAt,kind,ownerId,stageId',assess:'evidence,kind,stageId',clarify:'kind,question,stageIds,visibility',resolve:'clarificationId,decision,kind',sla:'calendar,contractReference,deadlineAt,evidence,kind',pause:'kind,reason',resume:'kind,reason',quote:'amount,approve,assumptions,currency,kind',revision:'changedStageIds,kind,outputId,reason',job:'jobId,kind,operation,priority,reason',preferences:'approvals,blocks,delivery,kind,sla,stage'}
 if(!Object.hasOwn(keys,v.kind)||Object.keys(v).sort().join()!==keys[v.kind])return null
 const user=(n:any)=>n===null||Number.isSafeInteger(n)&&n>0,ids=(a:any)=>Array.isArray(a)&&a.length<=64&&new Set(a).size===a.length&&a.every(id),role=(r:any)=>['operator','editor','reviewer'].includes(r)
 let valid=false
 switch(v.kind){
  case 'notice_read':valid=typeof v.noticeId==='string'&&/^[a-f0-9-]{36}$/i.test(v.noticeId);break
  case 'initialize':valid=true;break
  case 'transition':valid=PRODUCTION_STATES.includes(v.to)&&text(v.reason,1000,20);break
  case 'assign':valid=role(v.role)&&user(v.userId)&&typeof v.conflictFree==='boolean'&&(v.userId===null||v.conflictFree===true)&&text(v.skills,500,10)&&text(v.availability,500,10)&&text(v.conflictDeclaration,500,20);break
  case 'accept_assignment':valid=role(v.role)&&text(v.evidence,1000,20);break
  case 'task':valid=id(v.stageId)&&user(v.ownerId)&&(v.dueAt===null||isInstant(v.dueAt))&&(v.blockedReason===null||text(v.blockedReason,500,10))&&ids(v.dependsOn);break
  case 'assess':valid=id(v.stageId)&&text(v.evidence,1000,20);break
  case 'clarify':valid=ids(v.stageIds)&&v.stageIds.length>0&&text(v.question,2000,20)&&['client','staff'].includes(v.visibility);break
  case 'resolve':valid=text(v.clarificationId,80)&&text(v.decision,2000,20);break
  case 'sla':valid=text(v.contractReference,120,3)&&text(v.evidence,1000,20)&&isInstant(v.deadlineAt)&&!!parseBusinessCalendar(v.calendar);break
  case 'review_sla':case 'pause':case 'resume':valid=text(v.reason,500,10);break
  case 'quote':valid=/^[A-Z]{3}$/.test(v.currency)&&typeof v.amount==='string'&&/^\d{1,9}(?:\.\d{1,2})?$/.test(v.amount)&&text(v.assumptions,1500,20)&&typeof v.approve==='boolean';break
  case 'revision':valid=/^[a-f0-9-]{36}$/i.test(v.outputId)&&text(v.reason,2000,20)&&ids(v.changedStageIds)&&v.changedStageIds.length>0;break
  case 'job':valid=Number.isSafeInteger(v.jobId)&&v.jobId>0&&['retry','priority'].includes(v.operation)&&Number.isInteger(v.priority)&&v.priority>=0&&v.priority<=9&&text(v.reason,1000,20);break
  case 'preferences':valid=['stage','blocks','approvals','sla','delivery'].every(k=>typeof v[k]==='boolean');break
 }
 return valid?structuredClone(v) as WorkflowCommand:null
}
