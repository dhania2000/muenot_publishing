import 'server-only'
import {semanticHash,semanticId,semanticNodes,semanticText,type SemanticBook,type SemanticBlock,type BookChapter} from './semantic-book'
import {validPublicationDesign,validPageDesign,publicationDesign,type PageDesign,type PageObject} from './layout-contract'

export function pageReviewHash(book:SemanticBook,chapter:BookChapter){return semanticHash({source:book.baselineSha256,chapter:{...chapter,page:chapter.page?{...chapter.page,review:null}:null},publication:publicationDesign(book),style:book.style})}
export function sourceRectangle(node:SemanticBlock,chapter:BookChapter){
 const box=node.provenance.source.box;if(!box)return null
 const root=chapter.blocks.find(n=>n.kind==='section'&&n.provenance.sourceName===node.provenance.sourceName&&n.provenance.sourceSha256===node.provenance.sourceSha256&&n.provenance.source.page===node.provenance.source.page),sw=Number(root?.attributes.width),sh=Number(root?.attributes.height),page=chapter.page
 if(!page)return null
 if(node.attributes.coordinateSystem==='page_norm')return {x:box.x0*page.width,y:box.y0*page.height,width:(box.x1-box.x0)*page.width,height:(box.y1-box.y0)*page.height}
 if(!sw||!sh)return null
 return {x:box.x0*page.width/sw,y:box.y0*page.height/sh,width:(box.x1-box.x0)*page.width/sw,height:(box.y1-box.y0)*page.height/sh}
}
export function rotatedBounds(o:PageObject){const swap=o.rotation===90||o.rotation===270,w=swap?o.height:o.width,h=swap?o.width:o.height;return {x:o.x+(o.width-w)/2,y:o.y+(o.height-h)/2,width:w,height:h}}
export function spreadAssignments(book:SemanticBook){let sequence=0;return new Map(book.chapters.filter(c=>c.page).map(c=>{const automatic=sequence===0?'center':sequence%2===1?(book.style.direction==='rtl'?'right':'left'):(book.style.direction==='rtl'?'left':'right');sequence++;return [c.id,c.page!.spread==='auto'?automatic:c.page!.spread] as const}))}
export function pageProblems(book:SemanticBook,chapter:BookChapter,review=true){
 const p=chapter.page;if(!p)return []
 const issues:{targetId:string;code:string;message:string}[]=[],add=(targetId:string,code:string,message:string)=>issues.push({targetId,code,message}),all=semanticNodes(book).filter(r=>r.chapter.id===chapter.id),map=new Map(all.map(r=>[r.node.id,r])),positioned=new Set(p.objects.map(o=>o.nodeId))
 if(p.referenceAssetId&&!book.assets.some(a=>a.id===p.referenceAssetId&&a.available))add(chapter.id,'PAGE_REFERENCE_MISSING','Select a current available source comparison asset.');
 for(const o of p.objects){const row=map.get(o.nodeId);if(!row){add(o.nodeId,'PAGE_OBJECT_MISSING','Choose a current block in this page.');continue}let parent=row.parent;while(parent){if(positioned.has(parent.id))add(o.nodeId,'PAGE_NESTED_POSITION','Position the container or its content, not both.');parent=map.get(parent.id)?.parent??null}
  const b=rotatedBounds(o),inset=o.critical?p.safeInset:0;if(b.x<inset||b.y<inset||b.x+b.width>p.width-inset+.01||b.y+b.height>p.height-inset+.01)add(o.nodeId,'PAGE_CLIPPED','Visible/critical content crosses the page or safe area. Place bleed artwork at the page boundary and keep critical text inside the safe area.')
  const source=sourceRectangle(row.node,chapter);if(p.reconstruction==='faithful'&&!source)add(o.nodeId,'PAGE_SOURCE_GEOMETRY_MISSING','Faithful reconstruction needs a measured source rectangle; choose an explicitly adapted composition otherwise.');if(source&&p.reconstruction==='faithful'&&Math.max(...(['x','y','width','height'] as const).map(k=>Math.abs(source[k]-o[k])))>p.tolerance)add(o.nodeId,'PAGE_SOURCE_DEVIATION','Position exceeds the approved source-coordinate tolerance.')
 }
 for(const row of all){if(row.node.kind==='pagebreak'||row.node.children.length||!row.node.text.trim()&&!['image','math'].includes(row.node.kind))continue;let current:typeof row|undefined=row,covered=false;while(current){if(positioned.has(current.node.id)){covered=true;break}current=current.parent?map.get(current.parent.id):undefined}if(!covered)add(row.node.id,'PAGE_UNPOSITIONED','Place every visible source block or an enclosing container; content cannot be silently dropped.')}
 if(p.mode==='image'&&all.some(r=>r.node.text.trim()))add(chapter.id,'IMAGE_PAGE_TEXT_REVIEW','Image-only mode cannot conceal text blocks; use positioned text or a separately reviewed image-only source with complete alternatives.')
 if(review&&(!p.review||p.review.sha256!==pageReviewHash(book,chapter)))add(chapter.id,'PAGE_COMPARISON_REQUIRED','Compare geometry, source fidelity, reading order and alternatives, then record review for this exact page version.')
 return issues
}
export function applyLayoutCommand(book:SemanticBook,edit:{op:string;targetId:string;value:any;reason:string},actorId:number,at:string){
 const chapter=book.chapters.find(c=>c.id===edit.targetId),v=edit.value,assert=(ok:unknown,code='LAYOUT_COMMAND_INVALID')=>{if(!ok)throw Error(code)}
 if(edit.op==='publication'){assert(validPublicationDesign(v));book.publication=structuredClone(v)}
 if(edit.op==='page'){
  assert(chapter&&v&&Object.keys(v).filter(k=>!['referenceAssetId','pixelTolerance'].includes(k)).sort().join()==='genre,height,mode,orientation,reconstruction,safeInset,spread,tolerance,width');const p:PageDesign={...v,objects:chapter!.page?.objects??[],review:null};assert(validPageDesign(p));chapter!.page=p
  if(!p.objects.length){const rows=semanticNodes(book).filter(r=>r.chapter.id===chapter!.id);for(const row of rows){if(row.node.kind==='section'||row.parent&&row.parent.kind!=='section')continue;const rect=sourceRectangle(row.node,chapter!);if(rect&&rect.width>=1&&rect.height>=1)p.objects.push({nodeId:row.node.id,...rect,rotation:0,fontSize:Math.max(6,Math.min(200,Number(row.node.attributes.fontSize)||16)),critical:row.node.kind!=='image'})}}
 }
 if(edit.op==='position'){
  const row=semanticNodes(book).find(r=>r.node.id===edit.targetId),page=row?.chapter.page;assert(row&&page);const object={...v,nodeId:edit.targetId};assert(validPageDesign({...page,objects:[object],review:null}));assert(row!.node.kind==='image'||object.critical,'TEXT_REQUIRES_SAFE_AREA');page!.objects=[...page!.objects.filter(o=>o.nodeId!==edit.targetId),object];page!.review=null
 }
 if(edit.op==='page_review'){assert(chapter?.page&&v===null);assert(pageProblems(book,chapter!,false).length===0,'PAGE_REPAIR_REQUIRED');chapter!.page!.review={sha256:pageReviewHash(book,chapter!),actorId,at,reason:edit.reason}}
 if(edit.op==='paginate'){
  assert(chapter&&v===null&&chapter!.blocks.length>0&&chapter!.blocks.every(n=>n.kind==='section'&&Number(n.attributes.width)>=32&&Number(n.attributes.height)>=32),'SOURCE_PAGES_REQUIRED');const index=book.chapters.indexOf(chapter!),pages=chapter!.blocks.map((block,i)=>({...chapter!,id:i===0?chapter!.id:semanticId(book.baselineSha256,block.id+'-page'),title:chapter!.title+' · '+String(block.provenance.source.page??i+1),blocks:[block],page:undefined}));book.chapters.splice(index,1,...pages)
 }
 if(edit.op==='split_auto'){
  assert(chapter&&!chapter!.page&&v&&Object.keys(v).join()==='maxCharacters'&&Number.isInteger(v.maxCharacters)&&v.maxCharacters>=1000&&v.maxCharacters<=100000,'CHAPTER_SPLIT_LIMIT');const groups:SemanticBlock[][]=[];let current:SemanticBlock[]=[],size=0;for(const block of chapter!.blocks){const count=semanticText(block).length;if(current.length&&size+count>v.maxCharacters){groups.push(current);current=[];size=0}current.push(block);size+=count}if(current.length)groups.push(current);assert(groups.length+book.chapters.length-1<=300);const index=book.chapters.indexOf(chapter!);book.chapters.splice(index,1,...groups.map((blocks,i)=>({...chapter!,id:i===0?chapter!.id:semanticId(book.baselineSha256,blocks[0].id+'-split'),title:i===0?chapter!.title:chapter!.title+' · '+(i+1),blocks})))
 }
}
export function layoutReport(book:SemanticBook){return {pages:book.chapters.filter(c=>c.page).map(c=>({chapterId:c.id,width:c.page!.width,height:c.page!.height,mode:c.page!.mode,genre:c.page!.genre,spread:c.page!.spread,sourceSha256:[...new Set(c.blocks.map(n=>n.provenance.sourceSha256))],reviewCurrent:c.page!.review?.sha256===pageReviewHash(book,c),issues:pageProblems(book,c)})),externalLinks:semanticNodes(book).filter(r=>r.node.kind==='link'&&r.node.attributes.externalUrl).map(r=>({nodeId:r.node.id,url:r.node.attributes.externalUrl,status:'not_network_checked',reason:'No server-side URL fetch; check informational link rot in the authorized reader.'})),limitations:['Fixed image/text geometry is not a native-reader fidelity or accessibility certification.','Fonts, touch/panel zoom, media narration and reading-system layout hints require separate reader review.'],releaseAuthorized:false}}
