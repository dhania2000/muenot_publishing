import {it,expect,vi,beforeEach,afterEach} from 'vitest'
import * as React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {emptyEpubDraft} from '@/lib/epub/intake-plan'
import {emptyWorkflow,stageDisposition} from '@/lib/epub/production-workflow'
const d=vi.hoisted(()=>({state:null as any,error:null as any}))
vi.mock('swr',()=>({default:()=>({data:d.state,error:d.error,mutate:async()=>{}})}))
import {EpubProductionWorkflow} from '@/components/publishing/conversion/epub/epub-production-workflow'
beforeEach(()=>{vi.stubGlobal('React',React);const w=emptyWorkflow(emptyEpubDraft(),false);d.state={workflow:w,version:0,revision:1,sha256:'a'.repeat(64),evidenceSha256:'b'.repeat(64),stages:w.stages.map(s=>({...s,disposition:stageDisposition(w,s.id)})),history:[],notices:[],jobs:[],outputs:[],permissions:{canManage:true,canReview:true,isOwner:false},converterAvailable:false,metrics:{recordedJobs:0,completed:0,failed:0,averageMeasuredQueueWaitMs:null},sla:{configured:false},effort:null};d.error=null})
afterEach(()=>vi.unstubAllGlobals())
const render=()=>renderToStaticMarkup(React.createElement(EpubProductionWorkflow,{project:{id:'fixture',revision:1},actorScope:'fixture',onDirtyChange:()=>{},onRefresh:async()=>{}}))
it('shows real blocked capabilities and measured versus advisory values without implying generated deliverables',()=>{const html=render();expect(html).toContain('not installed');expect(html).toContain('unavailable');expect(html).toContain('No contractual service calendar');expect(html).toContain('Save production action');expect(html).not.toContain('100%')})
it('limits owner-visible actions and escapes user-authored clarification content',()=>{d.state.permissions={canManage:false,canReview:false,isOwner:true};d.state.workflow.clarifications=[{id:'x',stageIds:['source_review'],question:'<script>untrusted question</script>',closedAt:null,visibility:'client'}];const html=render();expect(html).not.toContain('Assign production role');expect(html).not.toContain('Record manual gate evidence');expect(html).toContain('Open clarification');expect(html).toContain('&lt;script&gt;');expect(html).not.toContain('<script>')})
it('suppresses cached workflow text when current access refresh fails',()=>{d.error=Error('permission changed');d.state.workflow.clarifications=[{question:'private source detail'}];const html=render();expect(html).toContain('Production state cannot be refreshed');expect(html).not.toContain('private source detail')})
