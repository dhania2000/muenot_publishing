import type {SemanticBlock} from './semantic-book'
export function inspectSemanticTable(table:SemanticBlock){
 const rows:SemanticBlock[]=[];const collect=(nodes:SemanticBlock[])=>{for(const n of nodes)if(n.kind==='row')rows.push(n);else if(n.kind==='section')collect(n.children)};collect(table.children)
 const issues:string[]=[],grid=new Map<string,string>();let width=0
 if(rows.length>2000)throw Error('SEMANTIC_TABLE_LIMIT')
 for(const [y,row]of rows.entries()){let x=0;for(const cell of row.children){if(cell.attributes.mergedInto)continue;while(grid.has(y+':'+x))x++;const w=Number(cell.attributes.colspan??1),h=Number(cell.attributes.rowspan??1);if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>100||h>100||x+w>100||y+h>rows.length){issues.push('Invalid/out-of-range cell span: '+cell.id);continue}for(let dy=0;dy<h;dy++)for(let dx=0;dx<w;dx++){const k=(y+dy)+':'+(x+dx);if(grid.has(k))issues.push('Overlapping merged cells: '+cell.id);grid.set(k,cell.id)}x+=w;width=Math.max(width,x)}}
 for(let y=0;y<rows.length;y++)for(let x=0;x<width;x++)if(!grid.has(y+':'+x))issues.push(`Missing cell at row ${y+1}, column ${x+1}.`)
 return {rows:rows.length,columns:width,issues:issues.slice(0,100),cells:[...grid].map(([position,nodeId])=>({position,nodeId}))}
}
