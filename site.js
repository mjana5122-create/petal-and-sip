{
const $=id=>document.getElementById(id);
const pal=[['#141414','أسود مطفي','الأثاث والواجهة'],['#f7f5f0','أبيض','خطوط الأرضية'],['#e9dcc3','بيج ورق الكتب','الحوائط'],['#c9848d','وردي','الورد واللمسات'],['#7d7445','أخضر زيتوني','الأغصان'],['#c49a5a','ذهبي سنابل','التعليقة']];
$('pal').innerHTML=pal.map(([c,n,u])=>`<div><i style="background:${c}"></i><span><b>${n}</b> · ${u}<code>${c}</code></span></div>`).join('');
const m1=[['إسبريسو',45],['لاتيه بالورد',75],['كابتشينو',65],['قهوة تركي',40],['موكا',70]];
const m2=[['وردة مفردة',35],['باقة صغيرة',150],['باقة الموسم',250],['ورد مجفف',180],['كوب + وردة',95]];
const li=a=>a.map(([n,p])=>`<li><span>${n}</span><em>${p} ج.م</em></li>`).join('');
$('m1').innerHTML=li(m1);$('m2').innerHTML=li(m2);
const st=[['i03','الهيكل والأرضية','تجميع هيكل من خشب MDF وتنفيذ الأرضية بخطوط أبيض وأسود تعطي إحساسًا بالعمق.'],
['i05','تكسية الحوائط','تغطية الحوائط بصفحات من كتب عربية قديمة وتركيب الرفوف السوداء والباب الجانبي.'],
['i06','تنفيذ الأثاث','الكاونتر والطاولات المستديرة والكراسي باللون الأسود المطفي.'],
['i08','ركن القهوة والورد','ماكينات وأكواب مصغّرة على الكاونتر، وباقات ورد وردي وأبيض ونباتات خضراء.'],
['i17','التعليقة والواجهة','أغصان وسنابل مجففة على السقف والواجهة تكمل الإحساس الطبيعي.']];
$('track').innerHTML=st.map(([f,t,d],i)=>`<article><img src="img/${f}.jpg" alt="${t}" loading="lazy"><div><h3><span>${i+1}</span>${t}</h3><p>${d}</p></div></article>`).join('');
const tr=$('track');const step=d=>{const w=tr.firstElementChild.getBoundingClientRect().width+16;tr.scrollBy({left:d*w,behavior:'smooth'})};
$('tprev').onclick=()=>step(1);$('tnext').onclick=()=>step(-1);
tr.tabIndex=0;tr.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}});
$('mats').innerHTML=['خشب MDF','صفحات كتب عربية قديمة','ورق لاصق أبيض وأسود','خشب بلسا','أكريليك وسبراي أسود','ورد صناعي ونباتات مجففة','مجسمات مصغّرة','غراء ومسدس شمع'].map(x=>`<span>${x}</span>`).join('');
const cmp=$('cmp'),cx=$('cx');const setX=v=>cmp.style.setProperty('--x',v+'%');cx.oninput=()=>setX(cx.value);
cmp.addEventListener('pointermove',e=>{if(e.buttons!==1)return;const r=cmp.getBoundingClientRect();const v=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100));cx.value=v;setX(v)});
cmp.addEventListener('pointerdown',e=>{const r=cmp.getBoundingClientRect();const v=(e.clientX-r.left)/r.width*100;cx.value=v;setX(v)});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce)document.querySelectorAll('#gal img').forEach(im=>{im.addEventListener('pointermove',e=>{const r=im.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.style.transform=`rotateY(${x*10}deg) rotateX(${-y*10}deg) scale(1.02)`});im.addEventListener('pointerleave',()=>im.style.transform='')});

/* ---------- 3D maquette ---------- */
function build3D(){
 const cv=$('c3d');if(!window.THREE){$('load3d').textContent='تعذّر تحميل المجسّم ثلاثي الأبعاد';return}
 let renderer;try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){$('load3d').textContent='المتصفح لا يدعم العرض ثلاثي الأبعاد';return}
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.outputEncoding=THREE.sRGBEncoding;
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x3a332c).convertSRGBToLinear();
 const cam=new THREE.PerspectiveCamera(36,1,.1,200);
 const W=10,D=9,H=8,Z0=-D/2;
 const L=c=>new THREE.Color(c).convertSRGBToLinear();
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({roughness:.85},o,{color:L(c)}));
 const black=M(0x1c1c1c,{roughness:.62}),satin=M(0x202020,{roughness:.5}),cream=M(0xf3ede2);
 const add=(geo,mat,x,y,z,o={})=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=o.cast!==false;m.receiveShadow=true;if(o.rx)m.rotation.x=o.rx;if(o.ry)m.rotation.y=o.ry;if(o.rz)m.rotation.z=o.rz;(o.to||scene).add(m);return m};
 const ctex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
 const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
 return Promise.all(['img/wall_a.jpg','img/wall_b.jpg','img/wall_c.jpg','img/frame.jpg'].map(loadImg)).then(([wa,wb,wc,fr])=>{
 const pages=[wa,wb,wc].filter(Boolean);
 // wall collage from real photo crops of the maquette walls
 const wallT=(seed,w,h)=>ctex(w,h,(g)=>{let s=seed;const r=()=>(s=(s*9301+49297)%233280)/233280;g.fillStyle='#e8dcc2';g.fillRect(0,0,w,h);
  const cw=w/4,ch=h/3;for(let k=0;k<20;k++){const im=pages[k%pages.length];if(!im)break;const cx=(k%5)*cw*1.0-cw*.3+r()*cw*.3,cy=Math.floor(k/5)*ch*.95-ch*.2+r()*ch*.3;const pw=cw*1.25,ph=ch*1.3;g.save();g.translate(cx+pw/2,cy+ph/2);g.rotate((r()-.5)*.1);g.filter='brightness(1.15) saturate(.7)';g.drawImage(im,-pw/2,-ph/2,pw,ph);g.filter='none';g.strokeStyle='rgba(110,90,60,.35)';g.lineWidth=2;g.strokeRect(-pw/2,-ph/2,pw,ph);g.restore()}
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(40,30,20,.18)');gr.addColorStop(.25,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 // floor stripes run front to back, like the maquette
 const FD=D+2.6;
 const floorT=ctex(2048,256,(g,w,h)=>{const n=26;for(let i=0;i<n;i++){g.fillStyle=i%2?'#f7f6f2':'#111';g.fillRect(i*w/n,0,w/n+1,h)}});
 // base, floor, shell
 add(new THREE.BoxGeometry(W+.8,.35,FD+.2),black,0,-.18,1.3-.0);
 const fl=add(new THREE.PlaneGeometry(W+.4,FD),M(0xffffff,{map:floorT,roughness:.45}),0,.005,1.3,{cast:false,rx:-Math.PI/2});
 add(new THREE.BoxGeometry(W+.6,H+.3,.25),black,0,H/2,Z0-.13);
 add(new THREE.BoxGeometry(.25,H+.3,D),black,-W/2-.13,H/2,0);add(new THREE.BoxGeometry(.25,H+.3,D),black,W/2+.13,H/2,0);
 add(new THREE.BoxGeometry(W+.6,.25,D+.1),black,0,H+.12,0);
 add(new THREE.PlaneGeometry(W,H),M(0xffffff,{map:wallT(7,2048,1640)}),0,H/2,Z0+.005,{cast:false});
 add(new THREE.PlaneGeometry(D,H),M(0xffffff,{map:wallT(3,1840,1640)}),-W/2+.005,H/2,0,{cast:false,ry:Math.PI/2});
 add(new THREE.PlaneGeometry(D,H),M(0xffffff,{map:wallT(11,1840,1640)}),W/2-.005,H/2,0,{cast:false,ry:-Math.PI/2});
 // right wall doorway (black frame + dark opening)
 add(new THREE.BoxGeometry(.18,6.2,2.1),black,W/2-.06,3.1,-2.6);
 add(new THREE.BoxGeometry(.2,5.6,1.5),M(0x050505),W/2-.05,2.8,-2.6,{cast:false});
 // back wall: upper-left shelf + small items
 add(new THREE.BoxGeometry(3.2,.14,.6),black,-2.7,4.7,Z0+.32);
 const cand=[[0xd9a3c8,.9],[0xb9a3e0,1.05],[0xf0d36a,.95]];
 cand.forEach(([c,h],i)=>add(new THREE.CylinderGeometry(.09,.09,h,12),M(c),-2.6+i*.32,4.77+h/2,Z0+.3));
 [[-3.9,0xd9c2a8],[-3.3,0xc9a08f]].forEach(([x,c])=>{add(new THREE.CylinderGeometry(.18,.14,.35,14),M(c),x,4.95,Z0+.3);for(let i=0;i<6;i++){const l=add(new THREE.SphereGeometry(.1,8,6),M(0x5f7a45),x+(Math.random()-.5)*.25,5.25+Math.random()*.3,Z0+.3+(Math.random()-.5)*.2,{cast:false});l.scale.set(.6,2,.6)}});
 add(new THREE.BoxGeometry(.6,.08,.3),M(0x9a8a55),-1.6,4.82,Z0+.3);
 // framed picture (photo of the real frame) with dried arch above
 const frameMat=fr?M(0xffffff,{map:(()=>{const t=new THREE.Texture(fr);t.needsUpdate=true;t.encoding=THREE.sRGBEncoding;return t})()}):black;
 add(new THREE.BoxGeometry(1.6,1.5,.1),black,1.3,4.7,Z0+.06);
 add(new THREE.PlaneGeometry(1.45,1.35),frameMat,1.3,4.7,Z0+.115,{cast:false});
 // lower-right shelf with coffee equipment
 add(new THREE.BoxGeometry(3.9,.14,.65),black,2.5,3.25,Z0+.34);
 const steel=M(0xc4c4c4,{metalness:.8,roughness:.3});
 add(new THREE.BoxGeometry(.85,.75,.55),steel,1.1,3.7,Z0+.35);add(new THREE.BoxGeometry(.7,.12,.5),M(0x777777,{metalness:.7,roughness:.35}),1.1,4.13,Z0+.35);
 add(new THREE.CylinderGeometry(.13,.16,.55,14),M(0x333333),1.9,3.6,Z0+.35);add(new THREE.ConeGeometry(.14,.2,14),steel,1.9,3.98,Z0+.35);
 add(new THREE.CylinderGeometry(.18,.22,.5,16),M(0x1e1e1e),2.6,3.57,Z0+.35);
 add(new THREE.BoxGeometry(.5,.75,.45),M(0x222222),3.3,3.7,Z0+.35);
 [3.85,4.15].forEach(x=>add(new THREE.CylinderGeometry(.1,.09,.18,12),M(0xc9a6a0),x,3.41,Z0+.35));
 // back table and right stand
 add(new THREE.BoxGeometry(5,1.4,1),satin,-2.2,1.7,Z0+.55);add(new THREE.BoxGeometry(5.1,.08,1.08),satin,-2.2,2.44,Z0+.55);
 add(new THREE.BoxGeometry(.6,2.4,.6),black,.7,1.2,Z0+1.1);
 add(new THREE.BoxGeometry(2.9,1.3,.9),satin,3.4,.65,Z0+.5);
 // moka pots + coffee bag
 [2.1,2.6].forEach(x=>{add(new THREE.CylinderGeometry(.16,.2,.35,8),steel,x,1.48,Z0+.6);add(new THREE.CylinderGeometry(.2,.16,.3,8),steel,x,1.8,Z0+.6)});
 add(new THREE.BoxGeometry(.55,.75,.3),M(0xd8a8a0),4.2,1.68,Z0+.55);
 // flowers
 const gerbera=(x,y,z,petal,sc=1,tilt=.35)=>{const g=new THREE.Group();const pm=M(petal,{roughness:.9,side:THREE.DoubleSide});
  for(let i=0;i<18;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),pm);const a=i/18*Math.PI*2;p.scale.set(2.4,.9,.2);p.position.set(Math.cos(a)*.27,Math.sin(a)*.27,0);p.rotation.z=a;g.add(p)}
  const c=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.08,16),M(0xe8c23a));c.rotation.x=Math.PI/2;c.position.z=.03;g.add(c);
  g.scale.setScalar(sc);g.position.set(x,y,z);g.rotation.x=-tilt;scene.add(g);
  add(new THREE.CylinderGeometry(.02,.02,.6*sc,6),M(0x5d7a3e),x,y-.35*sc,z-.05,{cast:false});
  for(let i=0;i<4;i++){const l=add(new THREE.SphereGeometry(.12,8,6),M(0x5f7d42),x+(Math.random()-.5)*.6*sc,y-.35*sc,z+(Math.random()-.5)*.3,{cast:false});l.scale.set(2,.4,1)}};
 gerbera(-.6,3.05,Z0+.75,0xf1a7bd,1.25);gerbera(-1.5,2.85,Z0+.8,0xf6eedd,.9);gerbera(.2,2.9,Z0+1.0,0xf4d9a8,.8);gerbera(-2.2,2.8,Z0+.7,0xf3e7c8,.75);
 gerbera(3.1,2.05,Z0+.75,0xef9fb7,1.2);gerbera(3.9,2.0,Z0+.6,0xf6eedd,.85);gerbera(2.6,1.95,Z0+.9,0xf4d9a8,.7);
 for(let i=0;i<14;i++){const l=add(new THREE.SphereGeometry(.12,8,6),M(0x6e8a4a),2.4+Math.random()*2.2,1.55+Math.random()*.5,Z0+.5+Math.random()*.4,{cast:false});l.scale.set(.6,2.2,.6);l.rotation.z=(Math.random()-.5)}
 // front counter with register, card machine and price sign
 add(new THREE.BoxGeometry(4.4,1.9,1.3),black,-2.6,.95,-1.3);add(new THREE.BoxGeometry(4.5,.08,1.38),satin,-2.6,1.94,-1.3);
 const scr=add(new THREE.BoxGeometry(1.1,.75,.08),M(0x2a2a2a),-1.9,2.55,-1.4,{rx:-.25});add(new THREE.BoxGeometry(.12,.45,.12),black,-1.9,2.15,-1.35);
 add(new THREE.BoxGeometry(.32,.5,.12),M(0x303030),-3.9,2.25,-1.1,{rx:-.3});
 add(new THREE.CylinderGeometry(.03,.03,1.5,8),black,-2.8,2.7,-1.5);
 const price=ctex(256,128,(g,w,h)=>{g.fillStyle='#1a1a1a';g.fillRect(0,0,w,h);g.fillStyle='#f3ede2';g.fillRect(14,14,w-28,h-28);g.fillStyle='#111';g.font='bold 64px Arial';g.textAlign='center';g.fillText('00.00',w/2,h/2+22)});
 add(new THREE.BoxGeometry(.9,.45,.06),M(0xffffff,{map:price}),-2.8,3.55,-1.48,{cast:false});
 [-3.3,-1.1,-.75].forEach((x,i)=>add(new THREE.CylinderGeometry(.12,.1,.2,12),M([0xe8d5cf,0xc9a6a0,0xf3ede2][i]),x,2.08,-1.6));
 // tables and chunky chairs (as in the maquette)
 const chairShape=new THREE.Shape([[0,0],[.75,0],[.75,.95],[.2,.95],[.2,1.45],[.3,1.7],[.2,1.95],[.24,2.35],[0,2.35]].map(p=>new THREE.Vector2(...p)));
 const chairGeo=new THREE.ExtrudeGeometry(chairShape,{depth:.62,bevelEnabled:false});chairGeo.translate(-.375,0,-.31);
 const chair=(x,z,face)=>{const m=add(chairGeo,black,x,0,z,{cast:true});m.rotation.y=face};
 const table=(x,z)=>{add(new THREE.CylinderGeometry(.78,.78,.16,32),black,x,1.42,z);add(new THREE.CylinderGeometry(.42,.48,1.36,20),black,x,.68,z);
  add(new THREE.CylinderGeometry(.22,.22,.03,20),M(0xd8b8b0),x+.18,1.52,z+.1,{cast:false});add(new THREE.CylinderGeometry(.14,.11,.2,16),M(0xd8b8b0),x+.18,1.64,z+.1);
  add(new THREE.CylinderGeometry(.12,.12,.01,16),M(0x4a2a1a),x+.18,1.745,z+.1,{cast:false});
  for(let i=0;i<6;i++)add(new THREE.SphereGeometry(.07,8,6),M(i%2?0xf2efd6:0xe9e2b4),x-.2+Math.cos(i)*.1,1.56,z-.1+Math.sin(i)*.1,{cast:false});
  chair(x-1.15,z,Math.PI/2);chair(x+1.15,z,-Math.PI/2)};
 table(-2.7,1.1);table(2.6,.5);table(-1.4,3.7);table(2.2,3.8);
 // dried garland spilling over the front top edge and down the left side (instanced leaves)
 const leafGeo=new THREE.SphereGeometry(.12,7,5);leafGeo.scale(.32,2.4,.14);
 const cols=[0x8f8650,0x7c8a5a,0x6b6a40,0xc4ad6a,0x9aa275,0x5f6e45,0xb8a36a];
 const N=1500,leaves=new THREE.InstancedMesh(leafGeo,M(0xffffff,{roughness:.9}),N);const dm=new THREE.Object3D(),col=new THREE.Color();
 for(let i=0;i<N;i++){let x,y,z;const r=Math.random();
  if(r<.62){const t=Math.random();x=-W/2-.3+t*(W*.85);y=H+.25+Math.sin(t*Math.PI)*.5-Math.random()*Math.random()*2.4*(1-Math.abs(t-.45));z=D/2-.6+Math.random()*1.4}
  else if(r<.86){const t=Math.random();x=-W/2+.2+Math.random()*.7;y=H-t*5.2;z=D/2-.5-Math.random()*1.6}
  else{const t=Math.random();x=W/2-.25-Math.random()*.4;y=6.2+Math.random()*.9;z=-2.6+(Math.random()-.5)*2}
  dm.position.set(x,y,z);dm.rotation.set(Math.random()*1.4-.7,Math.random()*3,Math.random()*2-1);dm.updateMatrix();leaves.setMatrixAt(i,dm.matrix);leaves.setColorAt(i,col.setHex(cols[i%7]).convertSRGBToLinear())}
 leaves.castShadow=true;scene.add(leaves);
 // a few dried stems
 for(let i=0;i<16;i++){const t=i/15;add(new THREE.CylinderGeometry(.015,.015,3,4),M(0x8a7a48),-W/2+t*W*.85,H+.2,D/2-.2,{cast:false,rz:Math.PI/2+(Math.random()-.5)*.6,ry:(Math.random()-.5)})}
 // light
 scene.add(new THREE.HemisphereLight(0xfff6e8,0x2a241e,.55));scene.add(new THREE.AmbientLight(0xffffff,.12));
 const key=new THREE.DirectionalLight(0xfff0da,1.0);key.position.set(4,9,14);key.castShadow=true;key.shadow.mapSize.set(1536,1536);
 Object.assign(key.shadow.camera,{left:-9,right:9,top:10,bottom:-6,near:1,far:40});key.shadow.bias=-.0006;scene.add(key);
 const fill=new THREE.PointLight(0xffe2b8,.5,20,2);fill.position.set(0,6,2);scene.add(fill);
 // camera + controls
 const controls=new THREE.OrbitControls(cam,cv);controls.target.set(0,3.4,0);controls.enableDamping=true;controls.minDistance=8;controls.maxDistance=30;
 controls.maxPolarAngle=Math.PI*.5;controls.minAzimuthAngle=-1.25;controls.maxAzimuthAngle=1.25;controls.enablePan=false;
 const views={front:[0,5.2,20],left:[13,5.5,13],top:[0,19,8]};
 let spin=!reduce,t0=performance.now(),goal=null;
 const setView=k=>{goal=new THREE.Vector3(...views[k]);['front','left','top'].forEach(v=>$('v-'+v).setAttribute('aria-pressed',v===k))};
 cam.position.set(...views.front);
 ['front','left','top'].forEach(k=>$('v-'+k).onclick=()=>{setView(k);spin=false;$('v-spin').setAttribute('aria-pressed','false')});
 $('v-spin').onclick=()=>{spin=!spin;$('v-spin').setAttribute('aria-pressed',spin);goal=null;t0=performance.now()};
 $('v-spin').setAttribute('aria-pressed',spin);
 controls.addEventListener('start',()=>{spin=false;goal=null;$('v-spin').setAttribute('aria-pressed','false')});
 const fit=()=>{const r=cv.parentElement.getBoundingClientRect();renderer.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.fov=r.width<r.height?50:36;cam.updateProjectionMatrix()};
 const ro=new ResizeObserver(fit);ro.observe(cv.parentElement);fit();
 let visible=true;const io=new IntersectionObserver(e=>visible=e[0].isIntersecting);io.observe(cv);
 const loop=now=>{requestAnimationFrame(loop);if(!visible)return;
  if(spin){const a=Math.sin((now-t0)/4500)*.7,r=20;cam.position.set(Math.sin(a)*r,5.2+Math.sin((now-t0)/3200)*.8,Math.cos(a)*r)}
  else if(goal){cam.position.lerp(goal,.08);if(cam.position.distanceTo(goal)<.05)goal=null}
  controls.update();renderer.render(scene,cam)};
 const l=$('load3d');if(l)l.remove();requestAnimationFrame(loop);window.__three_ready=true;
 });
}
(document.fonts?document.fonts.load('15px Amiri'):Promise.resolve()).catch(()=>{}).then(()=>{try{build3D()}catch(e){console.error(e);const l=$('load3d');if(l)l.textContent='تعذّر عرض المجسّم'}});
}
