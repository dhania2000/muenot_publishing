import {it,expect,vi,beforeEach} from 'vitest'
import {createCanvas} from '@napi-rs/canvas'
import {complexBook} from './fixtures/semantic-complex-book'
import {inputHash} from '@/lib/epub/input-common'
const d=vi.hoisted(()=>({row:null as any,query:vi.fn()}))
vi.mock('@/lib/db',()=>({query:d.query}))
vi.mock('@/lib/tenant-scope',()=>({currentTenantId:()=>9}))
import {semanticAssetBytes} from '@/lib/epub/semantic-assets'
beforeEach(()=>{d.query.mockReset().mockImplementation(async()=>d.row?[d.row]:[])})
async function fixture(){const f=await complexBook(),canvas=createCanvas(8,8);canvas.getContext('2d').fillRect(0,0,8,8);const bytes=await canvas.encode('png'),sha256=inputHash(bytes);f.book.assets[1]={...f.book.assets[1],sourceName:'image.png',path:'image.png',sha256};d.row={body:bytes,checksum:sha256,scan_status:'clean'};return {...f,manifest:[{name:'image.png',fileId:11,sha256}]}}
it('loads tenant/project-scoped clean bytes, independently decodes and encodes a shared fallback',async()=>{const f=await fixture(),resources=await semanticAssetBytes('project',f.manifest,f.book);expect(resources.size).toBe(1);expect(resources.get(f.fallback)?.bytes.subarray(1,4).toString()).toBe('PNG');expect(d.query.mock.calls[0][1]).toEqual([9,'project',11]);expect(d.query.mock.calls[0][0]).toContain("f.entity_type='epub_project'");expect(d.query).toHaveBeenCalledOnce()})
it('rejects pending/infected/foreign or tampered source bytes and changed asset hashes',async()=>{const f=await fixture();for(const status of ['pending','infected']){d.row.scan_status=status;await expect(semanticAssetBytes('project',f.manifest,f.book)).rejects.toThrow('SOURCE_CHANGED')}d.row.scan_status='clean';d.row.body=Buffer.from('tampered');await expect(semanticAssetBytes('project',f.manifest,f.book)).rejects.toThrow('SOURCE_CHANGED');d.row=null;await expect(semanticAssetBytes('foreign',f.manifest,f.book)).rejects.toThrow('SOURCE_CHANGED')})
it('observes cancellation before reading private source bytes',async()=>{const f=await fixture(),abort=new AbortController();abort.abort();await expect(semanticAssetBytes('project',f.manifest,f.book,abort.signal)).rejects.toThrow('CANCELLED');expect(d.query).not.toHaveBeenCalled()})
