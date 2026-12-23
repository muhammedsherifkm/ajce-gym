import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { stations } from './data.js';
import './style.css';

const root = document.getElementById('scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#aabcc4');
scene.fog = new THREE.Fog('#aabcc4', 42, 82);
const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 130);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.65;
root.appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = .07;
controls.maxPolarAngle = Math.PI * .49;
controls.minDistance = 4;
controls.maxDistance = 68;
controls.target.set(0, 1, 0);
camera.position.set(21, 19, -26);

const mat = (color, metalness = 0, roughness = .75) => new THREE.MeshStandardMaterial({ color, metalness, roughness, side: THREE.DoubleSide });
const M = {
  floor: mat('#252c30'), mat: mat('#1c2428'), grout: mat('#3a4549'),
  wall: mat('#e9e5d9'), navy: mat('#1d2c38'), black: mat('#14191c', .35),
  metal: mat('#69747a', .85, .34), chrome: mat('#bac6c7', .88, .22),
  red: mat('#d34227', .33), white: mat('#d8d8cd', .2), orange: mat('#e3692c'),
  pad: mat('#13191b'), glass: new THREE.MeshStandardMaterial({ color: '#a7d1e2', transparent: true, opacity: .32, metalness: .15, roughness: .08, side: THREE.DoubleSide }),
  mirror: new THREE.MeshStandardMaterial({ color: '#abc1c9', metalness: .85, roughness: .07, side: THREE.DoubleSide }),
  blue: mat('#4774a0')
};
function box(w,h,d,material,x,y,z,parent=scene){ const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o; }
function cyl(r,h,material,x,y,z,parent=scene,axis='y',segments=12){ const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,segments),material); if(axis==='x')o.rotation.z=Math.PI/2; if(axis==='z')o.rotation.x=Math.PI/2; o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o; }
function beam(a,b,r,material,parent=scene){const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,p.distanceTo(q),8),material);o.position.copy(p).add(q).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),q.sub(p).normalize());o.castShadow=true;parent.add(o);return o;}
function plate(parent,x,y,z,r=.34,material=M.black){cyl(r,.10,material,x,y,z,parent,'x',16);cyl(r*.21,.14,M.chrome,x,y,z,parent,'x',12);}
function framedWindow(parent,x,y,z,width=2.3,along='x'){
  const group=new THREE.Group(); group.position.set(x,y,z); if(along==='z')group.rotation.y=Math.PI/2;parent.add(group);
  box(width,2.55,.06,M.glass,0,0,0,group);
  for(const edge of [-width/2,width/2])box(.09,2.75,.12,M.white,edge,0,0,group);
  for(const edge of [-1.35,1.35])box(width+.1,.09,.12,M.white,0,edge,0,group);
  for(let i=-1;i<=1;i++)box(.035,2.55,.14,M.black,i*width/4,0,.07,group);
  for(let i=-2;i<=2;i++)box(width,.027,.14,M.black,0,i*.48,.08,group);
}
// Room: high truss roof, a blue rear wall, windows, mirrors and a clear central aisle.
box(30,.18,26,M.floor,0,-.12,0);
for(let x=-14;x<15;x+=2){for(let z=-12;z<13;z+=2){box(1.97,.024,1.97,M.mat,x,0,z);}}
box(30,5,.16,M.wall,0,2.5,13);
box(30,2.5,.19,M.navy,0,1.25,12.88);
for(const sx of [-15,15]){box(.16,5,26,M.wall,sx,2.5,0);box(.17,1,26,M.navy,sx*.992,.5,0);for(const z of [-9,-4,1,6,11])framedWindow(scene,sx*.99,3.3,z,2.3,'z');}
for(const x of [-10,-5,0,5,10])framedWindow(scene,x,3.55,12.86,2.55);
for(const x of [-9,-3,3,9]){box(.3,6,.3,M.white,x,3,0);box(.65,.12,.65,M.chrome,x,6,0);}
const roof=new THREE.Group();scene.add(roof);
for(const z of [-10,-3,4,11]){for(const side of [-1,1]){beam([0,8,z],[side*15,5.2,z],.095,M.black,roof);beam([0,8,z],[side*8,5.2,z],.052,M.black,roof);}beam([-15,5.2,z],[15,5.2,z],.075,M.black,roof);}
for(const x of [-12,-6,0,6,12])beam([x,5.55,-13],[x,5.55,13],.045,M.black,roof);
for(const x of [-13.1,13.1]){for(const z of [-11,-6,-1,4,9]){const light=new THREE.PointLight('#fff5df',11,9,2);light.position.set(x,5.7,z);scene.add(light);}}
const sun=new THREE.DirectionalLight('#fff4df',2.1);sun.position.set(-12,21,-7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-22;sun.shadow.camera.right=22;sun.shadow.camera.top=22;sun.shadow.camera.bottom=-22;sun.shadow.normalBias=.02;scene.add(sun);
scene.add(new THREE.AmbientLight('#d9e8f2',1.35));
// Mirror wall: inset panels and a bright aluminum frame.
for(let i=0;i<6;i++){const x=-10+i*4;box(3.7,2.5,.045,M.mirror,x,2.13,12.73);box(3.75,.045,.08,M.chrome,x,3.4,12.68);box(3.75,.045,.08,M.chrome,x,.86,12.68);}
// Raised platform in the free-weight corner, with benches and dumbbell rows.
box(9.7,.16,8,M.black,9.8,.08,8.55);
function bench(x,z,rotation=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rotation;scene.add(g);box(.72,.13,1.75,M.pad,0,.55,0,g);for(const dz of [-.58,.58]){box(.12,.55,.12,M.metal,-.3,.26,dz,g);box(.12,.55,.12,M.metal,.3,.26,dz,g);}return g;}
function rack(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);for(const y of [.55,1.05]){box(4,.1,.48,M.black,0,y,0,g);for(let i=0;i<13;i++){const dx=-1.78+i*.29;for(const dz of [-.12,.12])cyl(.14,.11,M.black,dx,y+.15,dz,g,'z',10);}}for(const dx of [-1.9,1.9])box(.12,1.15,.65,M.metal,dx,.56,0,g);return g;}
rack(12.3,6.7).rotation.y=Math.PI/2;
rack(12.3,10.6).rotation.y=Math.PI/2;
bench(7.4,9.0,Math.PI/2);bench(7.4,11.5,Math.PI/2);
// A small logo-like mural uses geometry only; no external image or brand asset.
const mural=new THREE.Group();mural.position.set(-10.6,2.2,12.72);scene.add(mural);cyl(1.2,.025,M.blue,0,0,0,mural,'z',40);cyl(.94,.027,M.navy,0,0,-.02,mural,'z',40);

const machineMeshes=[];
const machineGroups=new Map();
function frame(g,material=M.red,w=1.45,depth=1.55,h=1.95){for(const x of [-w/2,w/2]){box(.11,h,.11,material,x,h/2,-depth/2,g);box(.11,h,.11,material,x,h/2,depth/2,g);}box(w+.12,.11,depth+.12,material,0,.11,0,g);box(w+.12,.1,.1,material,0,h,-depth/2,g);}
function weightStack(g,side=.58){box(.38,1.18,.37,M.black,side,.74,.67,g);for(let y=.25;y<1.28;y+=.12)box(.4,.018,.38,M.metal,side,y,.67,g);}
function seated(g,material=M.red){frame(g,material,1.35,1.45,1.5);box(.7,.12,.67,M.pad,0,.72,.12,g);box(.7,.8,.12,M.pad,0,1.13,.47,g);box(.09,.72,.09,M.chrome,0,.36,.12,g);}
function press(g,material,name){
  if(/bench press/.test(name)){
    frame(g,material,1.8,2.05,1.55);
    const inclined=/incline/.test(name),declined=/decline/.test(name);
    const back=box(.7,.13,1.15,M.pad,0,inclined?.86:declined?.55:.68,.1,g);
    back.rotation.x=inclined?-.37:declined?.2:0;
    box(.68,.13,.55,M.pad,0,.68,.74,g);
    beam([-1.08,1.45,-.72],[1.08,1.45,-.72],.05,M.chrome,g);
    plate(g,-1.03,1.45,-.72,.25);plate(g,1.03,1.45,-.72,.25);
    return;
  }
  seated(g,material);weightStack(g);
  const high=/shoulder|incline|upper-body/.test(name),y=high?1.65:1.13;
  for(const x of [-.48,.48]){beam([x,y,-.28],[x*1.45,y+.05,-.65],.055,M.metal,g);cyl(.06,.26,M.black,x*1.45,y+.05,-.68,g,'x');if(/plate-loaded/.test(name))plate(g,x*1.7,y,-.25,.27);}
}
function pulldown(g,material){frame(g,material,1.45,1.3,2.6);box(.75,.12,.68,M.pad,0,.62,.25,g);box(.75,.12,.2,M.pad,0,1.04,-.22,g);weightStack(g,.59);beam([-.69,2.2,-.35],[.69,2.2,-.35],.045,M.chrome,g);beam([0,2.18,-.35],[0,1.67,-.35],.016,M.chrome,g);}
function row(g,material){frame(g,material,1.5,1.8,1.2);box(.68,.12,.6,M.pad,0,.63,.55,g);box(.75,.55,.1,M.pad,0,.9,-.1,g);for(const x of [-.36,.36])beam([x,.95,-.25],[x,.95,-.65],.045,M.chrome,g);plate(g,.8,.72,-.75,.25);}
function leg(g,material,name){if(/press|hack squat/.test(name)){frame(g,material,1.6,2,2.1);const sled=box(1.3,.12,1.3,M.pad,0,1.0,.3,g);sled.rotation.x=-.65;const foot=box(1.4,.1,.65,M.black,0,1.55,-.55,g);foot.rotation.x=.7;for(const x of [-.75,.75])plate(g,x,1.3,-.05,.32);return;}
  seated(g,material);const curl=/curl/.test(name);box(.86,.17,.22,M.pad,0,curl?.52:.98,-.57,g);beam([-.46,curl?.52:.98,-.59],[.46,curl?.52:.98,-.59],.055,M.chrome,g);plate(g,.83,.6,-.5,.25);
  if(/calf|shoulder-pad|standing/.test(name)){for(const x of [-.42,.42])box(.34,.16,.45,M.pad,x,1.45,-.3,g);}
}
function cable(g,material){frame(g,material,2.35,.95,2.4);for(const x of [-1.08,1.08]){weightStack(g,x);beam([x,2.35,-.35],[x,1.45,-.35],.013,M.chrome,g);cyl(.05,.35,M.black,x,1.45,-.35,g,'x');}beam([-1.1,2.28,0],[1.1,2.28,0],.047,M.chrome,g);}
function smith(g,material){frame(g,material,1.9,1.3,2.45);for(const x of [-.7,.7])beam([x,.18,0],[x,2.3,0],.025,M.chrome,g);beam([-.95,1.45,0],[.95,1.45,0],.05,M.chrome,g);plate(g,.94,1.45,0,.25);plate(g,-.94,1.45,0,.25);}
function tower(g,material){frame(g,material,1.65,1.3,2.6);beam([-.95,2.58,-.33],[.95,2.58,-.33],.05,M.chrome,g);for(const x of [-.68,.68]){beam([x,1.35,-.2],[x,1.35,.43],.045,M.chrome,g);box(.3,.07,.48,M.pad,x,1.2,.21,g);}box(.7,.09,.65,M.pad,0,.7,.2,g);}
function cardio(g,material,name){frame(g,material,1.1,1.8,1);if(/treadmill/.test(name)){box(.82,.17,1.52,M.black,0,.22,0,g);box(.8,.4,.12,M.black,0,1.22,-.85,g);beam([-.48,1.12,-.6],[.48,1.12,-.6],.04,M.chrome,g);}else{cyl(.42,.12,M.black,0,.48,0,g,'x');beam([-.55,.6,.4],[.55,.6,-.4],.035,M.chrome,g);box(.55,.1,.4,M.pad,0,.85,.5,g);}}
function core(g,material,name){if(/hyperextension/.test(name)){frame(g,material,1.1,1.4,.7);box(.78,.16,.64,M.pad,0,.9,-.36,g);box(.9,.2,.25,M.pad,0,.45,.45,g);}else{seated(g,material);box(.95,.17,.24,M.pad,0,1.1,-.32,g);plate(g,.78,.7,-.4,.22);}}
function stationModel(s){const g=new THREE.Group();g.position.set(s.x,0,s.z);g.rotation.y=s.rotation;g.userData.station=s;scene.add(g);const material=/white/i.test(s.name)?M.white:/gray/i.test(s.name)?M.metal:M.red;
  if(s.category==='Chest & shoulders')press(g,material,s.name.toLowerCase());
  else if(s.category==='Back')/lat pulldown/.test(s.name.toLowerCase())?pulldown(g,material):row(g,material);
  else if(s.category==='Legs')leg(g,material,s.name.toLowerCase());
  else if(s.category==='Cables')cable(g,material);
  else if(s.category==='Smith machines')smith(g,material);
  else if(s.category==='Pull-up & dip')tower(g,material);
  else if(s.category==='Cardio & rowers')cardio(g,material,s.name.toLowerCase());
  else if(s.category==='Core')core(g,material,s.name.toLowerCase());
  else seated(g,material);
  g.traverse(o=>{if(o.isMesh){o.userData.station=s;machineMeshes.push(o);}});machineGroups.set(s.id,g);
}
stations.forEach(stationModel);

const total=document.getElementById('total-count');total.textContent=stations.length;
let selected=null,filter='All',query='';
const categories=['All',...new Set(stations.map(s=>s.category))];
const filters=document.getElementById('filters');
const list=document.getElementById('machine-list');
const detail=document.getElementById('detail');
function renderFilters(){filters.replaceChildren();for(const c of categories){const b=document.createElement('button');b.type='button';b.textContent=c;b.classList.toggle('active',c===filter);b.onclick=()=>{filter=c;renderFilters();renderList();};filters.append(b);}}
function renderList(){list.replaceChildren();const shown=stations.filter(s=>(filter==='All'||s.category===filter)&&s.name.toLowerCase().includes(query));if(!shown.length){const p=document.createElement('p');p.textContent='No matching stations.';p.style.cssText='color:#9aa8af;padding:15px;font-size:12px';list.append(p);}for(const s of shown){const b=document.createElement('button');b.className='machine-item'+(selected?.id===s.id?' active':'');b.type='button';const num=document.createElement('span');num.className='number';num.textContent=String(stations.indexOf(s)+1).padStart(2,'0');const copy=document.createElement('span');copy.className='item-copy';const strong=document.createElement('strong');strong.textContent=s.name;const small=document.createElement('small');small.textContent=s.category+' · '+s.zone;copy.append(strong,small);b.append(num,copy);b.onclick=()=>select(s,true);list.append(b);}}
function select(s,focus=false){selected=s;renderList();detail.classList.remove('hidden');document.getElementById('detail-zone').textContent=s.category+' · '+s.zone;document.getElementById('detail-name').textContent=s.name;document.getElementById('detail-evidence').textContent=s.confidence+'. '+s.source+'.';if(focus)moveTo(s.x+3,4,s.z-4,s.x,1,s.z);history.replaceState(null,'','#'+s.id);}
document.getElementById('search').addEventListener('input',e=>{query=e.target.value.toLowerCase().trim();renderList();});
document.getElementById('close-detail').onclick=()=>{detail.classList.add('hidden');selected=null;renderList();history.replaceState(null,'',location.pathname);};
document.getElementById('focus-detail').onclick=()=>{if(selected)moveTo(selected.x+3,4,selected.z-4,selected.x,1,selected.z);};
const views={overview:[21,19,-26,0,1,0],entrance:[0,4,-20,0,2,4],freeweights:[12,8,2,9,1,8],machines:[-17,11,-5,-7,1,1],plan:[0,38,0,0,0,0]};
let travel=null;
function moveTo(x,y,z,tx,ty,tz){travel={fromP:camera.position.clone(),toP:new THREE.Vector3(x,y,z),fromT:controls.target.clone(),toT:new THREE.Vector3(tx,ty,tz),start:performance.now()};}
function setView(key){const v=views[key];roof.visible=key!=='plan';moveTo(...v);document.querySelectorAll('.view-controls button').forEach(b=>b.classList.toggle('active',b.id==='view-'+key));}
for(const key of Object.keys(views))document.getElementById('view-'+key).onclick=()=>setView(key);
document.getElementById('reset-view').onclick=()=>setView('overview');
const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let down=null;
renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;down=null;const rect=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(machineMeshes,false)[0];if(hit)select(hit.object.userData.station,true);});
function resize(){const w=root.clientWidth,h=root.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
new ResizeObserver(resize).observe(root);resize();renderFilters();renderList();
const hash=decodeURIComponent(location.hash.slice(1));if(hash){const found=stations.find(s=>s.id===hash);if(found)select(found,true);}
function animate(now){requestAnimationFrame(animate);if(travel){const t=Math.min(1,(now-travel.start)/850),k=t*t*(3-2*t);camera.position.lerpVectors(travel.fromP,travel.toP,k);controls.target.lerpVectors(travel.fromT,travel.toT,k);if(t===1)travel=null;}controls.update();renderer.render(scene,camera);}
requestAnimationFrame(animate);
