import 'server-only'
import path from 'node:path'
import {safeXml,xmlChildren,xmlAttr,localName} from './input-common'
import {semanticNodes,type SemanticBook} from './semantic-book'
export function auditPublicationReferences(book:SemanticBook,resources:{path:string;bytes:Buffer;mediaType:string}[]){
 const files=new Map(resources.map(r=>[r.path,r])),ids=new Map<string,Set<string>>(),links:{from:string;target:string}[]=[],issues:string[]=[]
 for(const r of resources){if(!['application/xhtml+xml','application/x-dtbncx+xml','application/oebps-package+xml','application/smil+xml'].includes(r.mediaType))continue;const found=new Set<string>(),walk=(nodes:any[])=>{for(const node of nodes){const id=xmlAttr(node,'id');if(id){if(found.has(id))issues.push('Duplicate ID: '+r.path+'#'+id);found.add(id)}for(const key of ['href','src','poster','epub:textref']){const target=xmlAttr(node,key);if(target)links.push({from:r.path,target})}walk(xmlChildren(node))}};walk(safeXml(r.bytes.toString('utf8').replace('<!DOCTYPE html>','')));ids.set(r.path,found)}
 for(const link of links){if(/^[a-z][a-z0-9+.-]*:/i.test(link.target))continue;const [relative,fragment]=link.target.split('#');let target:string;try{target=path.posix.normalize(path.posix.join(path.posix.dirname(link.from),decodeURIComponent(relative||path.posix.basename(link.from))))}catch{issues.push('Invalid URI: '+link.from);continue}if(!files.has(target)||fragment&&!ids.get(target)?.has(fragment))issues.push('Broken target: '+link.from+' -> '+link.target)}
 const actualIds=new Set([...ids].filter(([file])=>file.startsWith('EPUB/text/')).flatMap(([,values])=>[...values])),expected=semanticNodes(book).filter(r=>!r.node.attributes.mergedInto).map(r=>r.node.id);for(const id of expected)if(!actualIds.has(id))issues.push('Source block not projected: '+id)
 return {checkedInternalLinks:links.filter(l=>!/^\w+:/.test(l.target)).length,sourceBlockCount:expected.length,projectedBlockCount:expected.filter(id=>actualIds.has(id)).length,issues,passed:issues.length===0,externalNetworkChecked:false}
}
