// 3D effects. Menu, year and email form stay in script.js.
(()=>{const q=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bar=document.createElement('div');bar.id='progress';document.body.append(bar);
addEventListener('scroll',()=>{bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`},{passive:true});
// hero parallax
const visual=q('.hero-visual'),stage=document.createElement('div');stage.className='stage';
[...visual.children].filter(c=>!c.classList.contains('visual-glow')).forEach(c=>stage.append(c));visual.append(stage);
if(!calm){
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;stage.style.transform=`rotateY(${(e.clientX/innerWidth-.5)*24}deg) rotateX(${-(e.clientY/innerHeight-.5)*18}deg)`});
all('.service-card,.product-card,.contact-panel').forEach(c=>{const g=document.createElement('span');g.className='glare';c.append(g);c.classList.add('tilt');const k=c.classList.contains('contact-panel')?3:12;
c.onpointermove=e=>{if(e.pointerType==='touch')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`perspective(900px) rotateY(${(x-.5)*k}deg) rotateX(${(.5-y)*k}deg)`;c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%')};
c.onpointerleave=()=>c.style.transform=''})}
// 3D background
(()=>{if(!window.THREE)return;let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch{return}
const T=THREE,S=new T.Scene(),C=new T.PerspectiveCamera(55,1,.1,100);C.position.z=14;
R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.domElement.id='space';document.body.prepend(R.domElement);
const n=innerWidth<700?500:1300,pos=[],col=[],c=new T.Color();
for(let i=0;i<n;i++){pos.push((Math.random()-.5)*40,(Math.random()-.5)*40,(Math.random()-.5)*24);c.set(Math.random()<.5?0x4cc9ff:0xa88bff);col.push(c.r,c.g,c.b)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
const stars=new T.Points(g,new T.PointsMaterial({size:.08,vertexColors:true,transparent:true,opacity:.85}));S.add(stars);
const shape=(geo,color,x,y,z)=>{const m=new T.Mesh(geo,new T.MeshBasicMaterial({color,wireframe:true,transparent:true,opacity:.22}));m.position.set(x,y,z);S.add(m);return m};
const shapes=[shape(new T.IcosahedronGeometry(3,1),0x4cc9ff,7,0,-2),shape(new T.TorusKnotGeometry(1.6,.45,90,12),0xa88bff,-9,-9,-3),shape(new T.OctahedronGeometry(2.2),0xff8fd0,8,-17,-4),shape(new T.TorusGeometry(2.4,.6,12,48),0x4cc9ff,-7,-26,-3)];
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const draw=()=>R.render(S,C);
const size=()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();draw()};addEventListener('resize',size);size();
if(calm)return;
(function loop(t=0){requestAnimationFrame(loop);const p=scrollY/(document.documentElement.scrollHeight-innerHeight||1);
C.position.x+=(mx*2.5-C.position.x)*.04;C.position.y+=(-p*26-my*1.5-C.position.y)*.06;
shapes.forEach((m,i)=>{m.rotation.x=t*.00012*(i+1)*.7;m.rotation.y=t*.0002});stars.rotation.y=t*.000025;draw()})()})();
})();
