import {it,expect,vi,beforeEach,afterEach} from 'vitest'
import * as React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {writeFile} from 'node:fs/promises'
import {layoutBook} from './fixtures/layout-book'
import {semanticIssues} from '@/lib/epub/semantic-book'
import {renderSemanticChapter,renderBookNavigation,semanticCss} from '@/lib/epub/semantic-render'
import {layoutReport} from '@/lib/epub/layout-engine'
const d=vi.hoisted(()=>({state:null as any}))
vi.mock('swr',()=>({default:(key:any)=>({data:key[0].includes('builds=')?{items:[]}:d.state,mutate:async()=>{}})}))
import {EpubSemanticEditor} from '@/components/publishing/conversion/epub/epub-semantic-editor'
beforeEach(()=>{vi.stubGlobal('React',React);const {book}=layoutBook();d.state={book,version:1,revision:1,sha256:'f'.repeat(64),canEdit:true,history:[],diff:[],issues:semanticIssues(book),selectedChapterId:book.chapters[0].id,xhtml:renderSemanticChapter(book,book.chapters[0].id,false,'fixed'),navigation:renderBookNavigation(book),css:semanticCss(book),previewAssets:{},layoutReport:layoutReport(book)}})
afterEach(()=>vi.unstubAllGlobals())
it('exposes labelled layout actions, exact-source review, reader theme and large-text preview',()=>{const html=renderToStaticMarkup(React.createElement(EpubSemanticEditor,{project:{id:'11111111-1111-4111-8111-111111111111',revision:1},requestId:'22222222-2222-4222-8222-222222222222',actorScope:'layout-test',onDirtyChange:()=>{},onRefresh:async()=>{}}));expect(html).toContain('Page dimensions and layout');expect(html).toContain('Record exact page comparison');expect(html).toContain('Separate imported source pages');expect(html).toContain('Reader theme');expect(html).toContain('400%');expect(html).toContain('Page and source layout report');expect(html).not.toContain('nativeReaderVerified&quot;: true')})
it('exports only explicitly requested synthetic browser fixtures',async()=>{if(process.env.EPUB_FIXED_UI_FIXTURE)await writeFile(process.env.EPUB_FIXED_UI_FIXTURE,JSON.stringify(d.state));if(process.env.EPUB_REFLOW_UI_FIXTURE)await writeFile(process.env.EPUB_REFLOW_UI_FIXTURE,JSON.stringify({...d.state,xhtml:renderSemanticChapter(d.state.book,d.state.selectedChapterId)}));expect(d.state.book.chapters).toHaveLength(3)})
