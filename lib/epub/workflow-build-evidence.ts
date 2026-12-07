import type {EpubDraft} from './intake-plan'
import type {WorkflowState,StageProof} from './production-workflow'
import {semanticHash,semanticIssues,type SemanticBook} from './semantic-book'

/** Adapter availability is separate from a successful run, human QA and delivery. */
export function reviewedBuilderAvailable(plan:EpubDraft,capabilities:{installed:boolean;candidateRoll:boolean}){
 const version=plan.selection.version,layout=plan.selection.layout
 return capabilities.installed&&(version==='3.3'&&['reflowable','fixed','mixed'].includes(layout)||version==='2.0.1-legacy'&&layout==='reflowable'||version==='3.4-experimental'&&layout==='roll'&&capabilities.candidateRoll)
}
export function approvedWorkflowSource(book:SemanticBook|undefined,analysisStatus:string|undefined){
 return !!book&&analysisStatus==='extracted_for_review'&&!!book.approval&&book.approval.contentSha256===semanticHash({...book,approval:null})&&semanticIssues(book).length===0
}
export function workflowStageScope(stageId:string,scopes:{source:string;output:string;quality:string;approval:string}){
 return ['quality'].includes(stageId)?scopes.quality:['owner_accept','delivery'].includes(stageId)?scopes.approval:['editorial','validation'].includes(stageId)?scopes.output:scopes.source
}
export function projectWorkflowCapabilities(workflow:WorkflowState,builder:boolean,standards:boolean){
 // Preserve saved dependencies/assignments. Availability is current deployment evidence.
 for(const stage of workflow.stages)if(stage.id==='build')stage.available=builder;else if(stage.id==='validation')stage.available=standards
}
export function matchingWorkflowBuild(rows:any[],context:{inputId:string|null;inputVersion:number;inputSha256:string|null;bookSha256:string|null;planSha256:string;guidelineSha256:string},outputs:any[]){
 const row=rows.find(r=>r.input_request_id===context.inputId&&Number(r.input_version)===context.inputVersion&&r.input_sha256===context.inputSha256&&r.book_sha256===context.bookSha256&&r.plan_sha256===context.planSha256&&r.guideline_sha256===context.guidelineSha256)
 if(!row)return null
 const output=outputs.find(o=>o.id===row.output_id&&o.sha256===o.checksum&&['pending','clean'].includes(o.scan_status))
 return {row,output:output??null}
}
export function setWorkflowProof(workflow:WorkflowState,stageId:string,proof:Omit<StageProof,'stageId'>){const task=workflow.tasks.find(t=>t.id===stageId);if(task)task.proof={stageId,...proof}}
