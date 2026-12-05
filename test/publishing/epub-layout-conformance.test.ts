import {it,expect,vi} from 'vitest'
import {writeFile} from 'node:fs/promises'
import {approvedLayoutBook,reason,at} from './fixtures/layout-book'
import {DEFAULT_PUBLICATION_DESIGN} from '@/lib/epub/layout-contract'
import {applySemanticEdit} from '@/lib/epub/semantic-edit'
import {buildSemanticEpub} from '@/lib/epub/package-builder'
import {runEpubCheck} from '@/lib/epub/epubcheck-runner'
import {REFLOWABLE_SAMPLES,reflowableSample} from './fixtures/reflowable-books'
const enabled=!!process.env.EPUBCHECK_JAR&&!!process.env.EPUBCHECK_JAVA
for(const genre of REFLOWABLE_SAMPLES)it.skipIf(!enabled)(`real conformance for representative ${genre} book`,async()=>{const f=await reflowableSample(genre),output=buildSemanticEpub(f.book,{profile:'3.3',layout:'reflowable',modifiedAt:at.replace('.000',''),resources:f.resources,allowLegacyLoss:false}),proof=await runEpubCheck(output.bytes,new AbortController().signal);expect(proof.status,JSON.stringify(proof)).toBe('passed');await writeFile('../epub-phase10-genre-'+genre+'.epub',output.bytes);await writeFile('../epub-phase10-genre-'+genre+'-proof.json',JSON.stringify(proof))},90000)
for(const layout of ['fixed','mixed'] as const)it.skipIf(!enabled)(`real EPUB 3.3 conformance for reviewed ${layout} pages, spreads and text`,async()=>{
 const {book}=approvedLayoutBook(layout),output=buildSemanticEpub(book,{profile:'3.3',layout,modifiedAt:at.replace('.000',''),resources:new Map(),allowLegacyLoss:false}),proof=await runEpubCheck(output.bytes,new AbortController().signal);expect(proof.status,JSON.stringify(proof)).toBe('passed');await writeFile('../epub-phase11-'+layout+'.epub',output.bytes);await writeFile('../epub-phase11-'+layout+'-proof.json',JSON.stringify(proof))
},90000)
for(const template of ['trade','academic','accessible'] as const)it.skipIf(!enabled)(`real EPUBCheck for reflowable ${template} template`,async()=>{
 let {book}=approvedLayoutBook();book=applySemanticEdit(book,{op:'publication',targetId:'book',value:{...DEFAULT_PUBLICATION_DESIGN,template,rendition:'reflowable-companion'},reason},7,at);book=applySemanticEdit(book,{op:'approve',targetId:'book',value:null,reason},8,at);const output=buildSemanticEpub(book,{profile:'3.3',layout:'fixed',modifiedAt:at.replace('.000',''),resources:new Map(),allowLegacyLoss:false}),proof=await runEpubCheck(output.bytes,new AbortController().signal);expect(proof.status,JSON.stringify(proof)).toBe('passed');await writeFile('../epub-phase10-'+template+'.epub',output.bytes);await writeFile('../epub-phase10-'+template+'-proof.json',JSON.stringify(proof))
},90000)
it.skipIf(!enabled||!process.env.EPUBCHECK_CANDIDATE_JAR)('real gated EPUB 3.4 candidate roll conformance with the separate 5.4.0 tool',async()=>{
 vi.stubEnv('EPUB_EXPERIMENTAL_34_BUILD_ENABLED','true');try{const {book}=approvedLayoutBook('roll'),output=buildSemanticEpub(book,{profile:'3.4-experimental',layout:'roll',modifiedAt:at.replace('.000',''),resources:new Map(),allowLegacyLoss:false}),proof=await runEpubCheck(output.bytes,new AbortController().signal,'3.4-experimental');expect(proof.status,JSON.stringify(proof)).toBe('passed');expect(proof.version).toBe('5.4.0');await writeFile('../epub-phase11-roll.epub',output.bytes);await writeFile('../epub-phase11-roll-proof.json',JSON.stringify(proof))}finally{vi.unstubAllEnvs()}
},90000)
