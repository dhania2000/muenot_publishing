import {DEFAULT_PUBLISHER_PROFILE_VERSION,parseGuidelineFiles,parseGuidelineSelection,type GuidelineFileFact,type GuidelineSelection} from "./guideline-selection"
import {parseServiceRequest,type EpubServiceRequest} from "./service-request"
import {parseReaderRequirements,type EpubReaderRequirements} from "./reader-requirements"
import {COMPATIBILITY_ACKS} from "./selection-policy"
import {DEFAULT_EPUB_CONFIGURATION,parseEpubConfiguration,configurationProblems,type EpubConfiguration} from "./configuration"
/** Bounded intake configuration, not an execution or availability claim. */
export const EPUB_SOURCES = ["docx", "pdf", "images", "html", "xml", "latex", "idml", "epub", "package", "office", "presentation", "tables", "text", "styles", "media", "dtp"] as const
export const EPUB_VERSIONS = ["3.3", "3.4-experimental", "2.0.1-legacy"] as const
export const EPUB_LAYOUTS = ["reflowable", "fixed", "mixed", "roll"] as const
export type EpubSelection = { source: typeof EPUB_SOURCES[number]; version: typeof EPUB_VERSIONS[number]; layout: typeof EPUB_LAYOUTS[number]; rendition: "single" | "multiple"; profile: "standard" | "accessible" | "enhanced" | "stem" }
export const DEFAULT_EPUB_SELECTION:EpubSelection = {source:"docx", version:"3.3", layout:"reflowable", rendition:"single", profile:"standard"}
export const EPUB_PROFILES = [
  {id:"reflowable",name:"Reflowable",sources:"DOCX, HTML, XML",detail:"Text adapts to the reader’s screen and font settings.",limit:"Complex page geometry needs editorial restructuring.",page:"layout-settings",status:"Planned"},
  {id:"fixed",name:"Fixed layout",sources:"Designed PDF, IDML, images",detail:"Preserve deliberate page composition and image placement.",limit:"Zoom and reading order require reader-specific review.",page:"layout-settings",status:"Conditional"},
  {id:"mixed",name:"Mixed layout",sources:"Structured text with fixed inserts",detail:"Combine reflowable chapters and designed inserts.",limit:"Reader support varies; separate editions may be needed.",page:"layout-settings",status:"Conditional"},
  {id:"roll",name:"Continuous / roll",sources:"Long illustrated content",detail:"Plan a continuous reading presentation.",limit:"A product layout choice, not a separate EPUB standard.",page:"layout-settings",status:"Conditional"},
  {id:"accessible",name:"Accessible publication",sources:"Structured sources with reviewed alternatives",detail:"Target accessible navigation, text and media alternatives.",limit:"Automated checks and human review are both required.",page:"accessibility-checks",status:"Planned"},
  {id:"enhanced",name:"Enhanced / multimedia",sources:"Text, licensed audio and video",detail:"Plan synchronized narration and rich media.",limit:"Codecs, rights, transcripts and reader support must be verified.",page:"media-manager",status:"Conditional"},
  {id:"stem",name:"STEM",sources:"DOCX, XML, LaTeX",detail:"Preserve equations, notation, tables and scientific figures.",limit:"Supported notation, figures and source comparisons require assigned experts and actual reader QA.",page:"accessibility-checks",status:"Conditional"},
  {id:"legacy",name:"Legacy EPUB",sources:"Rights-cleared EPUB 2 / earlier EPUB 3",detail:"Plan inspection, migration and explicit feature-loss review.",limit:"DRM removal and protected-source processing are unsupported.",page:"epub-validation",status:"Conditional"},
] as const
export function selectionProblems(s:EpubSelection):string[]{
  const errors:string[]=[]
  if(s.version==="2.0.1-legacy"&&(s.layout!=="reflowable"||s.profile!=="standard"||s.rendition!=="single"))errors.push("Legacy EPUB 2 planning supports a standard, single reflowable rendition. Use EPUB 3.3 for other profiles.")
  if(s.layout==="roll"&&s.rendition==="multiple")errors.push("Continuous / roll with multiple renditions is not a defined profile. Choose a single rendition or reflowable layout.")
  if(s.profile==="enhanced"&&s.layout==="roll")errors.push("Enhanced continuous / roll output has no approved compatibility profile. Choose reflowable or fixed layout.")
  return errors
}
export function detectEpubSource(name:string):EpubSelection["source"]|null {
  const ext=name.toLowerCase().split(".").at(-1)
  if(ext==="zip")return "package"
  if(["doc","rtf","odt"].includes(ext??""))return "office"
  if(["pptx","ppt"].includes(ext??""))return "presentation"
  if(["xlsx","xls","csv"].includes(ext??""))return "tables"
  if(["txt","md","markdown"].includes(ext??""))return "text"
  if(["css","ttf","otf"].includes(ext??""))return "styles"
  if(["mp3","wav","mp4","m4a","aac","ogg","webm","srt","vtt","smil"].includes(ext??""))return "media"
  if(["qxp","qxd","indd"].includes(ext??""))return "dtp"
  if(["jats","bits","nlm","dbk","tei","dita","ditamap","xsd"].includes(ext??""))return "xml"
  if(["png","jpg","jpeg","tif","tiff","webp","svg"].includes(ext??""))return "images"
  if(["html","xhtml","htm"].includes(ext??""))return "html"
  if(ext==="tex")return "latex"
  return ["docx","pdf","xml","idml","epub"].includes(ext??"")?ext as EpubSelection["source"]:null
}
export type EpubDraft = {schemaVersion:1;title:string;author:string;guidelineNotes:string;selection:EpubSelection;configuration?:EpubConfiguration;guidelineDefaultVersion?:string;guidelineFiles?:GuidelineFileFact[];guidelineSelection?:GuidelineSelection;compatibilityAcknowledgements?:string[];requirements?:EpubReaderRequirements;serviceRequest?:EpubServiceRequest;step:number;sources:{name:string;size:number;kind:EpubSelection["source"];purpose?:"main"|"supplement"|"cover"|"reference"}[]}
export const emptyEpubDraft=():EpubDraft=>({schemaVersion:1,title:"",author:"",guidelineNotes:"",selection:{...DEFAULT_EPUB_SELECTION},configuration:structuredClone(DEFAULT_EPUB_CONFIGURATION),step:0,sources:[]})
export function parseEpubDraft(raw:unknown):EpubDraft|null {
  if(!raw||typeof raw!=="object"||Array.isArray(raw))return null
  const d=raw as any,s=d.selection
  if(Object.keys(d).some(k=>!["schemaVersion","title","author","guidelineNotes","selection","configuration","compatibilityAcknowledgements","requirements","serviceRequest","guidelineFiles","guidelineSelection","guidelineDefaultVersion","step","sources"].includes(k))||d.schemaVersion!==1||typeof d.title!=="string"||d.title.length>160||typeof d.author!=="string"||d.author.length>160||typeof d.guidelineNotes!=="string"||d.guidelineNotes.length>2000||!Number.isInteger(d.step)||d.step<0||d.step>4||!s||Object.keys(s).sort().join()!=="layout,profile,rendition,source,version"||!EPUB_SOURCES.includes(s.source)||!EPUB_VERSIONS.includes(s.version)||!EPUB_LAYOUTS.includes(s.layout)||!["single","multiple"].includes(s.rendition)||!["standard","accessible","enhanced","stem"].includes(s.profile)||selectionProblems(s).length||!Array.isArray(d.sources)||d.sources.length>10)return null
  if([d.title,d.author,d.guidelineNotes].some(v=>!v.isWellFormed()||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(v)))return null
  if(d.compatibilityAcknowledgements!==undefined&&(!Array.isArray(d.compatibilityAcknowledgements)||d.compatibilityAcknowledgements.length>COMPATIBILITY_ACKS.length||new Set(d.compatibilityAcknowledgements).size!==d.compatibilityAcknowledgements.length||d.compatibilityAcknowledgements.some((id:unknown)=>!COMPATIBILITY_ACKS.includes(id as any))))return null
  if(d.guidelineDefaultVersion!==undefined&&d.guidelineDefaultVersion!==DEFAULT_PUBLISHER_PROFILE_VERSION)return null
  const guidelineFiles=parseGuidelineFiles(d.guidelineFiles),guidelineSelection=parseGuidelineSelection(d.guidelineSelection);if(!guidelineFiles||!guidelineSelection)return null
  const serviceRequest=parseServiceRequest(d.serviceRequest);if(!serviceRequest)return null
  const requirements=parseReaderRequirements(d.requirements);if(!requirements)return null
  const configuration=parseEpubConfiguration(d.configuration)
  if(!configuration||configurationProblems(configuration,s).length)return null
  for(const f of d.sources)if(!f||Object.keys(f).some(k=>!["kind","name","size","purpose"].includes(k))||!["main","supplement","cover","reference"].includes(f.purpose??"main")||typeof f.name!=="string"||!f.name||f.name.length>255||/[\x00-\x1f\\/]/.test(f.name)||!Number.isSafeInteger(f.size)||f.size<1||f.size>25*1024*1024||!EPUB_SOURCES.includes(f.kind)||detectEpubSource(f.name)!==f.kind)return null
  if(d.sources.reduce((n:number,f:any)=>n+f.size,0)+guidelineFiles.reduce((n,f)=>n+f.size,0)>100*1024*1024)return null
  return {...structuredClone(d),configuration,...(d.guidelineFiles?{guidelineFiles}:{}),...(d.guidelineSelection?{guidelineSelection}:{}),...(d.requirements?{requirements}:{}),...(d.serviceRequest?{serviceRequest}:{})}
}
