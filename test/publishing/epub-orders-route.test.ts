import {it,expect,vi,beforeEach} from 'vitest'
const d=vi.hoisted(()=>({actor:{tenantId:9,userId:5,role:'client'} as any,rate:true,list:vi.fn(),save:vi.fn(),retry:vi.fn()}))
vi.mock('@/lib/auth',()=>({getSession:async()=>d.actor}))
vi.mock('@/lib/rate-limit',()=>({checkRateLimit:async()=>({allowed:d.rate})}))
vi.mock('@/lib/epub/book-orders',()=>({listBookOrders:d.list,saveBookOrder:d.save,retryBookOrder:d.retry}))
import {GET,POST} from '@/app/api/conversion/epub/orders/route'
const url='http://local/api/conversion/epub/orders',req=(raw:string,origin='http://local')=>new Request(url,{method:'POST',headers:{origin},body:raw})
beforeEach(()=>{d.actor={tenantId:9,userId:5,role:'client'};d.rate=true;d.list.mockReset().mockResolvedValue({items:[]});d.save.mockReset().mockResolvedValue({version:1});d.retry.mockReset().mockResolvedValue({results:[]})})
it('requires authentication, same-origin, rate and bounded JSON before creating book orders',async()=>{d.actor=null;expect((await GET()).status).toBe(401);expect((await POST(req('{}'))).status).toBe(401);d.actor={tenantId:9,userId:5,role:'client'};expect((await POST(req('{}','http://foreign'))).status).toBe(403);d.rate=false;expect((await POST(req('{}'))).status).toBe(429);d.rate=true;expect((await POST(req('x'.repeat(8193)))).status).toBe(413);expect((await POST(req('invalid'))).status).toBe(400);expect(d.save).not.toHaveBeenCalled()})
it('uses trusted actor scope and serves private order responses',async()=>{const result=await GET();expect(result.headers.get('cache-control')).toBe('private, no-store');expect(d.list).toHaveBeenCalledWith(d.actor);await POST(req(JSON.stringify({id:'fixture',expectedVersion:0,name:'order',bookIds:[]})));expect(d.save).toHaveBeenCalledWith({id:'fixture',expectedVersion:0,name:'order',bookIds:[]},d.actor)})
