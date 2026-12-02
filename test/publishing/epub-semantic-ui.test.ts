import {it,expect,vi,beforeEach,afterEach} from 'vitest'
import * as React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {writeFile} from 'node:fs/promises'
import {complexBook} from './fixtures/semantic-complex-book'
import {semanticIssues} from '@/lib/epub/semantic-book'
import {renderSemanticChapter,renderBookNavigation,semanticCss} from '@/lib/epub/semantic-render'
const d=vi.hoisted(()=>({state:null as any,error:null as any}))
vi.mock('swr',()=>({default:(key:any)=>key[0].includes('builds=')?{data:{items:[]}}:{data:d.state,error:d.error,mutate:async()=>{}}}))
import {EpubSemanticEditor} from '@/components/publishing/conversion/epub/epub-semantic-editor'
beforeEach(async()=>{vi.stubGlobal('React',React);const {book}=await complexBook();book.chapters[0].title='<script>untrusted title</script>';d.error=null;d.state={book,version:0,revision:1,sha256:'f'.repeat(64),canEdit:true,history:[],diff:[],issues:semanticIssues(book),selectedChapterId:book.chapters[0].id,xhtml:renderSemanticChapter(book,book.chapters[0].id),navigation:renderBookNavigation(book),css:semanticCss(book),previewAssets:{}}})
afterEach(()=>vi.unstubAllGlobals())
const render=()=>renderToStaticMarkup(React.createElement(EpubSemanticEditor,{project:{id:'11111111-1111-4111-8111-111111111111',revision:1},requestId:'22222222-2222-4222-8222-222222222222',actorScope:'fixture',onDirtyChange:()=>{},onRefresh:async()=>{}}))
it('renders sandboxed visual/source inspection with labelled typed controls and escaped private source',()=>{const html=render();expect(html).toContain('sandbox=""');expect(html).toContain('Content-Security-Policy');expect(html).toContain('Save new semantic version');expect(html).toContain('&lt;script&gt;');expect(html).not.toContain('<script>');expect(html).toContain('Source comparison, reason and approval evidence');expect(html).toContain('Narrow reader width')})
it('hides production controls for read-only owners and suppresses retained content on access failure',()=>{d.state.canEdit=false;expect(render()).not.toContain('Save new semantic version');d.error=Error('access revoked');const html=render();expect(html).toContain('Editor could not be refreshed');expect(html).not.toContain('untrusted title');expect(html).not.toContain('Sandboxed semantic chapter')})
it('keeps the build action disabled until exact model approval',()=>{const html=render();expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Request EPUB package build<\/button>/)})
it('exports an explicit opt-in synthetic component fixture for browser review',async()=>{if(process.env.EPUB_UI_FIXTURE)await writeFile(process.env.EPUB_UI_FIXTURE,JSON.stringify(d.state));expect(d.state.book.chapters).toHaveLength(1)})
