import {it,expect} from 'vitest'
import {REFLOWABLE_SAMPLES,reflowableSample} from './fixtures/reflowable-books'
import {buildSemanticEpub} from '@/lib/epub/package-builder'
import {optimizePublicationImages} from '@/lib/epub/layout-quality'
import {semanticNodes} from '@/lib/epub/semantic-book'
for(const genre of REFLOWABLE_SAMPLES)it(`preserves source structure and references in ${genre} reflowable output`,async()=>{const f=await reflowableSample(genre),optimized=await optimizePublicationImages(f.book,f.resources),output=buildSemanticEpub(f.book,{profile:'3.3',layout:'reflowable',modifiedAt:'2026-12-02T00:00:00Z',resources:optimized.resources,allowLegacyLoss:false});expect(output.referenceAudit).toMatchObject({passed:true,projectedBlockCount:semanticNodes(f.book).filter(r=>!r.node.attributes.mergedInto).length});expect(output.bytes.length).toBeGreaterThan(1000);if(genre==='figure-rich')expect(optimized.reports[0]).toMatchObject({criticalDetailPreserved:true,scale:1,sourcePixels:[800,600],outputPixels:[800,600]})})
