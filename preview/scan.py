import json,re,subprocess
from pathlib import Path
def inventory():
 for i in sorted(json.load(open('manifests/DISCOVERY_MANIFEST.json'))['repositories'],key=lambda x:x['target_dir']):
  d=Path(i['target_dir'])
  if not d.exists():d=next(Path('quarantine').glob('*/'+d.parent.name+'__'+d.name))
  yield i,d
sites=dict(x.split() for x in open('preview/sites'))
status=json.load(open('preview/http.json'))
primary=dict(x.split(' ',1) for x in """wind-layer examples/leaflet.html
webgl-outlines threejs/index.html
lamina examples/complex-materials/index.html
folio-2019 src/index.html
codrops-sketches 001-repetition-hover-effect-round/index.html
hamo docs/index.html
uikit examples/card/index.html
KineticTypePageTransition dist/index.html
anime examples/additive-creature/index.html
sda-utilities demo/track-progress.html
view-transitions-demos src/cards/spa/index.html
lenis playground/core/static.html
scroll-timeline demo/parallax/index.html
twgl.js examples/twgl-cube.html
curtainsjs examples/basic-plane/index.html
three.js examples/webgl_points_waves.html
FluidSimulation dist/index.html
camera-controls examples/basic.html
echarts test/bar.html
echarts-gl test/surface.html
uPlot demos/sine-stream.html
maplibre-gl-js test/examples/add-a-geojson-line.html
3d-force-graph example/basic/index.html
force-graph example/basic/index.html
globe.gl example/basic/index.html
paper.js examples/Animated/AnimatedStar.html
rough visual-tests/canvas/arc.html
matter-js demo/index.html
cannon-es examples/bounce.html
verlet-js examples/cloth.html
lottie-web demo/adrock/index.html
CircularTextEffect dist/index.html
GooeyTextHoverEffect dist/index.html
OnScrollTypographyAnimations dist/index.html
DistortedLinkEffects src/index.html
DistortedMenuLinkEffects src/index.html
rive-by-example web/00_quick_start/index.html
opentype.js docs/examples/creating-fonts.html
flubber demos/basic-svg.html
audio-visualizer-wallpaper src/Music TV/index.html
WebGL-Scroll-Sync src/index.html""".splitlines())
rows=[]
for i,d in inventory():
 name=i['full_name'].split('/')[1]
 files=subprocess.check_output(['git','-C',d,'ls-files','-z']).decode().split('\0')[:-1]
 files=[x for x in files if (d/x).is_file()]
 pages=sorted([x for x in files if x.lower().endswith(('.html','.htm')) and not any(p.startswith('.') for p in Path(x).parts)],key=lambda x:re.sub(r'\d+',lambda m:m[0].zfill(6),x))
 main=primary.get(name,'index.html')
 if main not in pages:main=None
 if name in ('webgpu-samples','planck.js','orb','threejs-nanites','dotlottie-web','pts','soundcloud-visualizer'):main=None
 if name=='cytoscape.js':main=next(x for x in pages if 'documentation/demos/' in x and 'elements' in x)
 rows.append(dict(name=name,owner=i['full_name'].split('/')[0],bucket=i['bucket'],path=str(d),note=i['notes'],group=d.parts[1] if d.parts[0]=='quarantine' else 'curated',files=len(files),pages=pages,main=main,site='https://'+sites[name] if name in sites else '',http=status.get(name),commit=subprocess.check_output(['git','-C',d,'rev-parse','HEAD']).decode().strip(),mode=i['clone_mode']))
json.dump(rows,open('preview/catalog.json','w'),indent=2)
print(len(rows),sum(len(r['pages']) for r in rows),sum(r['files'] for r in rows))
print([r['name'] for r in rows if not r['main'] and r['http']!='200'])
