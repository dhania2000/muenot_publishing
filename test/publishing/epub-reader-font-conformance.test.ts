import {runAce} from '@/lib/epub/ace-runner'
import {it,expect} from 'vitest'
import path from 'node:path'
import {readFile,writeFile} from 'node:fs/promises'
import {languageBook,reason,at} from './fixtures/language-book'
import {semanticId,semanticNodes} from '@/lib/epub/semantic-book'
import {applySemanticEdit} from '@/lib/epub/semantic-edit'
import {inputHash} from '@/lib/epub/input-common'
import {inspectPublicationFont} from '@/lib/epub/publication-fonts'
import {buildSemanticEpub} from '@/lib/epub/package-builder'
import {runEpubCheck} from '@/lib/epub/epubcheck-runner'
const enabled=!!process.env.EPUB_READER_FONT_FIXTURES&&!!process.env.EPUB_FONT_PYTHON&&!!process.env.EPUB_FONTTOOLS_PATH&&!!process.env.EPUBCHECK_JAR&&!!process.env.EPUBCHECK_JAVA&&!!process.env.EPUB_ACE_NODE_MODULES
it.skipIf(!enabled)('packages real OFL reading fonts with exact regular/bold mappings and retained subset evidence',async()=>{
 let {book}=languageBook('hi','devanagari','नमस्ते भारत क्ष त्र ज्ञ। Source proof: café 123.');book.metadata.title='Muenot font proof';book.style.font='sans-serif';const licence=await readFile('test/fixtures/fonts/OFL.txt','utf8'),resources=new Map<string,{bytes:Buffer;mediaType:string}>(),proofs:any[]=[]
 for(const weight of [400,700]){const bytes=await readFile(path.join(process.env.EPUB_READER_FONT_FIXTURES!,'NotoSansDevanagari-'+weight+'.ttf')),assetId=semanticId('real-reader-font',String(weight));book.assets.push({id:assetId,sourceName:'NotoSansDevanagari-'+weight+'.ttf',originalAssetId:'font-'+weight,path:'NotoSansDevanagari-'+weight+'.ttf',sha256:inputHash(bytes),mediaType:'font/ttf',available:true,rights:'reviewed',credit:'The Noto Project Authors',licence:'SIL Open Font License 1.1',fallbackId:null,properties:{}});book=applySemanticEdit(book,{op:'font_bundle',targetId:'book',value:{assetId,family:'sans-serif',weight,style:'normal',subset:true,embeddingGrant:'SIL OFL 1.1 permits redistribution, embedding and modifications of this Noto test font.',licenceText:licence,source:'Vendored Noto Sans Devanagari OFL font, pinned fontTools static instance '+weight},reason},7,at);const text=semanticNodes(book).filter(r=>!r.node.children.length).map(r=>r.node.text).join('\n')+'\n'+Object.values(book.metadata).join('\n')+'\n'+book.navigation.map(n=>n.label).join('\n'),subset=await inspectPublicationFont(bytes,text,true);expect(subset.proof).toMatchObject({weight,italic:false,missingCount:0,shapingVerified:false});expect(subset.bytes.length).toBeLessThan(bytes.length);resources.set(assetId,{bytes:subset.bytes,mediaType:'font/ttf'});proofs.push(subset.proof)}
 book=applySemanticEdit(book,{op:'approve',targetId:'book',value:null,reason},8,at);const built=buildSemanticEpub(book,{profile:'3.3',layout:'reflowable',modifiedAt:at.replace('.000',''),resources,allowLegacyLoss:false}),validator=await runEpubCheck(built.bytes,new AbortController().signal);expect(validator.status,JSON.stringify(validator)).toBe('passed');const ace=await runAce(built.bytes,new AbortController().signal);expect(ace.status,JSON.stringify(ace.findings)).toBe('passed');await writeFile('../epub-partial-real-font.epub',built.bytes);await writeFile('../epub-partial-real-font-proof.json',JSON.stringify({outputSha256:inputHash(built.bytes),validator,ace,fonts:proofs,licenceSha256:inputHash(licence),nativeShapingProof:false,releaseAuthorized:false},null,2))
},90000)
