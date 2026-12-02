import {InputBuilder} from '@/lib/epub/input-common'
import {emptyEpubDraft} from '@/lib/epub/intake-plan'
import {semanticFromInputs} from '@/lib/epub/semantic-book'
import {applySemanticEdit} from '@/lib/epub/semantic-edit'
export const reason='Compared the exact source page, measured frames, reading order and accessible text before accepting this composition.'
export const at='2026-12-02T00:00:00.000Z'
export function layoutBook(layout:'fixed'|'mixed'|'roll'='fixed'){
 const builder=new InputBuilder('layout-source.pdf',Buffer.from('Synthetic measured source fixture, not a real customer PDF.'),'fixture');
 for(let page=1;page<=3;page++){const heading=builder.node('heading','Page '+page,builder.ref('page:'+page+'/heading',{page,box:{x0:40,y0:40,x1:560,y1:100}}),{level:1,fontSize:24}),paragraph=builder.node('paragraph','Visible source sentence with a clear reading order. नमस्ते ± 123.',builder.ref('page:'+page+'/paragraph',{page,box:{x0:40,y0:140,x1:560,y1:260}}),{fontSize:18});builder.result.nodes.push(builder.node('section','',builder.ref('page:'+page,{page}),{width:600,height:800},[heading,paragraph]))}
 const plan=emptyEpubDraft();plan.title='Measured fixed/mixed fixture';plan.configuration!.metadata.identifier='urn:uuid:aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';let book=semanticFromInputs([builder.finish()],plan);book=applySemanticEdit(book,{op:'paginate',targetId:book.chapters[0].id,value:null,reason},7,at);
 for(const chapter of [...book.chapters].slice(0,layout==='mixed'?2:3)){book=applySemanticEdit(book,{op:'page',targetId:chapter.id,value:{width:600,height:800,orientation:'auto',spread:'auto',safeInset:16,mode:'positioned',genre:'general',reconstruction:'faithful',tolerance:1},reason},7,at);book=applySemanticEdit(book,{op:'page_review',targetId:chapter.id,value:null,reason},8,at)}
 return {book,plan}
}
export function approvedLayoutBook(layout:'fixed'|'mixed'|'roll'='fixed'){const f=layoutBook(layout);return {...f,book:applySemanticEdit(f.book,{op:'approve',targetId:'book',value:null,reason},8,at)}}
