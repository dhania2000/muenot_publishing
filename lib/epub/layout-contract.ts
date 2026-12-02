import type {SemanticBook} from './semantic-book'

export type PublicationDesign = {
  template:'trade'|'academic'|'accessible'
  indent:number; before:number; after:number; align:'start'|'center'|'justify'; hanging:boolean
  headingRatio:number; listMarker:'decimal'|'lower-alpha'|'lower-roman'
  imagePlacement:'block'|'wrap-start'|'wrap-end'
  maxImagePercent:number
  imagePolicy:{mode:'lossless'|'reviewed-downsample';maxEdge:number;minimumScale:number}
  rendition:'primary'|'reflowable-companion'
}
export type PageObject={nodeId:string;x:number;y:number;width:number;height:number;rotation:0|90|180|270;fontSize:number;critical:boolean}
export type PageDesign={
  referenceAssetId?:string|null;pixelTolerance?:number
  width:number;height:number;orientation:'auto'|'portrait'|'landscape'
  spread:'auto'|'left'|'right'|'center';safeInset:number
  genre:'general'|'picture-book'|'comic';mode:'positioned'|'image'
  reconstruction:'faithful'|'adapted';tolerance:number
  objects:PageObject[]
  review:{sha256:string;actorId:number;at:string;reason:string}|null
}
export const DEFAULT_PUBLICATION_DESIGN:PublicationDesign={template:'trade',indent:0,before:0,after:.7,align:'start',hanging:false,headingRatio:1.2,listMarker:'decimal',imagePlacement:'block',maxImagePercent:100,imagePolicy:{mode:'lossless',maxEdge:4096,minimumScale:1},rendition:'primary'}
const object=(v:any)=>!!v&&typeof v==='object'&&!Array.isArray(v)
const keys=(v:any,k:string)=>object(v)&&Object.keys(v).sort().join()===k
const number=(v:any,min:number,max:number)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max
export function validPublicationDesign(v:any):v is PublicationDesign{
 return keys(v,'after,align,before,hanging,headingRatio,imagePlacement,imagePolicy,indent,listMarker,maxImagePercent,rendition,template')&&['trade','academic','accessible'].includes(v.template)&&number(v.indent,0,4)&&number(v.before,0,3)&&number(v.after,0,3)&&['start','center','justify'].includes(v.align)&&typeof v.hanging==='boolean'&&number(v.headingRatio,1,1.6)&&['decimal','lower-alpha','lower-roman'].includes(v.listMarker)&&['block','wrap-start','wrap-end'].includes(v.imagePlacement)&&number(v.maxImagePercent,50,100)&&keys(v.imagePolicy,'maxEdge,minimumScale,mode')&&['lossless','reviewed-downsample'].includes(v.imagePolicy.mode)&&Number.isInteger(v.imagePolicy.maxEdge)&&number(v.imagePolicy.maxEdge,512,8192)&&number(v.imagePolicy.minimumScale,.5,1)&&['primary','reflowable-companion'].includes(v.rendition)
}
export function validPageDesign(p:any):p is PageDesign{
 const base=p&&Object.fromEntries(Object.entries(p).filter(([key])=>!['referenceAssetId','pixelTolerance'].includes(key)))
 return keys(base,'genre,height,mode,objects,orientation,reconstruction,review,safeInset,spread,tolerance,width')&&(p.referenceAssetId===undefined||p.referenceAssetId===null||/^b_[a-f0-9]{24}$/.test(p.referenceAssetId))&&(p.pixelTolerance===undefined||number(p.pixelTolerance,0,.1))&&number(p.width,32,8000)&&number(p.height,32,32000)&&p.width*p.height<=20000000&&['auto','portrait','landscape'].includes(p.orientation)&&['auto','left','right','center'].includes(p.spread)&&number(p.safeInset,0,Math.min(p.width,p.height)/4)&&['general','picture-book','comic'].includes(p.genre)&&['positioned','image'].includes(p.mode)&&['faithful','adapted'].includes(p.reconstruction)&&number(p.tolerance,0,10)&&Array.isArray(p.objects)&&p.objects.length<=1000&&new Set(p.objects.map((o:any)=>o?.nodeId)).size===p.objects.length&&p.objects.every((o:any)=>keys(o,'critical,fontSize,height,nodeId,rotation,width,x,y')&&/^b_[a-f0-9]{24}$/.test(o.nodeId)&&number(o.x,-8000,32000)&&number(o.y,-32000,32000)&&number(o.width,1,32000)&&number(o.height,1,32000)&&[0,90,180,270].includes(o.rotation)&&number(o.fontSize,6,200)&&typeof o.critical==='boolean')&&(p.review===null||keys(p.review,'actorId,at,reason,sha256')&&/^[a-f0-9]{64}$/.test(p.review.sha256)&&Number.isInteger(p.review.actorId)&&typeof p.review.at==='string'&&typeof p.review.reason==='string'&&p.review.reason.length>=20&&p.review.reason.length<=1000)
}
export function publicationDesign(book:SemanticBook){return book.publication??DEFAULT_PUBLICATION_DESIGN}
export function effectiveBookLayout(book:SemanticBook,requested:string){return publicationDesign(book).rendition==='reflowable-companion'?'reflowable':requested}
