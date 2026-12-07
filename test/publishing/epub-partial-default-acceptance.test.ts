import {it,expect} from 'vitest'
import {writeFile} from 'node:fs/promises'
import {emptyEpubDraft} from '@/lib/epub/intake-plan'
import {DEFAULT_PUBLISHER_PROFILE_VERSION} from '@/lib/epub/guideline-selection'
import {resolveGuidelineSnapshot} from '@/lib/epub/guideline-profile-store'
import {normalizeEpubInput} from '@/lib/epub/input-normalization'
import {inputHash,InputPackage} from '@/lib/epub/input-common'
import {semanticFromInputs,semanticNodes,semanticHash} from '@/lib/epub/semantic-book'
import {applySemanticEdit} from '@/lib/epub/semantic-edit'
import {buildSemanticEpub} from '@/lib/epub/package-builder'
import {runEpubCheck} from '@/lib/epub/epubcheck-runner'
import {runAce} from '@/lib/epub/ace-runner'
import {checkGuidelineOutput} from '@/lib/epub/guideline-output-checks'
const enabled=!!process.env.EPUBCHECK_JAR&&!!process.env.EPUBCHECK_JAVA&&!!process.env.EPUB_ACE_NODE_MODULES
it.skipIf(!enabled)('converts an actual no-guideline source, validates original and revised EPUB bytes, and preserves prior proof',async()=>{
 const source=Buffer.from('<html lang="en"><body><h1>Owned default-profile source</h1><p>Original edition preserves café and exact source facts: 123.</p></body></html>'),sourceSha256=inputHash(source),document=await normalizeEpubInput({name:'default-source.html',bytes:source,sha256:sourceSha256,checksum:sourceSha256,scanStatus:'clean'},undefined,new AbortController().signal)
 const plan=emptyEpubDraft();plan.title='Default profile acceptance fixture';plan.author='Owned Muenot verification';plan.sources=[{name:'default-source.html',size:source.length,kind:'html'}];plan.guidelineDefaultVersion=DEFAULT_PUBLISHER_PROFILE_VERSION;plan.configuration!.metadata.identifier='urn:uuid:66666666-6666-4666-8666-666666666666'
 const standard=await resolveGuidelineSnapshot({query:async()=>{throw Error('No guideline database should be queried for the absent-guideline path')}} as any,plan,7,'11111111-1111-4111-8111-111111111111')
 expect(standard).toMatchObject({provided:false,state:'not_applicable',clientCompliance:'not_applicable',standard:{version:DEFAULT_PUBLISHER_PROFILE_VERSION}})
 const at='2026-12-06T00:00:00.000Z',reason='Owned acceptance fixture compares exact source; this is not a live reviewer, malware verdict or deployment.'
 let book=semanticFromInputs([document],plan);book=applySemanticEdit(book,{op:'approve',targetId:'book',value:null,reason},7,at)
 const retained:any[]=[]
 for(const edition of ['default','revised']){
  if(edition==='revised'){const leaf=semanticNodes(book).find(r=>!r.node.children.length&&r.node.text.includes('Original edition'))!.node;book=applySemanticEdit(book,{op:'text',targetId:leaf.id,value:'Revised edition preserves café and reviewed source facts: 456.',reason},7,at);expect(book.approval).toBeNull();book=applySemanticEdit(book,{op:'approve',targetId:'book',value:null,reason},8,at)}
  const built=buildSemanticEpub(book,{profile:'3.3',layout:'reflowable',modifiedAt:at.replace('.000',''),resources:new Map(),allowLegacyLoss:false}),epubcheck=await runEpubCheck(built.bytes,new AbortController().signal),ace=await runAce(built.bytes,new AbortController().signal),guidelines=checkGuidelineOutput(built.bytes,plan,standard.rules),body=new InputPackage(built.bytes).bytesFor('EPUB/'+built.resources.find(r=>r.path.startsWith('EPUB/text/'))!.path.slice(5))!.toString('utf8')
  expect(epubcheck.status,JSON.stringify(epubcheck)).toBe('passed');expect(ace.status,JSON.stringify(ace.findings)).toBe('passed');expect(guidelines.releaseBlocked).toBe(false);expect(guidelines.checks).toEqual([]);expect(body).toContain(edition==='default'?'123':'456');expect(built.releaseAuthorized).toBe(false)
  const proof={edition,sourceSha256,standard:standard.standard,guidelineSha256:standard.sha256,clientCompliance:standard.clientCompliance,sourceModelSha256:semanticHash(book),outputSha256:inputHash(built.bytes),epubcheck,ace,guidelines,security:'owned fixture only; no real scan attestation',releaseAuthorized:false}
  await writeFile('../epub-partial-'+edition+'.epub',built.bytes);await writeFile('../epub-partial-'+edition+'-proof.json',JSON.stringify(proof,null,2));retained.push({bytes:Buffer.from(built.bytes),proof:structuredClone(proof)})
 }
 expect(retained[0].proof.outputSha256).not.toBe(retained[1].proof.outputSha256);expect(inputHash(retained[0].bytes)).toBe(retained[0].proof.outputSha256);expect(retained[0].proof.epubcheck.status).toBe('passed');expect(retained[0].proof.sourceModelSha256).not.toBe(retained[1].proof.sourceModelSha256)
},120000)
