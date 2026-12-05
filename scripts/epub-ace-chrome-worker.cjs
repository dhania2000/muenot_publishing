// Official Ace/Puppeteer runner with its sandbox-disabling flags removed.
// No source package or installed dependency files are modified.
const path=require('node:path')
const root=process.env.EPUB_ACE_NODE_MODULES,chrome=process.env.EPUB_ACE_CHROME
if(!root||!chrome||!path.isAbsolute(root)||!path.isAbsolute(chrome))throw Error('ACE_BROWSER_CONFIGURATION')
for(const pkg of ['ace','ace-core','ace-axe-runner-puppeteer'])if(require(path.join(root,'@daisy',pkg,'package.json')).version!=='1.4.6')throw Error('ACE_VERSION')
const puppeteer=require(path.join(root,'puppeteer')),launch=puppeteer.launch.bind(puppeteer)
const browsers=[]
puppeteer.launch=async options=>{const browser=await launch({...options,headless:true,executablePath:chrome,args:(options.args||[]).filter(a=>!['--no-sandbox','--disable-setuid-sandbox'].includes(a))});browsers.push(browser);return browser}
// Inject only installed audit instrumentation through DevTools. The publication's
// CSP stays intact; network interception and the browser sandbox stay enabled.
const fs=require('node:fs/promises'),utils=require(path.join(root,'@daisy/puppeteer-utils'))
utils.addScripts=async(paths,page)=>{for(const file of paths){const resolved=await fs.realpath(file);if(!resolved.startsWith(path.resolve(root)+path.sep))throw Error('ACE_UNTRUSTED_AUDIT_SCRIPT');const code=await fs.readFile(resolved,'utf8');if(code.length>5000000)throw Error('ACE_AUDIT_SCRIPT_LIMIT');await page.evaluate(code)}}
utils.addScriptContents=async(contents,page)=>{for(const code of contents){if(code!=='window.__skipExpensiveContentExtractions__=true;')throw Error('ACE_UNEXPECTED_INLINE_INSTRUMENTATION');await page.evaluate(code)}}
const runner=require(path.join(root,'@daisy/ace-axe-runner-puppeteer'))
runner.concurrency=1
require(path.join(root,'@daisy/ace-cli-shared')).run(runner,async code=>{await Promise.allSettled(browsers.map(browser=>browser.close()));process.exit(code)})
