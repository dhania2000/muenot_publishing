import {mathjax} from '@mathjax/src/js/mathjax.js'
import {MathML} from '@mathjax/src/js/input/mathml.js'
import {SVG} from '@mathjax/src/js/output/svg.js'
import {liteAdaptor} from '@mathjax/src/js/adaptors/liteAdaptor.js'
import {RegisterHTMLHandler} from '@mathjax/src/js/handlers/html.js'
import {MathJaxNewcmFont} from '@mathjax/mathjax-newcm-font/js/svg.js'
import '@mathjax/src/js/util/asyncLoad/esm.js'
let input='';for await(const chunk of process.stdin){input+=chunk;if(input.length>240000)throw Error('MATH_INPUT_LIMIT')}
const value=JSON.parse(input);if(typeof value.mathml!=='string'||value.mathml.length>200000||/<!|<\?|<script|\b(?:href|src)\s*=/i.test(value.mathml))throw Error('MATH_SOURCE_INVALID')
const adaptor=liteAdaptor({fontSize:16});RegisterHTMLHandler(adaptor)
const output=new SVG({fontCache:'none',fontData:MathJaxNewcmFont,linebreaks:{inline:false}}),document=mathjax.document('',{InputJax:new MathML(),OutputJax:output})
const displayMath=value.mathml.replace(/^<math([^>]*)>/,(_all,attrs)=>'<math'+attrs.replace(/\s+display="[^"]*"/g,'')+' display="block">')
const node=await document.convertPromise(displayMath,{display:true,em:16,ex:8,containerWidth:1280}),raw=adaptor.outerHTML(node),match=/<svg\b[\s\S]*<\/svg>/.exec(raw);if(!match||(raw.match(/<svg\b/g)??[]).length!==1)throw Error('MATH_SVG_MISSING')
const svg=match[0];if(svg.length>1000000||/data-mjx-error|data-mml-node="merror"/.test(svg))throw Error('MATH_RENDER_ERROR')
process.stdout.write(JSON.stringify({svg,renderer:'MathJax',version:'4.1.3',font:'MathJax-Newcm 4.1.3',semanticSourceRetained:true}))
