import {getSession} from '@/lib/auth'
import {checkRateLimit} from '@/lib/rate-limit'
import {readBody} from '@/lib/alt-text/document-extraction-run'
import {EpubIntakeError} from '@/lib/epub/intake'
import {listBookOrders,saveBookOrder,retryBookOrder} from '@/lib/epub/book-orders'
export const runtime='nodejs'
export const dynamic='force-dynamic'
const json=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
const failure=(e:unknown)=>e instanceof EpubIntakeError?json({success:false,code:e.code,error:e.message},e.status):json({success:false,error:'Book orders are temporarily unavailable. Your draft is kept.'},503)
export async function GET(){try{const actor=await getSession();if(!actor)return json({success:false},401);if(!(await checkRateLimit(`epub-orders-read:${actor.tenantId}:${actor.userId}`,{max:30,windowMs:60000})).allowed)return json({success:false},429);return json({success:true,...await listBookOrders(actor)})}catch(e){return failure(e)}}
export async function POST(req:Request){try{const actor=await getSession();if(!actor)return json({success:false},401);if(req.headers.get('origin')!==new URL(req.url).origin)return json({success:false},403);if(!(await checkRateLimit(`epub-orders-write:${actor.tenantId}:${actor.userId}`,{max:10,windowMs:60000})).allowed)return json({success:false},429);const bytes=await readBody(req.body,8192);if(!bytes)return json({success:false},413);let raw:any;try{raw=JSON.parse(bytes.toString('utf8'))}catch{return json({success:false},400)}return json({success:true,...await(raw?.action==='retry'&&Object.keys(raw).sort().join()==='action,id,requestId'?retryBookOrder({id:raw.id,requestId:raw.requestId},actor):saveBookOrder(raw,actor))})}catch(e){return failure(e)}}
