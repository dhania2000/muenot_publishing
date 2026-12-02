import {normalizeEpubInput} from '@/lib/epub/input-normalization'
import {inputHash} from '@/lib/epub/input-common'
import {emptyEpubDraft} from '@/lib/epub/intake-plan'
import {semanticFromInputs,semanticId,type SemanticBlock,type BlockKind} from '@/lib/epub/semantic-book'
import {applySemanticEdit} from '@/lib/epub/semantic-edit'
export const reason='Compared the source notation, permissions and structural relationships against the exact manuscript.'
export const at='2026-12-02T00:00:00.000Z'
export async function complexBook(){
 const bytes=Buffer.from('<html><body><h1>Complex book</h1><p>One representative sentence.</p></body></html>'),sha256=inputHash(bytes),doc=await normalizeEpubInput({name:'complex.html',bytes,sha256,checksum:sha256,scanStatus:'clean'},undefined,new AbortController().signal),plan=emptyEpubDraft();plan.title='Complex & multilingual fixture';plan.author='Fixture author';plan.configuration!.metadata.identifier='urn:uuid:11111111-1111-4111-8111-111111111111';let book=semanticFromInputs([doc],plan),i=0;const provenance=book.chapters[0].blocks[0].provenance;
 const block=(kind:BlockKind,text='',attributes:SemanticBlock['attributes']={},children:SemanticBlock[]=[]):SemanticBlock=>({id:semanticId('complex-fixture',String(++i)),kind,text,attributes,children,provenance:structuredClone(provenance),lastEdit:null});
 const header=block('cell','Grouped header',{header:true,scope:'colgroup',colspan:2}),table=block('table','',{caption:'Merged cells',description:'Two columns share a grouped header.'},[block('section','',{},[block('row','',{},[header]),block('row','',{},[block('cell','Value A',{headers:header.id}),block('cell','Value B',{headers:header.id})])])]);
 const note=block('note','A cross-reference note.',{noteType:'endnote'}),link=block('link','Read the note',{targetId:note.id}),page=block('pagebreak','',{pageLabel:'iv'}),math=block('math','',{fallback:'x squared plus one',specialistVerified:false}),image=block('image','',{alt:'One pixel test image',caption:'Figure caption',label:'Figure 1'}),alternate=block('image','',{alt:'Same authorized fallback image'});
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jFz0AAAAASUVORK5CYII=','base64'),primary=semanticId('complex-asset','primary'),fallback=semanticId('complex-asset','fallback');
 book.assets=[{id:primary,sourceName:'complex.html',originalAssetId:'noncore',path:'image.tif',sha256:null,mediaType:'image/tiff',available:false,rights:'unverified',credit:'',licence:'',fallbackId:fallback,properties:{}},{id:fallback,sourceName:'complex.html',originalAssetId:'png',path:'image.png',sha256:inputHash(png),mediaType:'image/png',available:true,rights:'reviewed',credit:'Fixture author',licence:'Owned test fixture',fallbackId:null,properties:{}}];image.attributes.assetId=primary;alternate.attributes.assetId=fallback;
 book.chapters[0].blocks.push(table,link,note,page,math,image,alternate);book.navigation.push({kind:'page',targetId:page.id,label:'iv',level:1,type:''},{kind:'landmark',targetId:book.chapters[0].id,label:'Start reading',level:1,type:'bodymatter'});book.style.direction='rtl';
 book=applySemanticEdit(book,{op:'attributes',targetId:math.id,value:{notation:'x^2+1'},reason},7,at);book=applySemanticEdit(book,{op:'attributes',targetId:math.id,value:{specialistVerified:true},reason},8,at);
 return {book,tableId:table.id,mathId:math.id,primary,fallback,png,resources:new Map([[fallback,{bytes:png,mediaType:'image/png'}]])}
}
