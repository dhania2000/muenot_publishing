"""Bounded local SFNT inspection/subsetting. The parent controls timeout and private I/O."""
import sys,json,base64,io,os
if len(sys.argv)!=2 or not os.path.isabs(sys.argv[1]):raise ValueError('FONTTOOLS_PATH')
sys.path.insert(0,sys.argv[1])
import fontTools
if fontTools.__version__!='4.69.1':raise ValueError('FONTTOOLS_VERSION')
from fontTools.ttLib import TTFont
from fontTools import subset
raw=sys.stdin.buffer.read(14000001)
if len(raw)>14000000:raise ValueError('FONT_INPUT_LIMIT')
v=json.loads(raw);data=base64.b64decode(v['font'],validate=True)
if len(data)>8*1024*1024 or data[:4] not in [b'\x00\x01\x00\x00',b'OTTO']:raise ValueError('FONT_SFNT_ONLY')
text=v['text']
if not isinstance(text,str) or len(text)>1000000:raise ValueError('FONT_TEXT_LIMIT')
font=TTFont(io.BytesIO(data),lazy=False,recalcTimestamp=False)
if 'OS/2' not in font or any(t in font for t in ['SVG ','sbix','CBDT','fvar']):raise ValueError('FONT_UNSUPPORTED_TABLE_OR_RIGHTS')
fs=int(font['OS/2'].fsType)
if fs&0x2 or fs&0x200:raise ValueError('FONT_EMBEDDING_RESTRICTED')
if v['subset'] and fs&0x100:raise ValueError('FONT_SUBSETTING_RESTRICTED')
cmap=font.getBestCmap() or {}
points={ord(c) for c in text if ord(c)>=32 and not (0x200b<=ord(c)<=0x200f or 0x202a<=ord(c)<=0x202e or 0x2060<=ord(c)<=0x206f or 0xfe00<=ord(c)<=0xfe0f)}
missing=sorted(points-set(cmap))
source_tables=sorted(font.keys());before_glyphs=len(font.getGlyphOrder());family=font['name'].getDebugName(1) or 'Unnamed';style=font['name'].getDebugName(2) or 'Unknown'
if v['subset']:
 options=subset.Options();options.layout_features=['*'];options.layout_scripts=['*'];options.name_IDs=['*'];options.name_languages=['*'];options.name_legacy=True;options.notdef_outline=True
 sub=subset.Subsetter(options);sub.populate(unicodes=sorted(points));sub.subset(font)
 out=io.BytesIO();font.save(out,reorderTables=False);output=out.getvalue()
 # Reopen the actual subset and ensure the requested Unicode mappings survived.
 checked=TTFont(io.BytesIO(output),lazy=False,recalcTimestamp=False)
 if (points-set(missing))-set(checked.getBestCmap() or {}):raise ValueError('FONT_SUBSET_LOST_MAPPING')
 for table in ['GSUB','GPOS','GDEF']:
  if table in font and table not in checked:raise ValueError('FONT_LAYOUT_TABLE_LOST')
else:output=data
if len(output)>8*1024*1024:raise ValueError('FONT_OUTPUT_LIMIT')
print(json.dumps({'font':base64.b64encode(output).decode(),'family':family[:200],'style':style[:100],'mediaType':'font/otf' if data[:4]==b'OTTO' else 'font/ttf','weight':int(font['OS/2'].usWeightClass),'italic':bool(font['OS/2'].fsSelection&1) or bool(font['head'].macStyle&2),'fsType':fs,'subset':v['subset'],'sourceBytes':len(data),'outputBytes':len(output),'sourceGlyphs':before_glyphs,'outputGlyphs':len(font.getGlyphOrder()),'missingCodePoints':missing[:500],'missingCount':len(missing),'coveredCodePoints':sorted(points-set(missing)),'sourceTables':source_tables,'outputTables':sorted(font.keys()),'tool':'fontTools','version':fontTools.__version__,'shapingVerified':False},ensure_ascii=True))
