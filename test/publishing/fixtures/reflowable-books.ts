import {createCanvas} from '@napi-rs/canvas'
import {complexBook} from './semantic-complex-book'
import {layoutBook,at,reason} from './layout-book'
import {DEFAULT_PUBLICATION_DESIGN} from '@/lib/epub/layout-contract'
import {applySemanticEdit} from '@/lib/epub/semantic-edit'
import {semanticNodes} from '@/lib/epub/semantic-book'
import {inputHash} from '@/lib/epub/input-common'
export const REFLOWABLE_SAMPLES=['fiction','nonfiction','textbook','figure-rich','accessible'] as const
export async function reflowableSample(genre:typeof REFLOWABLE_SAMPLES[number]){
 const complex=['textbook','figure-rich','nonfiction'].includes(genre),f=complex?await complexBook():{book:layoutBook().book,resources:new Map<string,{bytes:Buffer;mediaType:string}>()},book=f.book;let resources=f.resources;
 book.metadata.title=genre+' source-preservation fixture';if(!complex)for(const chapter of book.chapters)delete chapter.page;
 if(genre==='figure-rich'){const canvas=createCanvas(800,600),ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,800,600);ctx.fillStyle='black';ctx.font='24px sans-serif';ctx.fillText('Owned fixture: detailed chart labels',40,40);for(let i=0;i<8;i++){ctx.fillText('Category '+(i+1),40,90+i*55);ctx.fillRect(220,70+i*55,30+i*45,25)}const png=await canvas.encode('png'),asset=book.assets.find(a=>a.mediaType==='image/png')!;asset.sha256=inputHash(png);resources=new Map([[asset.id,{bytes:png,mediaType:'image/png'}]]);for(const row of semanticNodes(book))if(row.node.kind==='image'){row.node.attributes.detailSensitive=true;row.node.attributes.alt='Eight labeled categories with successively longer bars.';row.node.attributes.description='The chart contains eight categories. Their bar widths in order are 30, 75, 120, 165, 210, 255, 300 and 345 units in this illustrative fixture.'}}
 const design={...DEFAULT_PUBLICATION_DESIGN,template:genre==='accessible'?'accessible' as const:genre==='textbook'?'academic' as const:'trade' as const};let approved=applySemanticEdit(book,{op:'publication',targetId:'book',value:design,reason},7,at);approved=applySemanticEdit(approved,{op:'approve',targetId:'book',value:null,reason},8,at);return {book:approved,resources}
}
