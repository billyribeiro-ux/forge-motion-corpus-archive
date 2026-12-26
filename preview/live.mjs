import { threeCompat } from "./three-compat.mjs";
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
const rows = JSON.parse(fs.readFileSync("preview/catalog.json"));
const modules = path.resolve("preview/node_modules");
const three = `import * as T from 'three';const renderer=new T.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));root.append(renderer.domElement);const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,innerWidth/innerHeight,.1,100);camera.position.z=6;onresize=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)};`;
const effects =
  three +
  `import {EffectComposer,RenderPass,EffectPass} from 'postprocessing';const composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));const mesh=new T.Mesh(new T.TorusKnotGeometry(1.1,.44,240,36),new T.MeshNormalMaterial());scene.add(mesh);`;
const paint = `composer.addPass(new EffectPass(camera,fx));renderer.setAnimationLoop(t=>{mesh.rotation.set(t*.00036,t*.00043,.3);composer.render()});`;
const react = `import React from 'react';import {createRoot} from 'react-dom/client';const app=createRoot(root);`;
const canvas = `const canvas=document.createElement('canvas');canvas.width=innerWidth;canvas.height=innerHeight;root.append(canvas);`;
const demos = {
  "Tone.js": `let transport;root.innerHTML='<div><div style="width:65vw;height:8px;background:#555"><div id="time" style="background:#ffba70;height:100%;width:0"></div></div><h1>Transport</h1><button>Start</button> <input aria-label="BPM" type=range min=45 max=200 value=96> <output>96 BPM</output></div>';root.style.display='grid';root.style.placeItems='center';const btn=root.querySelector('button');btn.onclick=async()=>{btn.disabled=true;try{if(!transport){const Tone=await import('tone');await Tone.start();transport=Tone.getTransport();transport.bpm.value=+root.querySelector('input').value;tick()}if(transport.state==='started'){transport.pause();btn.textContent='Start'}else{transport.start();btn.textContent='Pause'}}finally{btn.disabled=false}};root.querySelector('input').oninput=e=>{if(transport)transport.bpm.value=+e.target.value;root.querySelector('output').textContent=e.target.value+' BPM'};function tick(){document.getElementById('time').style.width=transport.ticks/transport.PPQ%4*25+'%';requestAnimationFrame(tick)}`,
  "howler.js": `import {Howl} from './src/howler.core.js';root.innerHTML='<div><h1>Howler.js</h1><p>Choose an audio file from your device to preview playback.</p><input type=file accept="audio/*"><p><button disabled>Play</button> <input aria-label="Volume" type=range min=0 max=1 step=.01 value=.5></p><progress value=0></progress></div>';root.style.display='grid';root.style.placeItems='center';let sound,url;const btn=root.querySelector('button');root.querySelector('input').onchange=e=>{const f=e.target.files[0];if(!f)return;sound?.unload();if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);sound=new Howl({src:[url],format:[f.name.split('.').pop()],volume:.5,onload(){btn.disabled=false;btn.textContent='Play'},onend(){btn.textContent='Play'}})};btn.onclick=()=>{if(sound.playing()){sound.pause();btn.textContent='Play'}else{sound.play();btn.textContent='Pause'}};root.querySelector('[type=range]').oninput=e=>sound?.volume(+e.target.value);setInterval(()=>{if(sound?.playing())root.querySelector('progress').value=sound.seek()/sound.duration()},80)`,
  reactronica: `import {midiNotes} from './src/config/index.ts';root.innerHTML='<div><h1>Reactronica · MIDI notes</h1><p>Inspect a note to see its MIDI number.</p><div id="keys" style="display:grid;grid-template-columns:repeat(12,1fr);gap:3px"></div><h2 id="note">Select a key</h2></div>';root.style.display='grid';root.style.placeItems='center';midiNotes.forEach((n,i)=>{let b=document.createElement('button');b.textContent=n;b.style.cssText='border:0;font-size:1.7vmin;padding:1.2vmin;background:'+(n.includes('#')?'#7773ff':'#c6fcea');b.onclick=()=>document.getElementById('note').textContent=n+' · MIDI '+i;document.getElementById('keys').appendChild(b)})`,
  troika:
    three +
    `import {Text} from 'troika-three-text';const text=new Text();text.text='Troika';text.anchorX=text.anchorY='center';text.fontSize=1.2;text.color=0xd4ff66;scene.add(text);text.sync();renderer.setAnimationLoop(t=>{text.rotation.y=.7*Math.sin(t*.001);text.curveRadius=2.5+.9*Math.cos(t*.002);renderer.render(scene,camera)})`,
  "gl-react":
    react +
    `import {Node,Shaders,GLSL} from 'gl-react';import {Surface} from 'gl-react-dom';const shader=Shaders.create({glow:{frag:GLSL\`precision highp float; varying vec2 uv;uniform float time;void main(){vec2 p=uv-.5;float ring=sin(32.*length(p)-time*2.+sin(p.x*11.+time));gl_FragColor=vec4(.45+.43*ring,.42+.3*cos(time+ring*2.),.8-.18*ring,1.);}\`}});function draw(t){app.render(<Surface width={innerWidth} height={innerHeight}><Node shader={shader.glow} uniforms={{time:t*.001}}/></Surface>);requestAnimationFrame(draw)}draw(0)`,
  "THREE-CustomShaderMaterial":
    three +
    `import CSM from 'three-custom-shader-material/vanilla';const uniforms={clock:{value:0}};const material=new CSM({baseMaterial:T.MeshNormalMaterial,uniforms,vertexShader:'uniform float clock; void main(){csm_Position=position+normal*.19*sin(position.y*10.+clock)*cos(position.x*6.+clock);}',flatShading:true});const mesh=new T.Mesh(new T.IcosahedronGeometry(1.44,38),material);scene.add(mesh);renderer.setAnimationLoop(t=>{material.uniforms.clock.value=t*.001;mesh.rotation.y=t*.0005;renderer.render(scene,camera)})`,

  aniso:
    effects +
    `import {ASCIIEffectImpl} from './components/ascii-effect/index.js';let glyphs=document.createElement('canvas');glyphs.width=glyphs.height=512;const ctx=glyphs.getContext('2d');ctx.fillStyle='white';ctx.font='bold 30px monospace';ctx.textAlign='center';const set=' .:+ox#%@';[...set].forEach((v,i)=>ctx.fillText(v,i*32+16,27));const tex=new T.CanvasTexture(glyphs);tex.wrapS=tex.wrapT=T.RepeatWrapping;const fx=new ASCIIEffectImpl({charactersTexture:tex,charactersLimit:set.length,granularity:9});fx.uniforms.get('uBackground').value.set(0x090b0c);fx.uniforms.get('uOverwriteColor').value=false;onpointermove=e=>fx.uniforms.get('uGranularity').value=4+18*e.clientX/innerWidth;` +
    paint,
  spargo:
    effects +
    `import {DitheringEffect} from './lib/webgl/components/postprocessing/effects/dithering/effect.ts';const fx=new DitheringEffect({gammaCorrection:1,granularity:3,color:new T.Color('#ff314d')});fx.random=true;onpointermove=e=>fx.granularity=1+9*e.clientX/innerWidth;` +
    paint,
  satus:
    react +
    `import {Canvas} from '@react-three/fiber';import {WebGLCube} from './app/(site)/(examples)/webgl/_components/cube/webgl.tsx';const size=Math.min(innerHeight,innerWidth)*.58;app.render(<Canvas orthographic camera={{position:[0,0,1200],far:3000,zoom:1}}><WebGLCube rect={{width:size,height:size,left:(innerWidth-size)/2,top:(innerHeight-size)/2}}/></Canvas>)`,
  drei:
    react +
    `import {Canvas} from '@react-three/fiber';import {Float,MeshDistortMaterial,OrbitControls} from '@react-three/drei';app.render(<Canvas><ambientLight intensity={1.5}/><directionalLight position={[3,4,5]} intensity={3}/><Float speed={3}><mesh><icosahedronGeometry args={[1.3,24]}/><MeshDistortMaterial color="#865bff" distort={.51} speed={3}/></mesh></Float><OrbitControls autoRotate/></Canvas>)`,
  mojs: `import mojs from '@mojs/core';const burst=new mojs.Burst({count:24,radius:{20:Math.min(innerWidth,innerHeight)*.36},children:{shape:['circle','rect','polygon'],fill:['#f98','#fe5','#5fd'],radius:{27:1},duration:1400,easing:'cubic.out'}});burst.play();setInterval(()=>burst.replay(),1700);onpointerdown=e=>burst.tune({left:e.clientX,top:e.clientY}).replay()`,
  theatre: `import {getProject,types} from '@theatre/core';const obj=getProject('Preview',{state:{sheetsById:{},definitionVersion:'0.4.0',revisionHistory:[]}}).sheet('Stage').object('Box',{angle:types.number(0,{range:[0,360]})});root.innerHTML='<div style="width:25vmin;height:25vmin;border:4vmin double #c3ff42"></div><input aria-label="Angle" type=range min=0 max=360 value=0 style="width:55vw">';root.style.cssText='display:flex;flex-direction:column;justify-content:center;align-items:center;gap:80px';const slider=root.lastElementChild;obj.onValuesChange(v=>root.firstElementChild.style.transform='rotate('+v.angle+'deg)');slider.oninput=()=>obj.initialValue={angle:+slider.value};let live=true;slider.onpointerdown=()=>live=false;function frame(t){if(live){slider.value=(t*.04)%360;slider.oninput();requestAnimationFrame(frame)}}requestAnimationFrame(frame)`,
  taxi: `import {Core} from './dist/taxi.js';new Core({enableViewTransitions:true})`,
  swup: `import Swup from 'swup';new Swup()`,
  "locomotive-scroll": `import LocomotiveScroll from './packages/lib/index.ts';root.style.height='auto';root.innerHTML=['Locomotive','Smooth scroll','Parallax','In view'].map((label,i)=>'<section style="background:hsl('+(i*70+225)+' 70% 46%);display:grid;place-items:center;height:110vh"><h1 data-scroll data-scroll-speed=".25" style="font:700 12vw system-ui">'+label+'</h1></section>').join('');new LocomotiveScroll({lenisOptions:{smoothWheel:true}})`,
  "Babylon.js":
    canvas +
    `import {Engine,Scene,ArcRotateCamera,Vector3,HemisphericLight,MeshBuilder,StandardMaterial,Color3} from '@babylonjs/core';const engine=new Engine(canvas,true),scene=new Scene(engine),camera=new ArcRotateCamera('orbit',0,1.2,8,Vector3.Zero(),scene);camera.attachControl(canvas,true);new HemisphericLight('sun',new Vector3(1,1,0),scene);const knot=MeshBuilder.CreateTorusKnot('knot',{radius:1.25,tube:.36,radialSegments:160,tubularSegments:32},scene);knot.material=new StandardMaterial('blue',scene);knot.material.diffuseColor=new Color3(.16,.72,1);engine.runRenderLoop(()=>{knot.rotation.y+=engine.getDeltaTime()*.0006;scene.render()});onresize=()=>engine.resize()`,
  engine:
    canvas +
    `import * as pc from 'playcanvas';const app=new pc.Application(canvas);app.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);app.setCanvasResolution(pc.RESOLUTION_AUTO);app.start();const cam=new pc.Entity();cam.addComponent('camera',{clearColor:new pc.Color(.06,.04,.14)});cam.setPosition(0,0,7);app.root.addChild(cam);const light=new pc.Entity();light.addComponent('light',{type:'directional',intensity:2,color:new pc.Color(1,.52,.2)});light.setEulerAngles(45,35,0);app.root.addChild(light);app.scene.ambientLight=new pc.Color(.2,.25,.6);for(let i=0;i<36;i++){const box=new pc.Entity();box.addComponent('render',{type:'box'});box.setLocalScale(.14,.75,.14);app.root.addChild(box);let t=i*Math.PI/18;app.on('update',dt=>{t+=dt*.31;box.setPosition(Math.sin(t)*2,Math.cos(t)*2,0);box.rotate(30*dt,110*dt,10*dt)})}onresize=()=>app.resizeCanvas()`,
  "shader-park-core":
    canvas +
    `import {sculptToMinimalRenderer} from 'shader-park-core';sculptToMinimalRenderer(canvas, 'rotateY(time*.3); rotateX(time*.4);color(.35,.6,1.);torus(.53,.16);rotateX(1.57);color(1,.4,.2);torus(.53,.12);')`,
  shaders: `import {ShaderMount,meshGradientFragmentShader} from '@paper-design/shaders';new ShaderMount(root,meshGradientFragmentShader,{u_colors:[[.9,.1,.5,1],[.22,.2,1,1],[.96,.75,.4,1],[.1,.1,.32,1]],u_colorsCount:4,u_distortion:.85,u_swirl:.55,u_grainMixer:.04,u_grainOverlay:.02,u_fit:2,u_scale:1,u_rotation:0,u_originX:.5,u_originY:.5,u_offsetX:0,u_offsetY:0,u_worldWidth:0,u_worldHeight:0},undefined,1)`,
  "sigma.js": `import Graph from 'graphology';import Sigma from 'sigma';let graph=new Graph();for(let i=0;i<100;i++){graph.addNode(i,{x:Math.cos(i*2.4)*Math.sqrt(i),y:Math.sin(i*2.4)*Math.sqrt(i),size:6,label:'Node '+i,color:i%2?'#da628d':'#73a9ff'});if(i)graph.addEdge(i,Math.floor((i-1)/2),{color:'#586074'})}const view=new Sigma(graph,root,{renderLabels:false});view.on('clickNode',({node})=>graph.setNodeAttribute(node,'size',18))`,
  "deck.gl": `import {Deck,OrbitView} from '@deck.gl/core';import {ColumnLayer} from '@deck.gl/layers';const data=Array.from({length:625},(_,i)=>[i%25-12,Math.floor(i/25)-12]);const view=new Deck({parent:root,views:new OrbitView(),controller:true,initialViewState:{target:[0,0,2],rotationX:55,rotationOrbit:35,zoom:4}});function tick(t){view.setProps({layers:[new ColumnLayer({id:'grid',data,radius:.43,diskResolution:8,getPosition:d=>d,getFillColor:d=>[80+d[0]*6,155+d[1]*6,235],getElevation:d=>3+2*Math.sin(Math.hypot(...d)*.6-t*.002),updateTriggers:{getElevation:t}})]});requestAnimationFrame(tick)}tick(0)`,
  "two.js": `import Two from './build/two.module.js';const two=new Two({fullscreen:true,autostart:true}).appendTo(root);const items=Array.from({length:48},(_,i)=>{const r=two.makeRectangle(two.width/2,two.height/2,20+i*7,20+i*7);r.noFill();r.stroke='hsl('+(170+i*2)+' 80% 65%)';return r});two.bind('update',f=>items.forEach((r,i)=>r.rotation=i*.05+Math.sin(f*.018+i*.07)))`,
  filters: `import {Application,Graphics} from 'pixi.js';import {GlowFilter} from 'pixi-filters';const app=new Application();await app.init({resizeTo:window,background:0x0d0f19});root.append(app.canvas);const g=new Graphics().star(0,0,7,145,72).stroke({width:8,color:0x83ffef});g.filters=[new GlowFilter({distance:36,outerStrength:4,color:0x38aeff})];app.stage.addChild(g);app.ticker.add(t=>{g.position.set(app.screen.width/2,app.screen.height/2);g.rotation+=.012*t.deltaTime})`,
  tsparticles: `import {tsParticles} from '@tsparticles/engine';import {loadSlim} from '@tsparticles/slim';await loadSlim(tsParticles);await tsParticles.load({id:'root',options:{particles:{number:{value:100},color:{value:'#7de5ff'},links:{enable:true,distance:140,color:'#ac8dff'},move:{enable:true,speed:2}},interactivity:{events:{onHover:{enable:true,mode:'repulse'}}}}})`,
  elastica:
    canvas +
    `import Elastica from './dist/elastica.mjs';const ctx=canvas.getContext('2d'),sim=new Elastica({borders:'rigid',collisions:true}),els=Array.from({length:30},(_,i)=>({rect:{width:52,height:52,left:30+65*(i%7),top:24+60*Math.floor(i/7)}}));sim.initialCondition(els,canvas);sim.velocities.forEach((v,i)=>{v[0]=3*Math.sin(i);v[1]=3*Math.cos(i)});function frame(){sim.update(els,()=>{});ctx.clearRect(0,0,canvas.width,canvas.height);sim.positions.forEach(([x,y],i)=>{ctx.fillStyle='hsl('+(340+i*2)+' 90% 58%)';ctx.fillRect(x,y,52,52)});requestAnimationFrame(frame)}frame()`,
  "rapier.js":
    canvas +
    `import R from '@dimforge/rapier2d-compat';await R.init();const w=new R.World({x:0,y:-9.81}),ctx=canvas.getContext('2d');w.createCollider(R.ColliderDesc.cuboid(60,.2));const bodies=[];function frame(){if(bodies.length<180){const b=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(4*Math.sin(bodies.length),16+bodies.length%9));w.createCollider(R.ColliderDesc.ball(.43).setRestitution(.6),b);bodies.push(b)}w.step();ctx.clearRect(0,0,canvas.width,canvas.height);bodies.forEach((b,i)=>{const {x,y}=b.translation();ctx.beginPath();ctx.arc(canvas.width/2+x*24,canvas.height-y*24,10,0,7);ctx.fillStyle='hsl('+(i*2)+' 75% 66%)';ctx.fill()});requestAnimationFrame(frame)}frame()`,
};
for (const [n, code] of Object.entries(demos)) {
  if (process.argv[2] && !new RegExp(process.argv[2]).test(n)) continue;
  const r = rows.find((x) => x.name === n),
    root = path.resolve(r.path),
    out = path.resolve("preview/out", n);
  const html = (alt = false) =>
    `<!doctype html><html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${n}</title><style>body{margin:0;background:#11131e;color:white;font-family:system-ui}#root{height:100vh;width:100%;position:relative}canvas{display:block}a{display:grid;place-items:center;height:100vh;color:white;font-size:10vw;text-decoration:none;background:${alt ? "#d54837" : "#392dbf"}}.transition-fade{transition:opacity .5s}html.is-animating .transition-fade{opacity:0}</style></head><body><div id="root" data-taxi>${["swup", "taxi"].includes(n) ? '<main id="swup" data-taxi-view class="transition-fade"><a href="' + (alt ? "preview.html" : "next.html") + '">' + (alt ? "← Back" : n + " →") + "</a></main>" : ""}</div><script type=module src="live.js"></script></body></html>`;
  try {
    const alias = {
      "@": root + "/lib",
      "@unseenco/e": path.resolve("preview/gallery/node_modules/@unseenco/e"),
    };
    if (n === "shader-park-core")
      alias[n] = modules + "/shader-park-core/dist/shader-park-core.esm.js";
    if (n === "filters") alias["pixi-filters"] = modules + "/pixi-filters/lib/index.mjs";
    if (n === "deck.gl")
      for (const pkg of ["core", "layers"])
        alias["@deck.gl/" + pkg] = modules + "/@deck.gl/" + pkg + "/dist/index.js";
    if (n === "gl-react")
      for (const pkg of ["gl-react", "gl-react-dom"])
        alias[pkg] = modules + "/" + pkg + "/lib/index.js";
    if (n === "Tone.js") alias.tone = modules + "/tone/build/esm/index.js";
    if (n === "swup") alias.swup = modules + "/swup/dist/Swup.modern.js";
    if (n === "engine") alias.playcanvas = modules + "/playcanvas";
    if (n === "sigma.js") alias.sigma = modules + "/sigma";
    await build({
      stdin: {
        contents: 'const root=document.getElementById("root");' + code,
        loader: "tsx",
        resolveDir: root,
      },
      target: "esnext",
      absWorkingDir: path.resolve("preview"),
      alias,
      format: "esm",
      bundle: true,
      jsx: "automatic",
      minify: true,
      logLevel: "silent",
      outfile: out + "/live.js",
      nodePaths: [modules],
      define: { global: "globalThis", "process.env.NODE_ENV": '"production"' },
      loader: { ".glsl": "text", ".js": "jsx" },
      plugins: [
        ...(["satus", "drei"].includes(n) ? [threeCompat] : []),
        {
          name: "note-labels",
          setup(b) {
            if (n !== "reactronica") return;
            // The inspector uses only the original label table. Importing the
            // instrument components also initializes Tone before interaction.
            b.onLoad({ filter: /src\/config\/index\.ts$/ }, ({ path }) => {
              const table = fs
                .readFileSync(path, "utf8")
                .match(/export const midiNotes:[^=]*= \[[\s\S]*?\];/);
              if (!table) throw Error("Missing Reactronica note labels");
              return { contents: table[0], loader: "ts" };
            });
          },
        },
        {
          name: "effects",
          setup(b) {
            b.onLoad({ filter: /ascii-effect\/index.js$/ }, (a) => ({
              contents:
                fs.readFileSync(a.path, "utf8").split("// Effect component")[0] +
                "\nexport {ASCIIEffectImpl}",
            }));
          },
        },
      ],
    });
    fs.writeFileSync(out + "/preview.html", html());
    if (["taxi", "swup"].includes(n)) fs.writeFileSync(out + "/next.html", html(true));
  } catch (e) {
    console.log(n, e.errors?.slice(0, 3).map((x) => x.text) || e.message);
  }
}
