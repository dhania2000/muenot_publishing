"""Create test-only static OFL font instances, preserving the vendored source."""
import sys, pathlib, hashlib, json
modules, source, output = map(pathlib.Path, sys.argv[1:4])
if not modules.is_absolute() or not source.is_file(): raise ValueError('FONT_TEST_SOURCE')
sys.path.insert(0,str(modules))
import fontTools
if fontTools.__version__!='4.69.1': raise ValueError('FONTTOOLS_VERSION')
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
output.mkdir(parents=True,exist_ok=True)
proof=[]
for weight in [400,700]:
    original=TTFont(source,recalcTimestamp=False)
    axes={axis.axisTag:axis.defaultValue for axis in original['fvar'].axes}
    axes['wght']=weight
    static=instantiateVariableFont(original,axes,inplace=False)
    if 'fvar' in static or static['OS/2'].fsType!=0: raise ValueError('FONT_INSTANCE_INVALID')
    target=output/('NotoSansDevanagari-'+str(weight)+'.ttf')
    static.save(target)
    proof.append({'weight':weight,'sourceSha256':hashlib.sha256(source.read_bytes()).hexdigest(),'staticSha256':hashlib.sha256(target.read_bytes()).hexdigest(),'bytes':target.stat().st_size,'tool':'fontTools.varLib.instancer','version':fontTools.__version__,'licence':'SIL OFL 1.1; see vendored test/fixtures/fonts/OFL.txt','nativeShapingProof':False})
(output/'instances.json').write_text(json.dumps(proof,indent=2),encoding='utf-8')
print(json.dumps(proof))
