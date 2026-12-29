import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const $ = id => document.getElementById(id);
const rosterData = [
  {name:'IL PROTAGONISTA',short:'Protagonista',role:'IL CAPO DELLE OMBRE',color:0xe9b84b,shape:'spike',skin:0xd69b72,hair:0x283342,super:'bolla'},
  {name:'CICCIRILLO',short:'Ciccirillo',role:'IL DOMINIO DI GRIGLIA',color:0x56c4cf,shape:'wide',skin:0xc98764,hair:0x322920,super:'griglia',shortHair:true},
  {name:'BEJAMINO',short:'Bejamino',role:'IL DOMINIO VULCANICO',color:0x70b580,shape:'square',skin:0xe0ad83,hair:0x493425,super:'vulcano'},
  {name:'COCI COCCO',short:'Coci Cocco',role:'LA GRANDE MANO',color:0xe78561,shape:'bald',skin:0x98684f,hair:0x252323,super:'mano'},
  {name:'PAT FUST',short:'Pat Fust',role:'IL PUGNO DEL CIELO',color:0xb98ae5,shape:'quiff',skin:0xe0ae8b,hair:0x67452d,super:'mano'},
  {name:'BUSTO ARSIZIO',short:'Busto Arsizio',role:'IL TON 618',color:0xe5a74b,shape:'round',skin:0xd4a17b,hair:0x372b2a,super:'ton618'},
  {name:'BRUSCHETTA',short:'Bruschetta',role:'IL TEMPORALE INFERNO',color:0xf07852,shape:'toast',skin:0xc87835,hair:0x8d471e,super:'temporale'},
  {name:'MOZZAFIATO',short:'Mozzafiato',role:'IL LASER VAPORIZZANTE',color:0x5e9be8,shape:'tall',skin:0xd89f78,hair:0x302c31,super:'laser',shortHair:true}
];
const extraRosterData=[
  {name:'FIORE',short:'Fiore',role:'L’ALLEATA BRILLIANT',color:0xf0a0bd,shape:'round',skin:0xd9a27f,hair:0x70b580,super:'mano'},
  {name:'CANE BOTTY BOTTY BOTTY',short:'Cane Botty',role:'IL FEDELE BOTTY BOTTY BOTTY',color:0x8d633f,shape:'round',skin:0x8d633f,hair:0x33291f,super:'bolla'}
];
const roster = $('roster');
let selectedHero=-1, dialogueTimer=0, weatherIndex=-1, weatherParticles=null,extraCharactersUnlocked=localStorage.getItem('ombreExtrasUnlocked')==='true';
function isHeroDead(index){return !!heroes?.[index]?.userData?.dead}
function makeHeroChoice(c,i,compact=false,locked=false){const dead=isHeroDead(i);const classes=`${compact?'picker-chip':'roster-chip'}${locked?' locked':''}${dead?' dead':''}`;return `<button type="button" class="${classes}" data-hero="${i}" ${(locked||dead)?'disabled':''} aria-label="${c.short}${dead?' — morto':''}${locked?' — disponibile allo stage 25':''}" style="--hero-color:#${c.color.toString(16).padStart(6,'0')}"><i>${locked?'🔒':String(i+1).padStart(2,'0')}</i><span>${locked?'STAGE 25':c.short}</span>${dead?'<b class="death-x" aria-hidden="true">×</b>':''}</button>`}
function renderRosters(){const data=[...rosterData,...extraRosterData],make=(compact)=>data.map((c,i)=>makeHeroChoice(c,i,compact,i>=rosterData.length&&!extraCharactersUnlocked)).join('');roster.innerHTML=make(false);$('picker-roster').innerHTML=make(true);selectInitialHero(selectedHero)}
function selectInitialHero(index){if(index>=rosterData.length&&!extraCharactersUnlocked)return;if(index>=0&&isHeroDead(index)){selectedHero=-1;$('start-btn').disabled=true;return}selectedHero=index;roster.querySelectorAll('[data-hero]').forEach(b=>b.classList.toggle('selected',Number(b.dataset.hero)===index));$('start-btn').disabled=index<0}
roster.addEventListener('click',e=>{const b=e.target.closest('[data-hero]');if(b&&!b.disabled)selectInitialHero(Number(b.dataset.hero))});
renderRosters();
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111c2a);
scene.fog = new THREE.FogExp2(0x111c2a,0.021);
const camera = new THREE.PerspectiveCamera(51,innerWidth/innerHeight,.1,110);
const renderer = new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
$('game-world').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xa9d8ed,0x171321,2.15));
const keyLight=new THREE.DirectionalLight(0xffd39a,3.4);keyLight.position.set(-5,12,7);keyLight.castShadow=true;keyLight.shadow.mapSize.set(1024,1024);keyLight.shadow.camera.left=-18;keyLight.shadow.camera.right=18;keyLight.shadow.camera.top=18;keyLight.shadow.camera.bottom=-18;keyLight.shadow.bias=-.0005;scene.add(keyLight);
const rimLight=new THREE.PointLight(0x4b9cf8,24,22,2);rimLight.position.set(4,5,-7);scene.add(rimLight);
const arenaMat=new THREE.MeshStandardMaterial({color:0x263542,roughness:.78,metalness:.16});
const floor=new THREE.Mesh(new THREE.CircleGeometry(21,64),arenaMat);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const floorInner=new THREE.Mesh(new THREE.CircleGeometry(13.5,64),new THREE.MeshStandardMaterial({color:0x303c44,roughness:.85,metalness:.1}));floorInner.rotation.x=-Math.PI/2;floorInner.position.y=.008;floorInner.receiveShadow=true;scene.add(floorInner);
function ring(radius,tube,color,y=0.035){const m=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,8,96),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.22,metalness:.45,roughness:.5}));m.rotation.x=Math.PI/2;m.position.y=y;scene.add(m);return m}
ring(12,.075,0x6a8897);ring(7,.055,0xdeb95e,.045);ring(2.5,.035,0x6ac9cb,.05);
const grid=new THREE.GridHelper(24,24,0x697985,0x53616d);grid.position.y=.025;grid.material.transparent=true;grid.material.opacity=.14;scene.add(grid);
const plinthMat=new THREE.MeshStandardMaterial({color:0x384954,roughness:.68,metalness:.35});
const accentMat=new THREE.MeshStandardMaterial({color:0x9f7840,metalness:.65,roughness:.32,emissive:0x9f6222,emissiveIntensity:.2});
for(let i=0;i<12;i++){
 const a=i*Math.PI/6,x=Math.cos(a)*16,z=Math.sin(a)*16;
 const p=new THREE.Mesh(new THREE.CylinderGeometry(.48,.63,3.1,6),plinthMat);p.position.set(x,1.55,z);p.castShadow=true;p.receiveShadow=true;scene.add(p);
 const cap=new THREE.Mesh(new THREE.CylinderGeometry(.66,.54,.22,6),accentMat);cap.position.set(x,3.18,z);cap.castShadow=true;scene.add(cap);
 const light=new THREE.PointLight(i%3===0?0xf1b544:0x54b7cf,4,5,2);light.position.set(x,2.8,z);scene.add(light);
 const shard=new THREE.Mesh(new THREE.OctahedronGeometry(.18,0),new THREE.MeshStandardMaterial({color:i%3===0?0xffce68:0x7be8e5,emissive:i%3===0?0xffa927:0x30d7df,emissiveIntensity:1.6}));shard.position.set(x,2.85,z);scene.add(shard);
}
// A continuous perimeter fence makes the arena edge readable from every camera angle.
const mat=(color,roughness=.68,metalness=.05)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const boxGeo=new THREE.BoxGeometry(1,1,1);
const fenceMat=mat(0x56666b,.78,.24),fenceGlow=mat(0xa47d42,.48,.48);
for(let i=0;i<40;i++){const a=i/40*Math.PI*2,x=Math.cos(a)*19.1,z=Math.sin(a)*19.1;const post=mesh(boxGeo,fenceMat,scene,[x,1.15,z],[.22,2.3,.22]);post.rotation.y=-a;const cap=mesh(boxGeo,fenceGlow,scene,[x,2.34,z],[.31,.12,.31]);cap.rotation.y=-a;
 const next=(i+1)/40*Math.PI*2,nx=Math.cos(next)*19.1,nz=Math.sin(next)*19.1,mid=(a+next)/2,len=2*19.1*Math.sin(Math.PI/40);for(const y of [.62,1.58]){const rail=mesh(boxGeo,fenceMat,scene,[(x+nx)/2,y,(z+nz)/2],[len,.12,.16]);rail.rotation.y=-mid;}}
const weatherNames=['SOLE','PIOGGIA','NEVE','NEBBIA'];
function setWeather(index){weatherIndex=index%weatherNames.length;const colors=[0x111c2a,0x182431,0xc5d3dd,0xc5ccd0],fogColors=[0x111c2a,0x243747,0xb9c9d3,0x9caeb7];scene.background.setHex(colors[weatherIndex]);scene.fog.color.setHex(fogColors[weatherIndex]);scene.fog.density=weatherIndex===3?.052:weatherIndex===1?.028:.021;keyLight.intensity=weatherIndex===0?3.8:weatherIndex===2?1.65:weatherIndex===3?1.25:2.1;keyLight.color.setHex(weatherIndex===0?0xffd39a:weatherIndex===2?0xd5eaff:0xa9c5dc);
 if(weatherParticles){scene.remove(weatherParticles);weatherParticles.geometry.dispose();weatherParticles.material.dispose();weatherParticles=null}
 if(weatherIndex===1||weatherIndex===2){const count=weatherIndex===1?260:170,positions=new Float32Array(count*3);for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*38;positions[i*3+1]=Math.random()*14;positions[i*3+2]=(Math.random()-.5)*38}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));const material=new THREE.PointsMaterial({color:weatherIndex===1?0x9ddaff:0xffffff,size:weatherIndex===1?.095:.14,transparent:true,opacity:weatherIndex===1?.55:.85,sizeAttenuation:true});weatherParticles=new THREE.Points(geo,material);scene.add(weatherParticles)}
 showNotice(`METEO · ${weatherNames[weatherIndex]}`)}
function updateWeather(dt){if(!weatherParticles)return;const p=weatherParticles.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)-(weatherIndex===1?dt*15:dt*2.1);let x=p.getX(i),z=p.getZ(i);if(weatherIndex===1){x+=dt*1.2;z+=dt*.45}if(y<0){y=weatherIndex===1?13:Math.random()*13;x=(Math.random()-.5)*38;z=(Math.random()-.5)*38}p.setXYZ(i,x,y,z)}p.needsUpdate=true}
function syncWeatherToStage(){const index=Math.floor((wave-1)/3)%weatherNames.length;if(index!==weatherIndex)setWeather(index)}
// Floating broken slabs around the arena frame the battlefield.
for(let i=0;i<20;i++){const a=i/20*Math.PI*2,r=18+Math.sin(i*7)*1.7;const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.55+Math.random()*.55,0),new THREE.MeshStandardMaterial({color:i%2?0x283744:0x32434c,roughness:.95}));rock.position.set(Math.cos(a)*r,.2+Math.random()*1.3,Math.sin(a)*r);rock.rotation.set(Math.random(),Math.random(),Math.random());rock.scale.y=.35;scene.add(rock)}
const darkMat=mat(0x202833,.84),eyeMat=new THREE.MeshStandardMaterial({color:0xff5552,emissive:0xff2220,emissiveIntensity:2.2});
const sphereGeo=new THREE.SphereGeometry(1,16,12),cylGeo=new THREE.CylinderGeometry(1,1,1,12);
function mesh(geo,material,parent,pos,scale){const m=new THREE.Mesh(geo,material);m.position.set(...pos);m.scale.set(...scale);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function makeHero(data,index){
 const root=new THREE.Group();scene.add(root);const bodyMat=mat(data.color,.48,.18),skinMat=mat(data.skin,.77),hairMat=mat(data.hair,.83);
 const torsoScale=data.shape==='round'?[.83,.94,.61]:data.shape==='bald'?[.86,.9,.55]:[.61,.83,.42];
 mesh(boxGeo,bodyMat,root,[0,1.23,0],torsoScale);
 // shoulder armor and belt details
 for(const s of [-1,1]){mesh(sphereGeo,bodyMat,root,[s*(torsoScale[0]*.54),1.57,0],[.27,.25,.27]);const arm=mesh(cylGeo,skinMat,root,[s*.48,1.02,0],[.18,.55,.19]);arm.rotation.z=-s*.13;mesh(sphereGeo,bodyMat,root,[s*.49,.72,0],[.21,.2,.22]);}
 mesh(boxGeo,accentMat,root,[0,.83,.015],[torsoScale[0]*.94,.12,torsoScale[2]*1.02]);
 for(const s of [-1,1]){mesh(cylGeo,darkMat,root,[s*.21,.35,0],[.17,.57,.19]);mesh(boxGeo,bodyMat,root,[s*.21,.1,.08],[.3,.18,.42]);}
 let head;
 if(data.shape==='wide'){head=mesh(sphereGeo,skinMat,root,[0,2.13,0],[.77,.57,.51])}
 else if(data.shape==='square'){head=mesh(boxGeo,skinMat,root,[0,2.13,0],[.66,.66,.58])}
 else if(data.shape==='tall'){head=mesh(boxGeo,skinMat,root,[0,2.28,0],[.53,.96,.48])}
 else if(data.shape==='toast'){
   const crust=mesh(boxGeo,mat(0x954b20),root,[0,2.03,0],[.79,.94,.22]);
   head=mesh(boxGeo,mat(0xe6aa56),root,[0,2.08,.02],[.68,.83,.24]);
   mesh(sphereGeo,mat(0x78ad45),root,[-.19,2.42,.16],[.16,.08,.06]);mesh(sphereGeo,mat(0x78ad45),root,[.18,1.79,.16],[.13,.07,.05]);
 }else if(data.shape==='round'){head=mesh(sphereGeo,skinMat,root,[0,2.08,0],[.58,.56,.52])}
 else{head=mesh(sphereGeo,skinMat,root,[0,2.09,0],[.49,.58,.47])}
 if(data.shape!=='toast'){
  if(data.shape==='bald'){mesh(sphereGeo,skinMat,root,[0,2.48,0],[.43,.15,.41])}
  else if(data.shape==='spike'){
   mesh(sphereGeo,hairMat,root,[-.12,2.49,-.01],[.37,.19,.34]);for(let i=0;i<4;i++){const sp=mesh(new THREE.ConeGeometry(.13,.55,5),hairMat,root,[-.22+i*.13,2.81-Math.abs(1.5-i)*.05,0],[1,1,1]);sp.rotation.z=(i-1.5)*-.18}
  }else if(data.shortHair){
   // Taglio corto e compatto, con frangetta sopra gli occhi.
   const cy=data.shape==='tall'?2.66:2.61;
   mesh(sphereGeo,hairMat,root,[0,cy,-.015],[.43,.16,.39]);
   for(let i=-1;i<=1;i++)mesh(boxGeo,hairMat,root,[i*.15,cy-.11,.365],[.13,.09,.11]);
   mesh(boxGeo,hairMat,root,[-.34,cy-.12,.02],[.09,.18,.28]);
   mesh(boxGeo,hairMat,root,[.34,cy-.12,.02],[.09,.18,.28]);
  }else if(data.shape==='quiff'){
   mesh(sphereGeo,hairMat,root,[-.1,2.48,-.01],[.39,.16,.36]);const q=mesh(new THREE.ConeGeometry(.26,.62,6),hairMat,root,[.25,2.69,.01],[1,1,1]);q.rotation.z=-.68;
  }else{
   mesh(sphereGeo,hairMat,root,[0,2.48,-.015],[.43,.16,.4]);
  }
 }
 // Face: large readable eyes, brows and smile, oriented toward -Z.
 for(const s of [-1,1]){mesh(sphereGeo,mat(0xf8eee0,.4),root,[s*.17,2.17,.425],[.105,.125,.048]);mesh(sphereGeo,mat(0x26313a,.3),root,[s*.17,2.16,.47],[.048,.072,.025]);const brow=mesh(boxGeo,hairMat,root,[s*.17,2.33,.435],[.17,.045,.055]);brow.rotation.z=-s*.1;}
 mesh(boxGeo,mat(0x68483d),root,[0,1.98,.448],[.13,.035,.025]);
 // Colored shoulder sash identifies all eight members as one squad.
 const badge=mesh(new THREE.OctahedronGeometry(.18,0),accentMat,root,[-torsoScale[0]*.3,1.49,torsoScale[2]*.51],[1,1,.55]);
 root.userData={data,index,body:bodyMat,health:100,maxHealth:100,alive:true,dead:false,attack:0,stun:0,walk:0};return root;
}
const rosterDataFull=[...rosterData,...extraRosterData];
const heroes=rosterDataFull.map(makeHero);
function makeEnemy(id,wave){
 const root=new THREE.Group();scene.add(root);
 const skins=[0xc58a63,0x8f604b,0xd3a17d,0x74503e];
 const skin=mat(skins[id%skins.length],.72),cloth=mat(wave%4===0?0x6a3041:wave%3===0?0x2d4f64:0x3d3038,.82,.08),mask=mat(0xcac7aa,.58,.05);
 mesh(boxGeo,cloth,root,[0,1.08,0],[.66,1.05,.48]);mesh(sphereGeo,skin,root,[0,2.05,0],[.48,.56,.44]);mesh(sphereGeo,mask,root,[0,2.01,.42],[.41,.25,.12]);
 for(const s of [-1,1])mesh(sphereGeo,eyeMat,root,[s*.16,2.08,.51],[.055,.055,.025]);
 for(const s of [-1,1]){const arm=mesh(cylGeo,skin,root,[s*.49,1.18,0],[.16,.62,.17]);arm.rotation.z=-s*.18}
 const bat=mesh(cylGeo,mat(0x503b2b,.7),root,[.66,1.08,.32],[.09,.95,.09]);bat.rotation.z=.32;
 const ringMesh=new THREE.Mesh(new THREE.RingGeometry(.38,.47,20),new THREE.MeshBasicMaterial({color:0xff5653,transparent:true,opacity:.8,side:THREE.DoubleSide}));ringMesh.rotation.x=-Math.PI/2;ringMesh.position.y=.04;root.add(ringMesh);
 const bar=new THREE.Group();bar.position.set(0,2.87,0);root.add(bar);mesh(boxGeo,mat(0x11151d),bar,[0,0,0],[.78,.09,.035]);const fill=mesh(boxGeo,mat(0xed5c58),bar,[0,0,.025],[.73,.045,.02]);
 const maxHealth=Math.round(Math.max(36,56+wave*5));root.userData={id,health:maxHealth,maxHealth,attack:0,alive:true,hitFlash:0,retaliate:0,healthFill:fill};return root;}
const heroesData=rosterDataFull.map((_,i)=>({x:0,z:0}));
let enemies=[],effects=[],powerFields=[],wave=1,score=0,current=0,playing=false,paused=false,won=false,superCharge=0,attackHeld=false,joy={x:0,y:0,active:false},elapsed=0,lastTime=0,noticeTimer=0,stageClearPending=false,emergencyBox=null,shopObject=null,shopStage=0,shopOpen=false,settingsOpen=false,settingsWasPaused=false,shopWasPaused=false,shopItems=[],shopPurchased=new Set(),shopRefreshCount=0,settingsReturnToPause=false,pickerWasPaused=false;

function makeFiore(){
 const root=new THREE.Group();scene.add(root);
 const pink=mat(0xf0a0bd,.55,.08),green=mat(0x70b580,.62,.08),skin=mat(0xd9a27f,.75);
 mesh(sphereGeo,pink,root,[0,1.65,0],[.72,.95,.58]);
 mesh(sphereGeo,skin,root,[0,2.42,0],[.48,.56,.46]);
 mesh(boxGeo,green,root,[0,2.82,-.02],[.62,.12,.5]);
 for(const s of [-1,1])mesh(sphereGeo,mat(0xffffff),root,[s*.16,2.43,.42],[.09,.11,.04]);
 for(const s of [-1,1])mesh(sphereGeo,pink,root,[s*.46,2.68,.08],[.28,.12,.28]);
 root.userData={health:120,maxHealth:120,alive:true,attack:0,walk:0,name:'FIORE'};return root;
}

function makeCaneBotty(){
 const root=new THREE.Group();scene.add(root);
 const fur=mat(0x8d633f,.82),dark=mat(0x33291f,.84),nose=mat(0x171719,.3);
 mesh(sphereGeo,fur,root,[0,1.15,0],[.72,.62,.92]);
 mesh(sphereGeo,fur,root,[0,1.88,-.18],[.52,.48,.48]);
 mesh(sphereGeo,nose,root,[0,1.78,.35],[.32,.22,.22]);
 for(const s of [-1,1]){mesh(sphereGeo,dark,root,[s*.25,1.95,.18],[.075,.075,.04]);mesh(cylGeo,fur,root,[s*.42,1.18,.1],[.13,.55,.13]);mesh(sphereGeo,fur,root,[s*.42,.72,.1],[.18,.18,.18]);}
 const tail=mesh(cylGeo,fur,root,[0,1.32,-1],[.12,.72,.12]);tail.rotation.x=.9;
 root.userData={health:180,maxHealth:180,alive:true,attack:0,walk:0,name:'CANE BOTTY'};return root;
}
const shopCatalogSize=12000;
const MAX_STAGE=100;
setWeather(0);
const targetPos=new THREE.Vector3(),lookPos=new THREE.Vector3(),cameraPos=new THREE.Vector3();
function showNotice(text){const el=$('notice');el.textContent=text;el.classList.add('show');noticeTimer=1.8}
function showDialogue(name,text){const el=$('dialogue');if(!el)return;el.innerHTML=`<b>${name}</b><span>“${text}”</span>`;el.classList.add('show');dialogueTimer=3.2}
let audioContext=null,masterGain=null,effectsGain=null,effectsScale=1;
function playSound(kind='hit'){const volume=Number($('sound-range')?.value??70)/100;if(volume<=0)return;try{audioContext??=new(window.AudioContext||window.webkitAudioContext)();if(audioContext.state==='suspended')audioContext.resume();masterGain??=audioContext.createGain();effectsGain??=audioContext.createGain();masterGain.gain.value=volume;effectsGain.gain.value=effectsScale;masterGain.connect(audioContext.destination);effectsGain.connect(masterGain);const now=audioContext.currentTime,osc=audioContext.createOscillator(),gain=audioContext.createGain(),tones={hit:[170,.07,'triangle'],buy:[620,.13,'sine'],refresh:[440,.1,'sine'],deny:[115,.12,'square'],super:[260,.25,'sawtooth']},[freq,duration,type]=tones[kind]||tones.hit;osc.type=type;osc.frequency.setValueAtTime(freq,now);if(kind==='hit'||kind==='super')osc.frequency.exponentialRampToValueAtTime(Math.max(45,freq*.48),now+duration);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(kind==='hit'?.18:.12,now+.008);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);osc.connect(gain);gain.connect(effectsGain);osc.start(now);osc.stop(now+duration+.01)}catch(error){console.debug('Audio non disponibile',error)}}
function syncHud(){const h=heroes[current],d=h.userData.data;$('hero-name').textContent=d.name;$('hero-index').textContent=`${String(current+1).padStart(2,'0')} / ${String(heroes.length).padStart(2,'0')}`;$('hero-role').textContent=d.role;$('hero-portrait').style.background=`linear-gradient(145deg,#${d.color.toString(16).padStart(6,'0')},#182433)`;$('health-fill').style.width=`${Math.max(0,h.userData.health)}%`;$('alive-count').textContent=heroes.filter(x=>x.userData.alive).length.toString().padStart(2,'0');$('score').textContent=score.toString().padStart(4,'0');if($('shop-score'))$('shop-score').textContent=score.toLocaleString('it-IT');$('wave-number').innerHTML=`${String(wave).padStart(2,'0')} <i>/ 100</i>`;$('enemy-count').textContent=String(enemies.filter(e=>e.userData.alive).length).padStart(2,'0');const sb=$('super-btn');sb.classList.toggle('ready',superCharge>=100);$('super-label').textContent=superCharge>=100?'PRONTA':`${Math.floor(superCharge)}%`}
function dropEmergencyBox(){if(emergencyBox){scene.remove(emergencyBox);emergencyBox=null}const box=new THREE.Group();const crate=new THREE.Mesh(new THREE.BoxGeometry(1.05,.8,.8),new THREE.MeshStandardMaterial({color:0x27c6c8,metalness:.72,roughness:.25,emissive:0x07595c,emissiveIntensity:.5}));box.add(crate);for(const x of [-.53,.53]){const band=new THREE.Mesh(new THREE.BoxGeometry(.12,.84,.85),new THREE.MeshStandardMaterial({color:0xffd55e,metalness:.45}));band.position.x=x;box.add(band)}box.position.set(0,13,1);scene.add(box);emergencyBox=box;showNotice('RIFORNIMENTI IN ARRIVO · PRENDI LA SCATOLA!')}
function showShopPrompt(){if(shopObject)scene.remove(shopObject);const group=new THREE.Group();group.position.set(0,0,0);const foundation=mesh(boxGeo,mat(0x211b1d,.9,.05),group,[0,.18,0],[3.2,.36,2.4]);foundation.receiveShadow=true;const building=mesh(boxGeo,mat(0x302529,.82,.05),group,[0,2.05,0],[3.05,3.55,2.25]);building.castShadow=true;mesh(boxGeo,mat(0x171416,.8,.12),group,[0,3.95,0],[3.55,.28,2.55]);mesh(boxGeo,mat(0x64242b,.7,.12),group,[0,3.55,0],[3.22,.18,2.38]);for(const x of [-1.05,1.05]){mesh(boxGeo,mat(0x171416,.8,.05),group,[x,1.45,.05],[.12,2.7,2.32]);mesh(boxGeo,mat(0x57242a,.75,.05),group,[x,2.15,1.145],[.62,1.05,.06]);}const door=mesh(boxGeo,mat(0x1a1518,.7,.1),group,[0,1.35,1.17],[1.05,2.25,.08]);door.castShadow=true;const signCanvas=document.createElement('canvas');signCanvas.width=512;signCanvas.height=160;const ctx=signCanvas.getContext('2d');ctx.fillStyle='#171416';ctx.fillRect(0,0,512,160);ctx.strokeStyle='#76242d';ctx.lineWidth=12;ctx.strokeRect(12,12,488,136);ctx.fillStyle='#ded0c4';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 94px Arial';ctx.fillText('ZOMBIE',256,68);ctx.font='900 42px Arial';ctx.fillStyle='#a64048';ctx.fillText('SUPPLIES',256,124);const signTexture=new THREE.CanvasTexture(signCanvas);const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.55,.78),new THREE.MeshBasicMaterial({map:signTexture}));sign.position.set(0,3.18,1.22);group.add(sign);const lamp=new THREE.PointLight(0xa6313c,5,9);lamp.position.set(0,2.7,1.8);group.add(lamp);scene.add(group);shopObject=group;if(!$('visit-shop')){const button=document.createElement('button');button.id='visit-shop';button.textContent='VISITA IL NEGOZIO';document.getElementById('game-shell').appendChild(button);button.onclick=openShop}showNotice('NEGOZIO ZOMBIE APERTO · AVVICINATI E VISITA')}
function createWave(){
 stageClearPending=false;syncWeatherToStage();
 enemies.forEach(e=>scene.remove(e));enemies=[];
 if(wave>=25&&!extraCharactersUnlocked){extraCharactersUnlocked=true;localStorage.setItem('ombreExtrasUnlocked','true');renderRosters();showDialogue('FIORE','brilliant');showNotice('FIORE E CANE BOTTY SONO ORA SELEZIONABILI')}
 
 const count=Math.min(10,3+Math.floor(wave*.65));
 for(let i=0;i<count;i++){const e=makeEnemy(i,wave),cols=Math.min(count,4),row=Math.floor(i/4);e.position.set((i%cols-(cols-1)/2)*3.05+(row%2)*.55,0,-8-row*2.75);enemies.push(e)}
 showNotice(wave===1?'STAGE 01 · NEMICI IN ARRIVO':`STAGE ${String(wave).padStart(2,'0')} · ENTRANO NEMICI IN MASCHERA`);
 if(wave>1)showDialogue(rosterDataFull[current].short,wave%5===0?'Il bazar è aperto: approfittiamone finché dura!':'Restiamo uniti. Questa ondata non ci fermerà.');
 if(wave%7===0)dropEmergencyBox();
 if(wave%5===0)showShopPrompt();
 syncHud();
}
function livingEnemies(){return enemies.filter(e=>e.userData.alive)}
function killEnemy(enemy,color=0xb8f7ff){if(!enemy?.userData.alive)return;enemy.userData.alive=false;enemy.visible=false;score+=100;spawnBurst(enemy.position.clone().add(new THREE.Vector3(0,1,0)),color,16);}
function damageEnemy(enemy,damage,color=0xffd769,attacker=null){if(!enemy?.userData.alive)return;enemy.userData.health-=damage;enemy.userData.hitFlash=.2;enemy.userData.retaliate=.55;if(attacker){const push=new THREE.Vector3().subVectors(enemy.position,attacker.position).setY(0);if(push.lengthSq()>.01)enemy.position.add(push.normalize().multiplyScalar(.24));}if(enemy.userData.health<=0)killEnemy(enemy,color)}
function dismissStageShop(){if(shopOpen)closeShop();if(shopObject){shopObject.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}});scene.remove(shopObject);shopObject=null}document.getElementById('visit-shop')?.remove();$('shop-layer')?.remove();shopItems=[];shopPurchased.clear();shopRefreshCount=0;shopStage=0}
function checkStageClear(){if(livingEnemies().length||stageClearPending)return;stageClearPending=true;setTimeout(()=>{stageClearPending=false;if(!playing)return;dismissStageShop();if(wave>=MAX_STAGE){won=true;finishGame(true)}else{wave++;createWave()}},700)}
function makeShopUI(){if($('shop-layer'))return;const layer=document.createElement('section');layer.id='shop-layer';layer.className='shop-layer hidden';layer.innerHTML='<div class="shop-window"><header><div><small>BAZAR DELLE OMBRE · STOCK PROCEDURALE</small><h2>NEGOZIO <span id="shop-stage"></span></h2></div><div class="shop-balance"><small>IL TUO SALDO</small><b>€ <span id="shop-score">0</span></b></div><button id="shop-close" aria-label="Chiudi negozio">×</button></header><p>12.000 oggetti nel catalogo · 7 articoli per volta · refresh a €100.</p><div class="shop-stock" id="shop-stock"></div><footer><span id="shop-seed">STOCK #0001</span><button id="shop-refresh">⟳ REFRESH · €100</button></footer></div>';document.getElementById('game-shell').appendChild(layer);$('shop-close').onclick=closeShop;$('shop-refresh').onclick=refreshShopStock;}
const itemNames=['Bolla di riserva','Guanti d’ombra','Stivali sprint','Medikit stellare','Carica super','Scudo cromato','Mazza di luce','Mantello prisma','Cuore extra','Lama vulcanica','Batteria TON 618','Occhio laser','Pozione coraggio','Armatura riflettente','Fulmine in bottiglia','Cristallo curativo'];
const itemDescriptions=['Recupera 20 punti vita.','Aumenta i danni dei prossimi attacchi normali.','Aumenta temporaneamente la velocità di movimento.','Recupera 45 punti vita.','Ricarica il Super al massimo.','Riduce i danni subiti per un certo tempo.','Infligge danni bonus ai nemici colpiti.','Permette l’evanescenza temporanea dagli attacchi.','Aumenta permanentemente la vita massima.','Potenzia permanentemente i danni degli attacchi.','Innesca una potente energia gravitazionale.','Attiva un raggio laser automatico.','Aumenta temporaneamente la resistenza.','Riduce permanentemente i danni subiti.','Evoca un fulmine sul nemico più vicino.','Recupera tutta la vita e carica il Super.'];
const itemRarities=['COMUNE','RARO','EPICO','MITICO','LEGGENDARIO'];
function renderShopStock(){const stock=$('shop-stock');if(!stock)return;stock.innerHTML=shopItems.map(item=>{const bought=shopPurchased.has(item.id);return `<article class="shop-item rarity-${item.rarity.toLowerCase()}${bought?' purchased':''}"><span class="item-icon">${['✦','◈','⬡','✧'][item.id%4]}</span><div><small>${item.rarity} · #${String(item.id+1).padStart(5,'0')}</small><b>${item.name}</b><p class="item-description">${item.description}</p></div><strong>${item.price} ◇</strong><button data-buy="${item.id}" ${bought?'disabled':''}>${bought?'✕ PRESO':'PRENDI'}</button></article>`}).join('');stock.querySelectorAll('[data-buy]').forEach(btn=>btn.onclick=()=>buyShopItem(Number(btn.dataset.buy)));}
function refreshShopStock(){if(shopRefreshCount>0){if(score<100){showNotice('€100 NECESSARI PER CAMBIARE DISPOSIZIONE');return}score-=100}shopRefreshCount++;const seed=(Math.random()*shopCatalogSize|0)+1,picks=new Set();while(picks.size<7)picks.add(Math.random()*shopCatalogSize|0);shopItems=[...picks].map((id,i)=>{const kind=id%itemNames.length;return{id,name:itemNames[kind],description:itemDescriptions[kind],rarity:itemRarities[(id*7+i)%itemRarities.length],price:25+(id*31%476)}});$('shop-seed').textContent=`STOCK #${String(shopRefreshCount).padStart(4,'0')} · ${seed.toString(16).toUpperCase()}`;renderShopStock();syncHud();playSound('refresh')}
function buyShopItem(id){const item=shopItems.find(x=>x.id===id);if(!item||shopPurchased.has(id))return;if(score<item.price){showNotice('PUNTEGGIO INSUFFICIENTE');playSound('deny');return}score-=item.price;shopPurchased.add(id);const h=heroes[current],kind=item.id%itemNames.length;let message=item.description;switch(kind){case 0:h.userData.health=Math.min(100,h.userData.health+20);break;case 1:h.userData.attackBoost=(h.userData.attackBoost||0)+8;break;case 2:h.userData.speedBoost=(h.userData.speedBoost||0)+1.5;break;case 3:h.userData.health=Math.min(100,h.userData.health+45);break;case 4:superCharge=100;break;case 5:h.userData.damageShield=.35;break;case 6:h.userData.attackBoost=(h.userData.attackBoost||0)+18;break;case 7:h.userData.evasion=1.5;break;case 8:h.userData.maxHealth=(h.userData.maxHealth||100)+20;h.userData.health=Math.min(h.userData.maxHealth,h.userData.health+20);break;case 9:h.userData.attackBoost=(h.userData.attackBoost||0)+12;break;case 10:activatePower('ton618',h.position.clone());message='Energia TON 618 attivata';break;case 11:activatePower('laser',h.position.clone());message='Laser vorticoso attivato';break;case 12:h.userData.damageShield=.5;break;case 13:h.userData.damageShield=(h.userData.damageShield||0)+.15;break;case 14:{const e=nearestEnemy(h).enemy;if(e){damageEnemy(e,80,0x91dfff,h);message='Fulmine scagliato: 80 danni'}break}case 15:h.userData.health=h.userData.maxHealth||100;superCharge=100;message='Vita piena e Super caricato';break}showNotice(`ACQUISTATO · ${message.toUpperCase()}`);playSound('buy');renderShopStock();syncHud()}
function openShop(){if(!playing||!shopObject||shopObject.position.distanceTo(heroes[current].position)>3.3||wave%5!==0)return;makeShopUI();shopWasPaused=paused;paused=true;releaseAttack();shopOpen=true;$('shop-layer').classList.remove('hidden');$('shop-stage').textContent=`· STAGE ${wave}`;if(shopStage!==wave){shopStage=wave;shopRefreshCount=0;shopItems=[];shopPurchased.clear();refreshShopStock()}else{renderShopStock();syncHud()}}
function closeShop(){if(!shopOpen)return;shopOpen=false;$('shop-layer')?.classList.add('hidden');paused=shopWasPaused;}
function updateWorldEvents(dt){const leader=heroes[current];if(emergencyBox){emergencyBox.position.y=Math.max(.65,emergencyBox.position.y-dt*6);emergencyBox.rotation.y+=dt*1.2;if(leader.position.distanceTo(emergencyBox.position)<2.1){emergencyBox.parent.remove(emergencyBox);emergencyBox=null;leader.userData.health=Math.min(100,leader.userData.health+45);superCharge=Math.min(100,superCharge+35);heroes.filter(h=>h.userData.alive).forEach(h=>h.userData.health=Math.min(100,h.userData.health+12));showNotice('SCATOLA DI EMERGENZA · SQUADRA CURATA!');syncHud()}}
 if(shopObject){const near=shopObject.position.distanceTo(leader.position)<4;const btn=$('visit-shop');if(btn)btn.classList.toggle('visible',near&&!shopOpen)}
 for(let i=powerFields.length-1;i>=0;i--){const p=powerFields[i];p.time-=dt;p.tick+=dt;if(p.kind==='ton618'){for(const e of livingEnemies()){if(e.position.distanceTo(p.center)<p.radius){const pull=p.center.clone().sub(e.position).setY(0);if(pull.lengthSq()>1)e.position.add(pull.normalize().multiplyScalar(dt*3.8));}}}else if(p.kind==='temporale'&&p.tick>.34){p.tick=0;scene.fog?.color.setHex(0x202b3a);const e=livingEnemies()[Math.random()*Math.max(1,livingEnemies().length)|0];if(e){const bolt=new THREE.Mesh(new THREE.CylinderGeometry(.035,.12,8,6),new THREE.MeshBasicMaterial({color:0x91dfff,emissive:0x91dfff}));bolt.position.copy(e.position).add(new THREE.Vector3(0,4,0));scene.add(bolt);setTimeout(()=>scene.remove(bolt),180);spawnBurst(e.position.clone().add(new THREE.Vector3(0,2,0)),0x91dfff,25);damageEnemy(e,999,0x91dfff)}}else if(p.kind==='laser'){p.visual.rotation.y+=dt*2.5;for(const e of livingEnemies()){const d=e.position.clone().sub(p.center);if(Math.abs(d.x*Math.sin(p.visual.rotation.y)+d.z*Math.cos(p.visual.rotation.y))<.8)damageEnemy(e,999,0x78f7ff)}}if(p.time<=0){scene.remove(p.visual);p.visual.traverse?.(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});powerFields.splice(i,1)}}
 checkStageClear();
}
function openHeroPicker(){if(!playing||shopOpen||settingsOpen)return;pickerWasPaused=paused;releaseAttack();renderRosters();$('hero-picker').classList.remove('hidden');$('picker-roster').querySelectorAll('[data-hero]').forEach(b=>{const i=Number(b.dataset.hero);b.classList.toggle('selected',i===current);b.disabled=isHeroDead(i)||(i>=rosterData.length&&!extraCharactersUnlocked)});paused=true;}
function closeHeroPicker(){if($('hero-picker').classList.contains('hidden'))return;$('hero-picker').classList.add('hidden');paused=pickerWasPaused}
function switchHero(index){if(!playing||index<0||index>=heroes.length||heroes[index].userData.dead)return;const previous=heroes[current];const position=previous?.position.clone()||new THREE.Vector3(0,0,5);releaseAttack();if(typeof resetJoy==='function')resetJoy();if(typeof keys!=='undefined')Object.keys(keys).forEach(key=>keys[key]=false);heroes.forEach((h,i)=>{const u=h.userData;if(u.dead){u.alive=false;h.visible=false;return}u.health=100;u.alive=i===index;h.visible=i===index;if(i===index){h.position.copy(position);u.walk=0;u.stun=0;u.attack=0}});current=index;pickerWasPaused=false;paused=false;$('pause-screen')?.classList.add('hidden');showNotice(`ORA COMBATTE ${heroes[index].userData.data.name}`);showDialogue(heroes[index].userData.data.short,'Ci sono. Lascia fare a me!');syncHud();closeHeroPicker();paused=false}
$('picker-roster').addEventListener('click',e=>{const b=e.target.closest('[data-hero]');if(b)switchHero(Number(b.dataset.hero))});
$('picker-close').addEventListener('click',closeHeroPicker);$('hero-picker').addEventListener('click',e=>{if(e.target===$('hero-picker'))closeHeroPicker()});
function spawnBurst(position,color=0xffcb58,count=9){for(let i=0;i<count;i++){const m=new THREE.Mesh(sphereGeo,new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9}));m.scale.setScalar(.045+Math.random()*.07);m.position.copy(position);m.position.x+=(Math.random()-.5)*.5;m.position.y+=Math.random()*.6;m.position.z+=(Math.random()-.5)*.5;scene.add(m);effects.push({mesh:m,life:.5+Math.random()*.25,velocity:new THREE.Vector3((Math.random()-.5)*2,.6+Math.random()*2,(Math.random()-.5)*2)})}}
function nearestEnemy(hero){let best=null,dist=Infinity;for(const e of livingEnemies()){const d=hero.position.distanceTo(e.position);if(d<dist){best=e;dist=d}}return {enemy:best,distance:dist}}
function doAttack(hero,isPlayer=false){const {enemy,distance}=nearestEnemy(hero);if(!enemy||distance>2.65)return false;const dir=new THREE.Vector3().subVectors(enemy.position,hero.position);hero.rotation.y=Math.atan2(dir.x,dir.z);const dmg=isPlayer?24:14;damageEnemy(enemy,dmg,isPlayer?0xffd769:0x6ce8e2);hero.userData.attack=isPlayer?.26:.48;hero.userData.walk=0;
 const hitAt=enemy.position.clone().add(new THREE.Vector3(0,1.35,0));spawnBurst(hitAt,isPlayer?0xffd769:0x6ce8e2,isPlayer?11:6);if(isPlayer)superCharge=Math.min(100,superCharge+16);checkStageClear();syncHud();return true}
function triggerAttack(){if(!playing||paused)return;attackHeld=true;const hero=heroes[current];if(hero.userData.attack<=0){if(!doAttack(hero,true))hero.userData.attack=.13}}
function releaseAttack(){attackHeld=false}
function triggerSuper(){
 if(!playing||paused||superCharge<100)return;superCharge=0;const h=heroes[current],center=h.position.clone(),kind=h.userData.data.super;let color=0xffe36b,label='SUPER!';
 if(kind==='bolla'){
  const target=nearestEnemy(h).enemy;color=0x5eeaff;label='BOLLA ESPLOSIVA';if(target){const ball=new THREE.Mesh(new THREE.SphereGeometry(.48,20,16),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.8}));ball.position.copy(h.position).add(new THREE.Vector3(0,1.5,0));scene.add(ball);const end=target.position.clone().add(new THREE.Vector3(0,1,0));ball.position.lerp(end,.82);scene.remove(ball);ball.geometry.dispose();ball.material.dispose();spawnBurst(end,color,40);damageEnemy(target,999,color);for(const e of livingEnemies())if(e.position.distanceTo(target.position)<4)damageEnemy(e,Math.ceil(e.userData.maxHealth*.9),color)}
 }else if(kind==='griglia'||kind==='vulcano'||kind==='mano'){
  color=kind==='griglia'?0x52f4e4:kind==='vulcano'?0xff5b22:0xd8c5ff;label=kind==='griglia'?'DOMINIO · GRIGLIA LETALE':kind==='vulcano'?'DOMINIO · VULCANO DI LAVA':'MANO GIGANTESCA';
  const geo=new THREE.RingGeometry(.5,9,48),matFx=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.72,side:THREE.DoubleSide});const visual=new THREE.Mesh(geo,matFx);visual.rotation.x=-Math.PI/2;visual.position.set(center.x,.12,center.z);scene.add(visual);
  if(kind==='griglia'){const lines=new THREE.GridHelper(18,18,color,color);lines.position.set(center.x,.14,center.z);lines.material.transparent=true;lines.material.opacity=.8;scene.add(lines);setTimeout(()=>scene.remove(lines),1100)}
  if(kind==='vulcano'){const cone=new THREE.Mesh(new THREE.ConeGeometry(2.4,5,8),new THREE.MeshStandardMaterial({color:0x4b2a24,emissive:0xff3b0b,emissiveIntensity:1.4}));cone.position.set(center.x,2.5,center.z-3);scene.add(cone);setTimeout(()=>scene.remove(cone),1300)}
  if(kind==='mano'){const palm=new THREE.Mesh(new THREE.BoxGeometry(3.4,.85,2.8),new THREE.MeshStandardMaterial({color:0xc69b84,roughness:.55}));palm.position.set(center.x,3,center.z);scene.add(palm);for(let i=0;i<4;i++){const finger=new THREE.Mesh(new THREE.CylinderGeometry(.25,.33,2.1,8),palm.material);finger.position.set(center.x-1.2+i*.8,2.2,center.z-1.3);scene.add(finger);setTimeout(()=>scene.remove(finger),1000)}setTimeout(()=>scene.remove(palm),1000)}
  spawnBurst(center.clone().add(new THREE.Vector3(0,.6,0)),color,45);for(const e of livingEnemies())if(e.position.distanceTo(center)<10)killEnemy(e,color);setTimeout(()=>{scene.remove(visual);visual.geometry.dispose();visual.material.dispose()},950);
 }else if(kind==='ton618'){
  color=0xb96cff;label='BUSTO ARSIZIO · TON 618 · ATTRAZIONE 5s';const visual=new THREE.Group();const blackhole=new THREE.Mesh(new THREE.SphereGeometry(1.25,24,18),new THREE.MeshBasicMaterial({color:0x05020c}));const halo=new THREE.Mesh(new THREE.TorusGeometry(1.9,.16,10,48),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9}));blackhole.position.set(8.5,5.2,-10);halo.position.copy(blackhole.position);halo.rotation.x=.7;visual.add(blackhole,halo);scene.add(visual);powerFields.push({kind,time:5,tick:0,center:new THREE.Vector3(8.5,0,-10),radius:20,visual});
 }else if(kind==='temporale'){
  color=0x73caff;label='BRUSCHETTA · TEMPESTA OSCURA 10s';const visual=new THREE.Group();for(let i=0;i<8;i++){const cloud=new THREE.Mesh(new THREE.SphereGeometry(1.4+(i%2)*.35,12,8),new THREE.MeshStandardMaterial({color:0x252d3a,roughness:.9,emissive:0x121827,emissiveIntensity:.8}));cloud.position.set(-8+i*2.3,7+(i%3)*.35,-5+(i%2)*2);visual.add(cloud)}scene.add(visual);powerFields.push({kind,time:10,tick:1,center:center.clone(),radius:12,visual});
 }else if(kind==='laser'){
  color=0x75f8ff;label='LASER VORTICOSO · 5s';const visual=new THREE.Group();const beam=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,25,12),new THREE.MeshBasicMaterial({color,emissive:color,emissiveIntensity:2,transparent:true,opacity:.9}));beam.rotation.x=Math.PI/2;beam.position.y=1.5;visual.add(beam);visual.position.copy(center);scene.add(visual);powerFields.push({kind,time:5,tick:0,center:center.clone(),radius:12,visual});
 }
 showNotice(label);spawnBurst(center.clone().add(new THREE.Vector3(0,1.3,0)),color,kind==='bolla'?8:22);syncHud();checkStageClear()
}
function finishGame(win){playing=false;releaseAttack();$('result-title').textContent=win?'VITTORIA!':'GAME OVER';$('result-copy').textContent=win?'Le Ombre hanno salvato l’arena. Per ora.':'La squadra è caduta. Ma le Ombre tornano sempre.';$('result-screen').classList.remove('hidden')}
function showStartScreen(){playing=false;paused=false;closeShop();closeHeroPicker();selectedHero=-1;selectInitialHero(-1);$('start-screen').classList.remove('hidden');$('pause-screen').classList.add('hidden');$('result-screen').classList.add('hidden');$('settings-screen').classList.add('hidden')}
function startGame(){if(selectedHero<0){showNotice('SCEGLI UN’OMBRA PER INIZIARE');return}dismissStageShop();heroes.forEach((h,i)=>{h.userData.health=100;h.userData.maxHealth=100;h.userData.dead=false;h.userData.alive=i===selectedHero;h.visible=i===selectedHero;h.position.set(i===selectedHero?0:100,0,i===selectedHero?5:100);h.rotation.set(0,0,0);h.userData.walk=0;h.userData.attack=0;h.userData.attackBoost=0;h.userData.speedBoost=0;h.userData.damageShield=0;h.userData.evasion=0});current=selectedHero;score=0;wave=1;superCharge=0;playing=true;paused=false;won=false;setWeather(0);$('start-screen').classList.add('hidden');$('pause-screen').classList.add('hidden');$('result-screen').classList.add('hidden');$('hero-picker').classList.add('hidden');createWave();syncHud();showDialogue(rosterDataFull[current].short, rosterDataFull[current].short==='Fiore'?'brilliant':'Solo io in questa arena. Si comincia.')}

function setPause(value){if(!playing||shopOpen||settingsOpen)return;paused=value;$('pause-screen').classList.toggle('hidden',!paused);if(paused)releaseAttack()}
function applyGraphicsQuality(){const level=Number($('quality-range').value),names=['BASSA','MEDIA','ALTA'];$('quality-value').textContent=names[level];const ratios=[.75,1,1.65];renderer.setPixelRatio(Math.min(devicePixelRatio,ratios[level]));renderer.setSize(innerWidth,innerHeight,false);renderer.shadowMap.enabled=level>0;renderer.shadowMap.type=level===2?THREE.PCFSoftShadowMap:THREE.BasicShadowMap;keyLight.shadow.mapSize.set(level===0?512:level===1?1024:2048,level===0?512:level===1?1024:2048);keyLight.shadow.mapSize.needsUpdate=true;scene.traverse(o=>{if(o.isPointLight)o.visible=level>0||o===rimLight});localStorage.setItem('ombreQuality',String(level))}
function applyEffectsLevel(){effectsScale=Number($('effects-range')?.value??100)/100;if(effectsGain)effectsGain.gain.value=effectsScale;$('effects-value').textContent=`${Math.round(effectsScale*100)}%`;localStorage.setItem('ombreEffects',String(effectsScale));const limit=effectsScale<.34?6:effectsScale<.67?10:30;if(effects.length>limit)effects.splice(0,effects.length-limit)}
function applySoundLevel(){const value=Number($('sound-range')?.value??70);$('sound-value').textContent=`${value}%`;if(masterGain)masterGain.gain.value=value/100;localStorage.setItem('ombreSound',String(value))}
function openSettings(){if(settingsOpen)return;settingsOpen=true;settingsWasPaused=paused;settingsReturnToPause=!paused?false:!$('pause-screen').classList.contains('hidden');if(!shopOpen)paused=true;$('pause-screen')?.classList.add('hidden');$('settings-screen').classList.remove('hidden');releaseAttack()}
function closeSettings(){if(!settingsOpen)return;settingsOpen=false;$('settings-screen').classList.add('hidden');if(settingsReturnToPause){paused=true;$('pause-screen')?.classList.remove('hidden')}else paused=shopOpen?true:settingsWasPaused}
$('start-btn').addEventListener('click',startGame);$('again-btn').addEventListener('click',()=>{showStartScreen()});$('pause-btn').addEventListener('click',()=>setPause(true));$('resume-btn').addEventListener('click',()=>setPause(false));$('restart-btn').addEventListener('click',()=>showStartScreen());$('settings-btn').addEventListener('click',openSettings);$('settings-close').addEventListener('click',closeSettings);$('pause-settings-btn').addEventListener('click',openSettings);$('quality-range').addEventListener('input',applyGraphicsQuality);$('sound-range').addEventListener('input',applySoundLevel);$('effects-range').addEventListener('input',applyEffectsLevel);$('swap-btn').addEventListener('pointerdown',e=>{e.preventDefault();openHeroPicker()});$('super-btn').addEventListener('pointerdown',e=>{e.preventDefault();triggerSuper()});
$('attack-btn').addEventListener('pointerdown',e=>{e.preventDefault();$('attack-btn').setPointerCapture(e.pointerId);triggerAttack()});$('attack-btn').addEventListener('pointerup',releaseAttack);$('attack-btn').addEventListener('pointercancel',releaseAttack);$('attack-btn').addEventListener('lostpointercapture',releaseAttack);
const joystick=$('joystick'),knob=$('joy-knob');let joyPointer=null;
function moveJoy(e){const r=joystick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),max=37,l=Math.hypot(dx,dy),f=l>max?max/l:1;const x=dx*f,y=dy*f;knob.style.transform=`translate(${x}px,${y}px)`;joy.x=x/max;joy.y=-y/max;joy.active=true}
function resetJoy(){joyPointer=null;joy.x=0;joy.y=0;joy.active=false;knob.style.transform='translate(0,0)'}
joystick.addEventListener('pointerdown',e=>{e.preventDefault();joyPointer=e.pointerId;joystick.setPointerCapture(e.pointerId);moveJoy(e)});joystick.addEventListener('pointermove',e=>{if(e.pointerId===joyPointer)moveJoy(e)});joystick.addEventListener('pointerup',e=>{if(e.pointerId===joyPointer)resetJoy()});joystick.addEventListener('pointercancel',resetJoy);
const keys={};window.addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key===' '){e.preventDefault();triggerAttack()}if(e.key.toLowerCase()==='q')openHeroPicker();if(e.key.toLowerCase()==='e')triggerSuper();if(e.key==='Escape')setPause(!paused)});window.addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;if(e.key===' ')releaseAttack()});
function update(dt){elapsed+=dt;if(noticeTimer>0){noticeTimer-=dt;if(noticeTimer<=0)$('notice').classList.remove('show')}
 for(const h of heroes){const u=h.userData;if(!u.alive)continue;u.attack=Math.max(0,u.attack-dt);u.stun=Math.max(0,u.stun-dt)}
 const leader=heroes[current];
 if(playing&&!paused&&leader?.userData.alive){let ix=joy.x,iz=joy.y;if(keys.a||keys.arrowleft)ix-=1;if(keys.d||keys.arrowright)ix+=1;if(keys.w||keys.arrowup)iz+=1;if(keys.s||keys.arrowdown)iz-=1;const len=Math.hypot(ix,iz);if(len>1){ix/=len;iz/=len}const moving=len>.07;const speed=5.5;leader.position.x=THREE.MathUtils.clamp(leader.position.x+ix*speed*dt,-10,10);leader.position.z=THREE.MathUtils.clamp(leader.position.z-iz*speed*dt,-10,12);leader.userData.walk=moving?1:0;
  const aim=nearestEnemy(leader);if(moving)leader.rotation.y=Math.atan2(ix,-iz);else if(aim.enemy){const d=aim.enemy.position.clone().sub(leader.position);leader.rotation.y=Math.atan2(d.x,d.z)}
  if(attackHeld&&leader.userData.attack<=0)doAttack(leader,true);
  // Le Ombre non selezionate non partecipano alla partita e non vengono mosse.
  for(let i=0;i<heroes.length;i++){if(i!==current)heroes[i].visible=false}
  // Fiore e Cane Botty fanno parte del roster: non sono alleati separati.
  for(const e of livingEnemies()){const u=e.userData;u.attack=Math.max(0,u.attack-dt);u.hitFlash=Math.max(0,u.hitFlash-dt);u.healthFill.scale.x=Math.max(.02,.73*Math.max(0,u.health/u.maxHealth));u.healthFill.position.x=-.365*(1-Math.max(0,u.health/u.maxHealth));const target=heroes.filter(h=>h.userData.alive).sort((a,b)=>a.position.distanceTo(e.position)-b.position.distanceTo(e.position))[0];if(!target)continue;const v=target.position.clone().sub(e.position),d=v.length();e.rotation.y=Math.atan2(v.x,v.z);if(d>1.65){v.normalize();e.position.x+=v.x*dt*(1.12+wave*.1);e.position.z+=v.z*dt*(1.12+wave*.1)}else if(u.attack<=0){u.attack=1.1+Math.random()*.3;target.userData.health-=10+wave*1.2;target.userData.stun=.18;spawnBurst(target.position.clone().add(new THREE.Vector3(0,1.1,0)),0xff645d,6);if(target.userData.health<=0){const deathPosition=target.position.clone();target.userData.health=0;target.userData.alive=false;target.userData.dead=true;target.visible=false;showNotice(`${target.userData.data.name} È CADUTO DEFINITIVAMENTE!`);renderRosters();const alive=heroes.filter(h=>h.userData.alive&&!h.userData.dead&&(h.userData.index<rosterData.length||h.userData.index>=rosterData.length&&extraCharactersUnlocked));if(!alive.length){const mainDead=heroes.slice(0,rosterData.length).every(h=>h.userData.dead);if(mainDead)setTimeout(()=>finishGame(false),500)}else if(heroes[current]===target){const startIndex=target.userData.index;let next=null;if(startIndex<rosterData.length){for(let offset=1;offset<=rosterData.length;offset++){const index=(startIndex+offset)%rosterData.length;if(!heroes[index].userData.dead){next=heroes[index];break}}}else{next=alive[0]}if(!next)return;const u=next.userData;current=u.index;next.position.copy(deathPosition);u.health=u.maxHealth||100;u.alive=true;u.visible=true;u.attack=0;u.stun=0;u.walk=0;u.damageShield=0;u.evasion=0;u.attackBoost=u.attackBoost||0;u.speedBoost=u.speedBoost||0;next.visible=true;releaseAttack();if(typeof resetJoy==='function')resetJoy();if(typeof keys!=='undefined')Object.keys(keys).forEach(key=>keys[key]=false);showNotice(`${target.userData.data.name} È CADUTO · ORA COMBATTE ${u.data.name}`);syncHud()}}}}
  updateWorldEvents(dt);
  syncHud();
 }
 for(const h of heroes){if(h.userData.alive){const walking=h.userData.walk;h.position.y=Math.sin(elapsed*11+h.userData.index)*.035*walking;const s=1+Math.sin(elapsed*13+h.userData.index)*.018*walking;h.scale.set(1,s,1)}}
 for(let i=effects.length-1;i>=0;i--){const e=effects[i];e.life-=dt;e.mesh.position.addScaledVector(e.velocity,dt);e.velocity.y-=2.8*dt;e.mesh.material.opacity=Math.max(0,e.life*1.7);if(e.life<=0){scene.remove(e.mesh);e.mesh.geometry.dispose();e.mesh.material.dispose();effects.splice(i,1)}}
 if(leader){cameraPos.set(leader.position.x*.35,7.8,leader.position.z+11.5);camera.position.lerp(cameraPos,1-Math.exp(-dt*2.5));lookPos.set(leader.position.x,1.1,leader.position.z-2);camera.lookAt(lookPos)}
}
function frame(time){requestAnimationFrame(frame);const now=time/1000,dt=Math.min(.04,now-(lastTime||now));lastTime=now;if(!paused)update(dt);renderer.render(scene,camera)}
function resize(){camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth<innerHeight?54:48;camera.updateProjectionMatrix();const level=Number($('quality-range')?.value??2),ratios=[.75,1,1.65];renderer.setPixelRatio(Math.min(devicePixelRatio,ratios[level]));renderer.setSize(innerWidth,innerHeight,false)}
window.addEventListener('resize',resize);window.addEventListener('contextmenu',e=>e.preventDefault());
$('quality-range').value=localStorage.getItem('ombreQuality')??'2';$('sound-range').value=localStorage.getItem('ombreSound')??'70';$('effects-range').value=localStorage.getItem('ombreEffects')!==null?String(Math.round(Number(localStorage.getItem('ombreEffects'))*100)):'100';applyGraphicsQuality();applySoundLevel();applyEffectsLevel();
heroes.forEach((h,i)=>h.position.set(i===0?0:Math.cos(i*2.4)*2,0,5+(i===0?0:Math.sin(i*2.4)*2)));
enemies=[];createWave();playing=false;syncHud();$('loading').classList.add('done');requestAnimationFrame(frame);
