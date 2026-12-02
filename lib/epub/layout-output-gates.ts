/** Existing artifact-bound QA records remain authoritative for every layout. */
export function requiredOutputQa(rendition:unknown){let value:any;try{value=typeof rendition==='string'?JSON.parse(rendition):rendition}catch{throw Error('OUTPUT_RENDITION_INVALID')}return ['epubcheck','ace',...(['fixed','mixed','roll'].includes(value?.layout)?['layout_visual','layout_reader']:[])]}
