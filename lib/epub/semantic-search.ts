import type {SemanticBook,SemanticBlock} from './semantic-book'
export type SemanticSearch={chapterIds:string[];scope:'text'|'alt'|'metadata';find:string;replacement:string;regex?:boolean}
/** Regex supports only bounded ASCII whole-word literals (\bword\b); no backtracking operators. */
export function previewSemanticSearch(book:SemanticBook,input:SemanticSearch){
 if(!Array.isArray(input.chapterIds)||input.chapterIds.length<1||input.chapterIds.length>300||input.chapterIds.some(id=>!book.chapters.some(c=>c.id===id))||typeof input.find!=='string'||!input.find||input.find.length>200||typeof input.replacement!=='string'||input.replacement.length>1000||!['text','alt','metadata'].includes(input.scope))throw Error('SEMANTIC_SEARCH_INVALID')
 let regex:RegExp|null=null;if(input.regex){if(!/^\\b[A-Za-z0-9 _-]{1,100}\\b$/.test(input.find))throw Error('SEMANTIC_REGEX_UNSUPPORTED');regex=new RegExp(input.find,'g')}
 const changes:{targetId:string;field:string;before:string;after:string;count:number}[]=[];let total=0
 const consider=(targetId:string,field:string,before:string)=>{const count=regex?[...before.matchAll(regex)].length:before.split(input.find).length-1;if(!count)return;total+=count;if(total>500)throw Error('SEMANTIC_SEARCH_MASS_CHANGE');const after=regex?before.replace(regex,()=>input.replacement):before.split(input.find).join(input.replacement);if(after.length>32000)throw Error('SEMANTIC_SEARCH_TEXT_LIMIT');changes.push({targetId,field,before,after,count})}
 if(input.scope==='metadata'){for(const key of ['title','author','publisher','description'] as const)consider('book',key,book.metadata[key])}
 else {const visit=(nodes:SemanticBlock[])=>{for(const n of nodes){if(n.kind==='math')continue;if(input.scope==='alt'&&n.kind==='image')consider(n.id,'alt',String(n.attributes.alt??''));if(input.scope==='text'&&!n.children.length&&!['image','audio','video'].includes(n.kind))consider(n.id,'text',n.text);visit(n.children)}};for(const c of book.chapters)if(input.chapterIds.includes(c.id))visit(c.blocks)}
 return {count:total,changes}
}
