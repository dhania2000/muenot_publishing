import {writeFile} from 'node:fs/promises'
import {it,expect} from 'vitest'
import {normalizeEpubInput} from '@/lib/epub/input-normalization'
import {inputHash,InputPackage} from '@/lib/epub/input-common'
import {emptyEpubDraft} from '@/lib/epub/intake-plan'
import {semanticFromInputs} from '@/lib/epub/semantic-book'
import {applySemanticEdit} from '@/lib/epub/semantic-edit'
import {buildSemanticEpub} from '@/lib/epub/package-builder'
import {runEpubCheck} from '@/lib/epub/epubcheck-runner'
import {rewriteZipEntries} from '@/lib/alt-text/ooxml-zip-rewrite'
import {complexBook,reason,at} from './fixtures/semantic-complex-book'
const enabled=!!process.env.EPUBCHECK_JAR&&!!process.env.EPUBCHECK_JAVA
for(const profile of ['2.0.1','3.3'])it.skipIf(!enabled)(`validates actual generated ${profile} with pinned EPUBCheck and rejects broken spine targets`,async()=>{
 const bytes=Buffer.from('<html><body><h1>Chapter One</h1><p>Representative reflowable source text.</p><h2>Section</h2><p>Hindi नमस्ते and symbols ±.</p></body></html>'),sha256=inputHash(bytes),doc=await normalizeEpubInput({name:'book.html',bytes,sha256,checksum:sha256,scanStatus:'clean'},undefined,new AbortController().signal),plan=emptyEpubDraft();plan.title='Real package fixture';plan.author='Muenot fixture';plan.configuration!.metadata.identifier='urn:uuid:11111111-1111-4111-8111-111111111111';let book=semanticFromInputs([doc],plan);book=applySemanticEdit(book,{op:'approve',targetId:'book',value:null,reason:'Compared the full semantic book and cleared all source editorial issues.'},7,'2026-12-02T00:00:00.000Z');const output=buildSemanticEpub(book,{profile,modifiedAt:'2026-12-02T00:00:00Z',layout:'reflowable',resources:new Map(),allowLegacyLoss:false});await writeFile('../epub-generated-validation-'+profile+'.epub',output.bytes);const proof=await runEpubCheck(output.bytes,new AbortController().signal);expect(proof.status,JSON.stringify(proof)).toBe('passed');expect(proof.outputSha256).toBe(inputHash(output.bytes));const broken=rewriteZipEntries(output.bytes,new Map([['epub/package.opf',Buffer.from('<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="missing"><metadata/><manifest/><spine><itemref idref="not-in-manifest"/></spine></package>')]])),bad=await runEpubCheck(broken,new AbortController().signal);expect(bad.status,JSON.stringify(bad)).toBe('failed');expect(bad.findings.some(f=>f.severity==='error')).toBe(true)
},90000)
for(const profile of ['2.0.1','3.3'])it.skipIf(!enabled)(`validates complex ${profile} math, merged headers, notes, images, RTL and page navigation`,async()=>{
 const f=await complexBook();let book=applySemanticEdit(f.book,{op:'split',targetId:f.book.chapters[0].id,value:{atBlockId:f.tableId,title:'Supplementary structures'},reason},7,at);book=applySemanticEdit(book,{op:'chapter',targetId:book.chapters[1].id,value:{linear:false,matter:'backmatter'},reason},7,at);book=applySemanticEdit(book,{op:'approve',targetId:'book',value:null,reason},8,at);const output=buildSemanticEpub(book,{profile,modifiedAt:at.replace('.000',''),layout:'reflowable',resources:f.resources,allowLegacyLoss:true}),opf=new InputPackage(output.bytes).bytesFor('EPUB/package.opf')!.toString('utf8');expect(opf).toContain('linear="no"');expect(output.resources.filter(r=>r.path.startsWith('EPUB/text/'))).toHaveLength(2);if(profile==='3.3')expect(opf).toContain('page-progression-direction="rtl"');
 const proof=await runEpubCheck(output.bytes,new AbortController().signal);expect(proof.status,JSON.stringify(proof)).toBe('passed');expect(proof.outputSha256).toBe(inputHash(output.bytes));await writeFile('../epub-generated-complex-'+profile+'.epub',output.bytes)
},90000)
