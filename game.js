import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const $ = id => document.getElementById(id);
const rosterData = [
  {name:'IL PROTAGONISTA',short:'Protagonista',role:'IL CAPO DELLE OMBRE',color:0xe9b84b,shape:'spike',skin:0xd69b72,hair:0x283342},
  {name:'CIUCCIRILLO',short:'Ciuccirillo',role:'TESTA LARGHISSIMA',color:0x56c4cf,shape:'wide',skin:0xc98764,hair:0x322920},
  {name:'BEJAMINO',short:'Bejamino',role:'IL RAGAZZO QUADRATO',color:0x70b580,shape:'square',skin:0xe0ad83,hair:0x493425},
  {name:'COCI COCCO',short:'Coci Cocco',role:'FORZA MUSCOLARE',color:0xe78561,shape:'bald',skin:0x98684f,hair:0x252323},
  {name:'PARTE FUST',short:'Parte Fust',role:'IL CIUFFO A DESTRA',color:0xb98ae5,shape:'quiff',skin:0xe0ae8b,hair:0x67452d},
  {name:'BUSTOARTIZIO',short:'Bustoartizio',role:'IL GIGANTE GENTILE',color:0xe5a74b,shape:'round',skin:0xd4a17b,hair:0x372b2a},
  {name:'BRUSCHETTA',short:'Bruschetta',role:'CROCCANTE E CORAGGIOSA',color:0xf07852,shape:'toast',skin:0xc87835,hair:0x8d471e},
  {name:'TESTA RETTANGOLARE',short:'Testa rettangolare',role:'LA TORRE DELLA SQUADRA',color:0x5e9be8,shape:'tall',skin:0xd89f78,hair:0x302c31}
];
const roster = $('roster');
rosterData.forEach((c,i)=>{roster.insertAdjacentHTML('beforeend',`<div class="roster-chip"><i>0${i+1}</i>${c.short}</div>`)});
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
// Floating broken slabs around the arena frame the battlefield.
for(let i=0;i<20;i++){const a=i/20*Math.PI*2,r=18+Math.sin(i*7)*1.7;const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.55+Math.random()*.55,0),new THREE.MeshStandardMaterial({color:i%2?0x283744:0x32434c,roughness:.95}));rock.position.set(Math.cos(a)*r,.2+Math.random()*1.3,Math.sin(a)*r);rock.rotation.set(Math.random(),Math.random(),Math.random());rock.scale.y=.35;scene.add(rock)}
const mat=(color,roughness=.68,metalness=.05)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const darkMat=mat(0x202833,.84),eyeMat=new THREE.MeshStandardMaterial({color:0xff5552,emissive:0xff2220,emissiveIntensity:2.2});
const sphereGeo=new THREE.SphereGeometry(1,16,12),boxGeo=new THREE.BoxGeometry(1,1,1),cylGeo=new THREE.CylinderGeometry(1,1,1,12);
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
 root.userData={data,index,body:bodyMat,health:100,maxHealth:100,alive:true,attack:0,stun:0,walk:0};return root;
}
const heroes=rosterData.map(makeHero);
function makeEnemy(id,wave){const root=new THREE.Group();scene.add(root);const bodyColor=wave>3?0x43355f:0x292838,material=mat(bodyColor,.8,.12);mesh(boxGeo,material,root,[0,1.13,0],[.64,1.08,.48]);mesh(sphereGeo,material,root,[0,2.03,0],[.45,.48,.42]);mesh(new THREE.ConeGeometry(.16,.5,5),material,root,[0,2.55,-.05],[1,1,1]);for(const s of [-1,1])mesh(sphereGeo,eyeMat,root,[s*.16,2.08,.375],[.08,.09,.035]);for(const s of [-1,1]){const arm=mesh(cylGeo,material,root,[s*.49,1.15,0],[.2,.7,.22]);arm.rotation.z=-s*.25;mesh(cylGeo,material,root,[s*.2,.34,0],[.16,.56,.17]);}
 const ringMesh=new THREE.Mesh(new THREE.RingGeometry(.38,.47,20),new THREE.MeshBasicMaterial({color:0xff5653,transparent:true,opacity:.8,side:THREE.DoubleSide}));ringMesh.rotation.x=-Math.PI/2;ringMesh.position.y=.04;root.add(ringMesh);
 const bar=new THREE.Group();bar.position.set(0,2.87,0);root.add(bar);const back=mesh(boxGeo,mat(0x11151d),bar,[0,0,0],[.78,.09,.035]);const fill=mesh(boxGeo,mat(0xed5c58),bar,[0,0,.025],[.73,.045,.02]);
 root.userData={id,health:55+wave*7,maxHealth:55+wave*7,attack:0,alive:true,hitFlash:0,healthFill:fill};return root;}
const heroesData=rosterData.map((_,i)=>({x:0,z:0}));
let enemies=[],effects=[],wave=1,score=0,current=0,playing=false,paused=false,won=false,superCharge=0,attackHeld=false,joy={x:0,y:0,active:false},elapsed=0,lastTime=0,noticeTimer=0;
const targetPos=new THREE.Vector3(),lookPos=new THREE.Vector3(),cameraPos=new THREE.Vector3();
function showNotice(text){const el=$('notice');el.textContent=text;el.classList.add('show');noticeTimer=1.8}
function syncHud(){const h=heroes[current],d=h.userData.data;$('hero-name').textContent=d.name;$('hero-index').textContent=`0${current+1} / 08`;$('hero-role').textContent=d.role;$('hero-portrait').style.background=`linear-gradient(145deg,#${d.color.toString(16).padStart(6,'0')},#182433)`;$('health-fill').style.width=`${Math.max(0,h.userData.health)}%`;$('alive-count').textContent=heroes.filter(x=>x.userData.alive).length.toString().padStart(2,'0');$('score').textContent=score.toString().padStart(4,'0');$('wave-number').innerHTML=`0${wave} <i>/ 05</i>`;$('enemy-count').textContent=String(enemies.filter(e=>e.userData.alive).length).padStart(2,'0');const sb=$('super-btn');sb.classList.toggle('ready',superCharge>=100);$('super-label').textContent=superCharge>=100?'PRONTA':`${Math.floor(superCharge)}%`}
function createWave(){enemies.forEach(e=>scene.remove(e));enemies=[];const count=3+wave;for(let i=0;i<count;i++){const e=makeEnemy(i,wave),cols=Math.min(count,5),row=Math.floor(i/5);e.position.set((i%5-(Math.min(count,5)-1)/2)*2.25+(row%2)*.7,0,-8-row*2.2);enemies.push(e)}showNotice(wave===1?'ONDATA 01 · NEMICI IN ARRIVO':`ONDATA 0${wave} · PIÙ FORTI DI PRIMA`);syncHud()}
function livingEnemies(){return enemies.filter(e=>e.userData.alive)}
function switchHero(){if(!playing||paused)return;for(let n=1;n<=heroes.length;n++){const i=(current+n)%heroes.length;if(heroes[i].userData.alive){current=i;showNotice(`ORA COMBATTE ${heroes[i].userData.data.name}`);syncHud();return}}}
function spawnBurst(position,color=0xffcb58,count=9){for(let i=0;i<count;i++){const m=new THREE.Mesh(sphereGeo,new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9}));m.scale.setScalar(.045+Math.random()*.07);m.position.copy(position);m.position.x+=(Math.random()-.5)*.5;m.position.y+=Math.random()*.6;m.position.z+=(Math.random()-.5)*.5;scene.add(m);effects.push({mesh:m,life:.5+Math.random()*.25,velocity:new THREE.Vector3((Math.random()-.5)*2,.6+Math.random()*2,(Math.random()-.5)*2)})}}
function nearestEnemy(hero){let best=null,dist=Infinity;for(const e of livingEnemies()){const d=hero.position.distanceTo(e.position);if(d<dist){best=e;dist=d}}return {enemy:best,distance:dist}}
function doAttack(hero,isPlayer=false){const {enemy,distance}=nearestEnemy(hero);if(!enemy||distance>2.65)return false;const dir=new THREE.Vector3().subVectors(enemy.position,hero.position);hero.rotation.y=Math.atan2(dir.x,dir.z);const dmg=isPlayer?18:9;enemy.userData.health-=dmg;enemy.userData.hitFlash=.13;hero.userData.attack=.34;hero.userData.walk=0;
 const hitAt=enemy.position.clone().add(new THREE.Vector3(0,1.35,0));spawnBurst(hitAt,isPlayer?0xffd769:0x6ce8e2,isPlayer?11:6);if(isPlayer)superCharge=Math.min(100,superCharge+13);
 if(enemy.userData.health<=0){enemy.userData.alive=false;enemy.visible=false;score+=100;spawnBurst(enemy.position.clone().add(new THREE.Vector3(0,1,0)),0x98e4e8,18);if(livingEnemies().length===0)setTimeout(()=>{if(!playing)return;if(wave>=5){won=true;finishGame(true)}else{wave++;createWave()}},800)}syncHud();return true}
function triggerAttack(){if(!playing||paused)return;attackHeld=true;const hero=heroes[current];if(hero.userData.attack<=0){if(!doAttack(hero,true))hero.userData.attack=.13}}
function releaseAttack(){attackHeld=false}
function triggerSuper(){if(!playing||paused||superCharge<100)return;superCharge=0;const h=heroes[current],center=h.position.clone();showNotice('SUPER · ESPLOSIONE DELLE OMBRE!');spawnBurst(center.clone().add(new THREE.Vector3(0,1.3,0)),0xffe36b,46);for(const e of livingEnemies()){if(e.position.distanceTo(center)<10){e.userData.health-=82;e.userData.hitFlash=.25;if(e.userData.health<=0){e.userData.alive=false;e.visible=false;score+=100;spawnBurst(e.position.clone().add(new THREE.Vector3(0,1,0)),0xb8f7ff,20)}}}syncHud();if(!livingEnemies().length)setTimeout(()=>{if(!playing)return;if(wave>=5)finishGame(true);else{wave++;createWave()}},850)}
function finishGame(win){playing=false;releaseAttack();$('result-title').textContent=win?'VITTORIA!':'GAME OVER';$('result-copy').textContent=win?'Le Ombre hanno salvato l’arena. Per ora.':'La squadra è caduta. Ma le Ombre tornano sempre.';$('result-screen').classList.remove('hidden')}
function startGame(){heroes.forEach((h,i)=>{h.userData.health=100;h.userData.alive=true;h.visible=true;h.position.set(i===0?0:((i-1)%4-1.5)*1.35,0,5+(i===0?0:2.1+Math.floor((i-1)/4)*1.4));h.rotation.set(0,0,0)});current=0;score=0;wave=1;superCharge=0;playing=true;paused=false;won=false;$('start-screen').classList.add('hidden');$('pause-screen').classList.add('hidden');$('result-screen').classList.add('hidden');createWave();syncHud()}
function setPause(value){if(!playing)return;paused=value;$('pause-screen').classList.toggle('hidden',!paused);if(paused)releaseAttack()}
$('start-btn').addEventListener('click',startGame);$('again-btn').addEventListener('click',startGame);$('pause-btn').addEventListener('click',()=>setPause(true));$('resume-btn').addEventListener('click',()=>setPause(false));$('restart-btn').addEventListener('click',startGame);$('swap-btn').addEventListener('pointerdown',e=>{e.preventDefault();switchHero()});$('super-btn').addEventListener('pointerdown',e=>{e.preventDefault();triggerSuper()});
$('attack-btn').addEventListener('pointerdown',e=>{e.preventDefault();$('attack-btn').setPointerCapture(e.pointerId);triggerAttack()});$('attack-btn').addEventListener('pointerup',releaseAttack);$('attack-btn').addEventListener('pointercancel',releaseAttack);$('attack-btn').addEventListener('lostpointercapture',releaseAttack);
const joystick=$('joystick'),knob=$('joy-knob');let joyPointer=null;
function moveJoy(e){const r=joystick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),max=37,l=Math.hypot(dx,dy),f=l>max?max/l:1;const x=dx*f,y=dy*f;knob.style.transform=`translate(${x}px,${y}px)`;joy.x=x/max;joy.y=-y/max;joy.active=true}
function resetJoy(){joyPointer=null;joy.x=0;joy.y=0;joy.active=false;knob.style.transform='translate(0,0)'}
joystick.addEventListener('pointerdown',e=>{e.preventDefault();joyPointer=e.pointerId;joystick.setPointerCapture(e.pointerId);moveJoy(e)});joystick.addEventListener('pointermove',e=>{if(e.pointerId===joyPointer)moveJoy(e)});joystick.addEventListener('pointerup',e=>{if(e.pointerId===joyPointer)resetJoy()});joystick.addEventListener('pointercancel',resetJoy);
const keys={};window.addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key===' '){e.preventDefault();triggerAttack()}if(e.key.toLowerCase()==='q')switchHero();if(e.key.toLowerCase()==='e')triggerSuper();if(e.key==='Escape')setPause(!paused)});window.addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;if(e.key===' ')releaseAttack()});
function update(dt){elapsed+=dt;if(noticeTimer>0){noticeTimer-=dt;if(noticeTimer<=0)$('notice').classList.remove('show')}
 for(const h of heroes){const u=h.userData;if(!u.alive)continue;u.attack=Math.max(0,u.attack-dt);u.stun=Math.max(0,u.stun-dt)}
 const leader=heroes[current];
 if(playing&&!paused&&leader?.userData.alive){let ix=joy.x,iz=joy.y;if(keys.a||keys.arrowleft)ix-=1;if(keys.d||keys.arrowright)ix+=1;if(keys.w||keys.arrowup)iz+=1;if(keys.s||keys.arrowdown)iz-=1;const len=Math.hypot(ix,iz);if(len>1){ix/=len;iz/=len}const moving=len>.07;const speed=5.5;leader.position.x=THREE.MathUtils.clamp(leader.position.x+ix*speed*dt,-10,10);leader.position.z=THREE.MathUtils.clamp(leader.position.z-iz*speed*dt,-10,12);leader.userData.walk=moving?1:0;
  const aim=nearestEnemy(leader);if(moving)leader.rotation.y=Math.atan2(ix,-iz);else if(aim.enemy){const d=aim.enemy.position.clone().sub(leader.position);leader.rotation.y=Math.atan2(d.x,d.z)}
  if(attackHeld&&leader.userData.attack<=0)doAttack(leader,true);
  // Seven companions stay close to their captain and fight on their own.
  let slot=0;for(let i=0;i<heroes.length;i++){if(i===current)continue;const h=heroes[i],u=h.userData;if(!u.alive)continue;const tx=leader.position.x+((slot%4)-1.5)*1.35,tz=leader.position.z+2.1+Math.floor(slot/4)*1.4;const dx=tx-h.position.x,dz=tz-h.position.z,d=Math.hypot(dx,dz);if(d>.2){h.position.x+=dx*Math.min(1,dt*3.4);h.position.z+=dz*Math.min(1,dt*3.4)}h.userData.walk=d>.35?1:0;const n=nearestEnemy(h);if(n.enemy){const v=n.enemy.position.clone().sub(h.position);h.rotation.y=Math.atan2(v.x,v.z);if(n.distance<2.45&&u.attack<=0)doAttack(h,false)}slot++}
  for(const e of livingEnemies()){const u=e.userData;u.attack=Math.max(0,u.attack-dt);u.hitFlash=Math.max(0,u.hitFlash-dt);u.healthFill.scale.x=Math.max(.02,.73*Math.max(0,u.health/u.maxHealth));u.healthFill.position.x=-.365*(1-Math.max(0,u.health/u.maxHealth));const target=heroes.filter(h=>h.userData.alive).sort((a,b)=>a.position.distanceTo(e.position)-b.position.distanceTo(e.position))[0];if(!target)continue;const v=target.position.clone().sub(e.position),d=v.length();e.rotation.y=Math.atan2(v.x,v.z);if(d>1.65){v.normalize();e.position.x+=v.x*dt*(1.12+wave*.1);e.position.z+=v.z*dt*(1.12+wave*.1)}else if(u.attack<=0){u.attack=1.1+Math.random()*.3;target.userData.health-=10+wave*1.2;target.userData.stun=.18;spawnBurst(target.position.clone().add(new THREE.Vector3(0,1.1,0)),0xff645d,6);if(target.userData.health<=0){target.userData.health=0;target.userData.alive=false;target.visible=false;showNotice(`${target.userData.data.name} È CADUTO!`);const alive=heroes.filter(h=>h.userData.alive);if(!alive.length){setTimeout(()=>finishGame(false),500)}else if(heroes[current]===target){current=alive[0].userData.index;syncHud()}}}}
  syncHud();
 }
 for(const h of heroes){if(h.userData.alive){const walking=h.userData.walk;h.position.y=Math.sin(elapsed*11+h.userData.index)*.035*walking;const s=1+Math.sin(elapsed*13+h.userData.index)*.018*walking;h.scale.set(1,s,1)}}
 for(let i=effects.length-1;i>=0;i--){const e=effects[i];e.life-=dt;e.mesh.position.addScaledVector(e.velocity,dt);e.velocity.y-=2.8*dt;e.mesh.material.opacity=Math.max(0,e.life*1.7);if(e.life<=0){scene.remove(e.mesh);e.mesh.geometry.dispose();e.mesh.material.dispose();effects.splice(i,1)}}
 if(leader){cameraPos.set(leader.position.x*.35,7.8,leader.position.z+11.5);camera.position.lerp(cameraPos,1-Math.exp(-dt*2.5));lookPos.set(leader.position.x,1.1,leader.position.z-2);camera.lookAt(lookPos)}
}
function frame(time){requestAnimationFrame(frame);const now=time/1000,dt=Math.min(.04,now-(lastTime||now));lastTime=now;if(!paused)update(dt);renderer.render(scene,camera)}
function resize(){camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth<innerHeight?54:48;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(innerWidth,innerHeight)}
window.addEventListener('resize',resize);window.addEventListener('contextmenu',e=>e.preventDefault());
heroes.forEach((h,i)=>h.position.set(i===0?0:Math.cos(i*2.4)*2,0,5+(i===0?0:Math.sin(i*2.4)*2)));
enemies=[];createWave();playing=false;syncHud();$('loading').classList.add('done');requestAnimationFrame(frame);
