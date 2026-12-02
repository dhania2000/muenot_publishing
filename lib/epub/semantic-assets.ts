import 'server-only'
import {query} from '@/lib/db'
import {currentTenantId} from '@/lib/tenant-scope'
import {inputHash,InputPackage} from './input-common'
import {imageMediaType,decodeInputRaster,inspectSvg} from './input-images'
import {resolveSemanticImage,type SemanticBook} from './semantic-book'
export async function semanticAssetBytes(projectId:string,manifest:any[],book:SemanticBook,signal?:AbortSignal,onlyIds?:Set<string>,includeReferences=false){
 const resources=new Map<string,{bytes:Buffer;mediaType:string}>(),used=new Set<string>();const visit=(nodes:SemanticBook['chapters'][number]['blocks'])=>{for(const n of nodes){if(n.kind==='image')used.add(String(n.attributes.assetId));visit(n.children)}};for(const chapter of book.chapters){visit(chapter.blocks);if(includeReferences&&chapter.page?.referenceAssetId)used.add(chapter.page.referenceAssetId)}
 let loadedSource='',loadedFile:Buffer|null=null,pack:InputPackage|null=null,totalBytes=0;for(const id of [...used].filter(id=>!onlyIds||onlyIds.has(id)).sort((a,b)=>String(book.assets.find(asset=>asset.id===a)?.sourceName).localeCompare(String(book.assets.find(asset=>asset.id===b)?.sourceName)))){if(signal?.aborted)throw Error('EPUB_ASSET_CANCELLED');const asset=resolveSemanticImage(book,id),source=manifest.find(s=>s.name===asset?.sourceName);if(!asset||!source)throw Error('EPUB_ASSET_SOURCE_MISSING');if(loadedSource!==source.name){const rows=await query<any[]>("SELECT b.body,f.checksum,f.scan_status FROM app_files f JOIN app_file_blobs b ON b.tenant_id=f.tenant_id AND b.object_key=f.object_key WHERE f.tenant_id=? AND f.entity_type='epub_project' AND f.entity_id=? AND f.id=? AND f.upload_status='uploaded' AND f.size_bytes<=26214400 AND LENGTH(b.body)<=26214400",[currentTenantId(),projectId,source.fileId]),file=rows[0];if(!file||file.scan_status!=='clean'||file.checksum!==source.sha256||inputHash(file.body)!==source.sha256)throw Error('EPUB_ASSET_SOURCE_CHANGED');loadedSource=source.name;loadedFile=Buffer.from(file.body);pack=null}
  const original=asset.path===source.name?loadedFile:(pack??=new InputPackage(loadedFile!)).bytesFor(asset.path,16*1024*1024);if(!original||asset.sha256&&inputHash(original)!==asset.sha256)throw Error('EPUB_ASSET_CHANGED');const mime=imageMediaType(asset.path)
  if(mime==='image/svg+xml')resources.set(asset.id,{bytes:Buffer.from(inspectSvg(original).svg),mediaType:mime})
  else {const raster=await decodeInputRaster(original,mime);resources.set(asset.id,{bytes:raster.png,mediaType:'image/png'})}totalBytes+=resources.get(asset.id)!.bytes.length;if(totalBytes>64*1024*1024)throw Error('EPUB_ASSET_TOTAL_LIMIT')
 }
 return resources
}
