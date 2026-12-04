import {complexBook,reason,at} from './semantic-complex-book'
import {applySemanticEdit} from '@/lib/epub/semantic-edit'
import {semanticNodes} from '@/lib/epub/semantic-book'
export {reason,at}
export async function scholarlyFixture(){let f=await complexBook(),book=f.book;book=applySemanticEdit(book,{op:'scholar',targetId:'book',value:{enabled:true},reason},7,at);const apply=(op:any,targetId:string,value:any,actor=7)=>{book=applySemanticEdit(book,{op,targetId,value,reason},actor,at)}
 for(const domain of ['mathematics','figures','scholarship'])apply('stem_assign','book',{domain,userId:8},1)
 const link=semanticNodes(book).find(r=>r.node.kind==='link')!.node,note=semanticNodes(book).find(r=>r.node.kind==='note')!.node,heading=semanticNodes(book).find(r=>r.node.kind==='heading')!.node
 apply('science',f.mathId,{domain:'mathematics',explanation:'The square of x plus one; no source values have been approximated.',units:'dimensionless',mathPresentation:'mathml',numbering:'chapter'})
 apply('citation',link.id,{referenceId:note.id,doi:'https://doi.org/10.1000/example',title:'Owned synthetic reference',authors:'Fixture author',year:'2026'})
 apply('term',heading.id,{kind:'glossary',term:'परीक्षण',expansion:'An owned synthetic glossary example.',language:'hi',targets:[note.id]})
 const image=semanticNodes(book).find(r=>r.node.kind==='image')!.node
 apply('figure_description',image.id,{kind:'graph',summary:'One pixel synthetic figure.',relationships:'No scientific trend is claimed.',labels:'No data labels.',dataTargetId:f.tableId,origin:'human'})
 for(const {node}of semanticNodes(book))if(['math','table','image'].includes(node.kind))apply('stem_review',node.id,{domain:node.kind==='math'?'mathematics':'figures'},8)
 apply('stem_review',link.id,{domain:'scholarship'},8);apply('stem_review',heading.id,{domain:'scholarship'},8)
 return {...f,book,linkId:link.id,noteId:note.id}
}
