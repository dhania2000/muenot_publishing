import {it,expect} from 'vitest'
import {effectiveEpubPriority,fairEpubQueue} from '@/lib/epub/queue-policy'
it('ages an old low-priority EPUB job into the same highest-priority fair group',()=>{expect(effectiveEpubPriority(0,0,45*60000)).toBe(9);expect(effectiveEpubPriority(9,0,45*60000)).toBe(9)})
it('bounds waiting under sustained high-priority arrivals and rotates equivalent tenant service',()=>{
 const old={id:1,tenantId:1,priority:0,createdAt:0,availableAt:0},jobs=[old],served=new Map<number,number>();let oldServed=false
 for(let minute=0;minute<100;minute++){const now=minute*60000;jobs.push({id:minute+2,tenantId:2+minute%4,priority:9,createdAt:now,availableAt:now});const next=fairEpubQueue(jobs,served,now)[0];served.set(next.tenantId,now);jobs.splice(jobs.findIndex(j=>j.id===next.id),1);if(next.id===1){oldServed=true;expect(minute).toBeLessThanOrEqual(50);break}}
 expect(oldServed).toBe(true)
 const equivalent=[1,2,3].map(id=>({id,tenantId:id,priority:5,createdAt:0,availableAt:0}));expect(fairEpubQueue(equivalent,new Map([[1,100],[2,10],[3,20]]),1000).map(j=>j.tenantId)).toEqual([2,3,1])
})
