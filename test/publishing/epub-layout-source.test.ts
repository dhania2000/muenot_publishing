import {it,expect} from 'vitest'
import {PDFDocument,StandardFonts} from 'pdf-lib'
import {normalizeEpubInput} from '@/lib/epub/input-normalization'
import {inputHash} from '@/lib/epub/input-common'
import {semanticFromInputs,semanticNodes} from '@/lib/epub/semantic-book'
import {emptyEpubDraft} from '@/lib/epub/intake-plan'
import {applySemanticEdit} from '@/lib/epub/semantic-edit'
import {sourceRectangle,pageProblems} from '@/lib/epub/layout-engine'
import {at,reason} from './fixtures/layout-book'
it('maps actual normalized PDF text rectangles into an explicitly reviewed fixed page without changing source bytes',async()=>{
 const pdf=await PDFDocument.create(),font=await pdf.embedFont(StandardFonts.Helvetica),page=pdf.addPage([600,800]);page.drawText('Measured native source text.',{x:40,y:700,size:18,font});const bytes=Buffer.from(await pdf.save({useObjectStreams:false})),sha256=inputHash(bytes),document=await normalizeEpubInput({name:'measured.pdf',bytes,sha256,checksum:sha256,scanStatus:'clean'},undefined,new AbortController().signal),plan=emptyEpubDraft();plan.title='Measured PDF';plan.configuration!.metadata.identifier='urn:uuid:bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';let book=semanticFromInputs([document],plan);book=applySemanticEdit(book,{op:'page',targetId:book.chapters[0].id,value:{width:600,height:800,orientation:'auto',spread:'auto',safeInset:0,mode:'positioned',genre:'general',reconstruction:'faithful',tolerance:1},reason},7,at);const text=semanticNodes(book).find(r=>r.node.text.includes('Measured native'))!.node,rect=sourceRectangle(text,book.chapters[0]);expect(rect).not.toBeNull();expect(rect!.x).toBeCloseTo(40);expect(book.chapters[0].page!.objects.find(o=>o.nodeId===text.id)).toMatchObject(rect!);expect(pageProblems(book,book.chapters[0],false)).toEqual([]);expect(text.provenance.sourceSha256).toBe(sha256);expect(inputHash(bytes)).toBe(sha256)
})
