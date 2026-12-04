import 'server-only'
import {spawn} from 'node:child_process'
import {mkdtemp,readFile,writeFile,rm,stat} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {inputHash} from './input-common'
import {inspectPackage} from './package-inspection'
export const EPUBCHECK_VERSION='5.3.0'
export const EPUBCHECK_JAR_SHA256='f7f96617c929371821609b88c8484d6dc9f24fe916499863c46094c5fb778a65'
export type EpubCheckProof={tool:'epubcheck';version:string;status:'passed'|'failed'|'unavailable'|'cancelled';outputSha256:string;findings:{id:string;severity:'error'|'warning'|'info';message:string;location:string;resolved:false}[];releaseAuthorized:false}
let active=false
export async function runEpubCheck(bytes:Buffer,signal:AbortSignal,profile='3.3'):Promise<EpubCheckProof>{
 const candidate=profile==='3.4-experimental',version=candidate?'5.4.0':EPUBCHECK_VERSION,expectedSha=candidate?'2146665a124998dc6c908010ffe0d09dc4f4c8014f2c8fd6a1aa11f64c40ac93':EPUBCHECK_JAR_SHA256;
 const proof:EpubCheckProof={tool:'epubcheck',version,status:'unavailable',outputSha256:inputHash(bytes),findings:[],releaseAuthorized:false},jar=candidate?process.env.EPUBCHECK_CANDIDATE_JAR:process.env.EPUBCHECK_JAR,java=process.env.EPUBCHECK_JAVA
 if(candidate&&process.env.EPUB_EXPERIMENTAL_34_BUILD_ENABLED!=='true')return proof;
 if(signal.aborted)return {...proof,status:'cancelled'};if(active||!jar||!java||!path.isAbsolute(jar)||!path.isAbsolute(java)||process.env.EPUBCHECK_DISABLED==='1')return proof
 let directory:string|undefined;active=true
 try{
  inspectPackage(bytes,'epub',true);if(bytes.length>25*1024*1024)throw Error('EPUBCHECK_PACKAGE_LIMIT');if(inputHash(await readFile(jar))!==expectedSha)throw Error('EPUBCHECK_VERSION_UNVERIFIED')
  directory=await mkdtemp(path.join(tmpdir(),'muenot-epubcheck-'));const epub=path.join(directory,'book.epub'),report=path.join(directory,'report.json');await writeFile(epub,bytes,{mode:0o600})
  const result=await new Promise<{code:number|null;limited:boolean;cancelled:boolean}>((resolve)=>{let length=0,limited=false,done=false;const child=spawn(java,['-Xmx256m','-Djava.net.useSystemProxies=false','-jar',jar,epub,'--json',report],{cwd:directory,windowsHide:true,shell:false,env:{NODE_ENV:'production',...(process.env.SystemRoot?{SystemRoot:process.env.SystemRoot}:{}),TEMP:directory!,TMP:directory!},stdio:['ignore','pipe','pipe']}),stop=()=>{limited=true;child.kill()},abort=()=>child.kill(),timeout=setTimeout(stop,45000),finish=(code:number|null)=>{if(done)return;done=true;clearTimeout(timeout);signal.removeEventListener('abort',abort);resolve({code,limited,cancelled:signal.aborted})};signal.addEventListener('abort',abort,{once:true});for(const output of [child.stdout,child.stderr])output.on('data',chunk=>{length+=chunk.length;if(length>256*1024)stop()});child.once('error',()=>finish(null));child.once('close',finish);if(signal.aborted)abort()})
  if(result.cancelled)return {...proof,status:'cancelled'};if(result.limited||result.code===null)return proof
  if((await stat(report)).size>2*1024*1024)throw Error('EPUBCHECK_REPORT_LIMIT');const raw=await readFile(report);if(raw.length>2*1024*1024)throw Error('EPUBCHECK_REPORT_LIMIT');const parsed=JSON.parse(raw.toString('utf8'));if(!Array.isArray(parsed.messages)||!String(parsed.checker?.checkerVersion??'').includes(version))throw Error('EPUBCHECK_REPORT_INVALID')
  proof.findings=parsed.messages.slice(0,500).map((m:any,i:number)=>({id:'epubcheck-'+i,severity:['ERROR','FATAL'].includes(m.severity)?'error':m.severity==='WARNING'?'warning':'info',message:String(m.ID??'')+': '+String(m.message??'').slice(0,1900),location:(m.locations??[]).slice(0,3).map((p:any)=>`${String(p.path??'').replace(directory!,'').slice(0,200)}:${p.line??''}:${p.column??''}`).join('; '),resolved:false}))
  proof.status=result.code===0&&!proof.findings.some(f=>f.severity==='error')?'passed':'failed';return proof
 }catch{return proof}finally{active=false;if(directory&&path.resolve(directory).startsWith(path.resolve(tmpdir())+path.sep+'muenot-epubcheck-'))await rm(directory,{recursive:true,force:true})}
}
