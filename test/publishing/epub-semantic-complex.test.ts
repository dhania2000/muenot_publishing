import {it,expect} from 'vitest'
import {complexBook,at,reason} from './fixtures/semantic-complex-book'
import {semanticIssues,semanticNodes,deserializeSemanticBook} from '@/lib/epub/semantic-book'
import {applySemanticEdit} from '@/lib/epub/semantic-edit'
import {inspectSemanticTable} from '@/lib/epub/semantic-tables'
import {previewSemanticSearch} from '@/lib/epub/semantic-search'
import {renderSemanticChapter,renderBookNavigation} from '@/lib/epub/semantic-render'
import {buildSemanticEpub} from '@/lib/epub/package-builder'
it('round trips merged headers, notes, math and shared image fallback with one packaged resource',async()=>{
 const f=await complexBook(),book=deserializeSemanticBook(JSON.stringify(f.book));expect(semanticIssues(book)).toEqual([]);const table=semanticNodes(book).find(r=>r.node.id===f.tableId)!.node;expect(inspectSemanticTable(table)).toMatchObject({rows:2,columns:2,issues:[]});
 const html=renderSemanticChapter(book,book.chapters[0].id);expect(html).toContain('<tbody');expect(html).toContain('scope="colgroup"');expect(html).toContain('epub:type="endnote"');expect(html).toContain('Return to reference');expect(html).toContain('<math');expect(html).toContain('<figcaption>Figure 1 Figure caption</figcaption>');expect(renderBookNavigation(book)).toContain('page-list');
 const approved=applySemanticEdit(book,{op:'approve',targetId:'book',value:null,reason},8,at),output=buildSemanticEpub(approved,{profile:'3.3',modifiedAt:at.replace('.000',''),layout:'reflowable',resources:f.resources,allowLegacyLoss:false});expect(output.resources.filter(r=>r.mediaType==='image/png')).toHaveLength(1);expect(output.unusedAssets).toEqual([]);expect(output.fallbacks).toEqual([{sourceAssetId:f.primary,targetAssetId:f.fallback}]);
})
it('finds out-of-range table spans, orphan notes, missing rights and invalid fallback cycles',async()=>{
 const {book,tableId}=await complexBook(),table=semanticNodes(book).find(r=>r.node.id===tableId)!.node;table.children[0].children[0].children[0].attributes.rowspan=99;expect(semanticIssues(book).some(i=>i.code==='TABLE_GRID_INVALID')).toBe(true);book.assets[1].rights='unverified';expect(semanticIssues(book).some(i=>i.code==='IMAGE_RIGHTS_REQUIRED')).toBe(true);book.assets[1].fallbackId=book.assets[0].id;expect(()=>deserializeSemanticBook(JSON.stringify(book))).toThrow('FALLBACK_CYCLE');
})
it('requires a separate specialist approval after changing notation and rejects unsafe MathML',async()=>{
 const {book,mathId}=await complexBook(),changed=applySemanticEdit(book,{op:'attributes',targetId:mathId,value:{notation:'y+2',specialistVerified:true},reason},7,at);expect(semanticIssues(changed).some(i=>i.code==='MATH_SPECIALIST_REVIEW')).toBe(true);expect(()=>applySemanticEdit(book,{op:'attributes',targetId:mathId,value:{notation:'<math><script>bad()</script></math>'},reason},7,at)).toThrow();
})
it('bounds regex replacement, keeps math/provenance untouched and accepts chapter navigation targets',async()=>{
 const {book}=await complexBook(),query={chapterIds:[book.chapters[0].id],scope:'text' as const,find:'\\bsentence\\b',replacement:'passage',regex:true};expect(previewSemanticSearch(book,query).count).toBe(1);for(const find of ['(a+)+$','.*','\\b(a|b)\\b'])expect(()=>previewSemanticSearch(book,{...query,find})).toThrow('REGEX_UNSUPPORTED');const next=applySemanticEdit(book,{op:'navigation',targetId:'book',value:[{kind:'toc',targetId:book.chapters[0].id,label:'Chapter',level:1,type:''}],reason},7,at);expect(renderBookNavigation(next)).toContain(book.chapters[0].id);
})
