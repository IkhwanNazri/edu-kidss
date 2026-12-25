/* enjin 3D kongsi: satu kanvas, satu renderer, dipindah ke skrin yang aktif */
EK.w3=(()=>{
const {$,S,wait,calm}=EK;let T,RL,rd,cur=null,raf=0,last=0,lib,tws=[],bits=[];
const cv=document.createElement('canvas');cv.id='gl';
const LIB='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';
const load=()=>lib=lib||(async()=>{if(!window.THREE)await new Promise((r,j)=>{const s=document.createElement('script');s.src=LIB;s.onload=r;s.onerror=j;document.head.append(s)});T=W.T=window.THREE;rd=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});rd.setPixelRatio(Math.min(1.6,devicePixelRatio||1));rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }','vec3 CustomToneMapping(vec3 c){c*=toneMappingExposure;float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24,n=1.-d*d/(p+d-.76);c*=n/p;float g=1.-1./(.15*(p-n)+1.);return mix(c,vec3(n),g);}');rd.toneMapping=T.CustomToneMapping;rd.toneMappingExposure=.78;W.R=RL=EK.real(W);await Promise.race([Promise.all([document.fonts.load('800 40px "Baloo 2"'),document.fonts.load('700 40px "Noto Naskh Arabic"','ب')]),wait(2500)]).catch(()=>{})})().catch(e=>{lib=null;throw e});
const mat={};const m=(c,o)=>{const k=c+(o?JSON.stringify(o):'');return mat[k]=mat[k]||RL.mk(c,o)};
const me=(g,c,x=0,y=0,z=0,p,sh=1)=>{const o=new T.Mesh(g,typeof c=='string'?m(c):c);o.position.set(x,y,z);o.castShadow=!!sh;o.receiveShadow=true;p&&p.add(o);return o};
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n=14)=>new T.CylinderGeometry(a,b,h,n),sph=(r,a=18,b=14)=>new T.SphereGeometry(r,a,b),cap=(r,l)=>new T.CapsuleGeometry(r,l,5,14),cone=(r,h,n=14)=>new T.ConeGeometry(r,h,n);
const rbox=(w,h,d,r=.18)=>{const s=new T.Shape(),x=w/2-r,y=h/2-r;s.absarc(x,y,r,0,Math.PI/2);s.absarc(-x,y,r,Math.PI/2,Math.PI);s.absarc(-x,-y,r,Math.PI,Math.PI*1.5);s.absarc(x,-y,r,Math.PI*1.5,Math.PI*2);const q=Math.max(.01,d-r*1.2),g=new T.ExtrudeGeometry(s,{depth:q,bevelEnabled:true,bevelSize:r*.45,bevelThickness:r*.6,bevelSegments:2,curveSegments:4});g.translate(0,0,-q/2);return g};
const flat=(s,d=.2,b=.05)=>{const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:14});g.translate(0,0,-d/2);return g};
const poly=(...p)=>{const s=new T.Shape();p.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));return s};
const star=(r=1,n=5,k=.5)=>poly(...Array.from({length:n*2},(_,i)=>{const a=i/n*Math.PI+Math.PI/2,q=i%2?r*k:r;return[Math.cos(a)*q,Math.sin(a)*q]}));
const heart=(r=1)=>{const s=new T.Shape();s.moveTo(0,-r);s.bezierCurveTo(-1.7*r,.1*r,-1*r,1.3*r,0,.45*r);s.bezierCurveTo(1*r,1.3*r,1.7*r,.1*r,0,-r);return s};
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const skyTex=(a,b)=>tex(4,256,g=>{const l=g.createLinearGradient(0,40,0,140);l.addColorStop(0,a);l.addColorStop(1,b);g.fillStyle=l;g.fillRect(0,0,4,256)});
const inst=(g,c,list,p,sh=1)=>{const o=new T.InstancedMesh(g,typeof c=='string'?m(c):c,list.length),d=new T.Object3D();list.forEach(([x,y,z,s=1,ry=0,sy=s],i)=>{d.position.set(x,y,z);d.rotation.y=ry;d.scale.set(s,sy,s);d.updateMatrix();o.setMatrixAt(i,d.matrix)});o.castShadow=!!sh;o.receiveShadow=true;o.frustumCulled=false;p.add(o);return o};
/* papan teks menghadap +z */
const plate=(t,w,h,{bg='#fff',c='#12352f',px=96,f='"Baloo 2"',sz=.62}={})=>new T.Mesh(new T.PlaneGeometry(w,h),RL.print(tex(Math.round(w*px),Math.round(h*px),g=>{const W=w*px,H=h*px;g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';let s=H*sz;g.font=`800 ${s}px ${f},sans-serif`;const k=g.measureText(t).width;if(k>W*.88){s*=W*.88/k;g.font=`800 ${s}px ${f},sans-serif`}g.fillText(t,W/2,H*.54)})));
/* orang chibi: gaya = cap tudung songkok botak sanggul keriting tocang */
const person=({skin='#f7c493',shirt='#f0483e',pants='#2b5f9e',style='cap',hc='#2a1a16',pack=0})=>{const g=new T.Group(),k=style=='tudung';g.legs=[-1,1].map(s=>{const l=new T.Group();l.position.set(s*.2,.62,0);me(cap(.15,.3),m(pants,{k:'cloth'}),0,-.22,0,l);me(rbox(.27,.18,.42,.07),'#fff3cf',0,-.52,.05,l);g.add(l);return l});
shirt=m(shirt,{k:'cloth'});if(style=='tudung'||style=='songkok')hc=m(hc,{k:'cloth'});const b=new T.Group();g.b=b;g.add(b);me(cap(.36,.36),shirt,0,1,0,b);if(k)me(cyl(.36,.58,.6),shirt,0,.68,0,b);
const h=new T.Group();h.position.y=1.86;b.add(h);g.h=h;me(sph(k?.58:.56,24,18),k?hc:skin,0,0,0,h);const hair=(l=1.45,r=-.42)=>{const c=me(new T.SphereGeometry(.6,24,14,0,6.29,0,l),hc,0,.04,-.05,h);c.rotation.x=r};
if(k){const f=me(sph(.47,20,16),skin,0,-.02,.18,h,0);f.scale.set(.97,1,.9);me(sph(.5,18,12),hc,0,-.45,-.05,h).scale.set(1,.55,.95)}else for(const s of[-1,1])me(sph(.12),skin,s*.55,-.05,0,h);
if(style=='cap'){hair(1.45,-.32);me(new T.SphereGeometry(.625,24,12,0,6.29,0,1.05),m('#ffcf3f',{k:'cloth'}),0,.09,-.03,h).rotation.x=-.1;me(cyl(.42,.42,.06,20),m('#ffcf3f',{k:'cloth'}),0,.33,.42,h)}
if(style=='songkok'){hair(1.3,-.5);me(cyl(.49,.55,.46,24),hc,0,.45,-.03,h)}
if(style=='botak')for(const s of[-1,1])me(sph(.2),hc,s*.5,.12,-.15,h).scale.set(.7,1.2,1.3);
if(style=='sanggul'){hair(1.5,-.5);me(sph(.24),hc,0,.6,-.25,h);me(sph(.035,8,6),'#f0483e',0,.18,.55,h,0)}
if(style=='keriting')for(let i=0;i<26;i++){const y=1-i/26*1.15,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.4,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>.35&&y<.55)continue;me(sph(.2,10,8),hc,x*.5,y*.5+.06,z*.5-.04,h)}
if(style=='tocang'){hair(1.4,-.35);for(const s of[-1,1]){me(sph(.09),'#f0483e',s*.56,.12,-.08,h);const t=me(cap(.15,.32),hc,s*.72,-.12,-.08,h);t.rotation.z=s*.35}}
const zf=k?.6:.53;for(const s of[-1,1]){me(sph(.07,10,8),'#12352f',s*.19,.02,zf,h,0);me(sph(.022,6,5),new T.MeshBasicMaterial({color:'#fff'}),s*.19+.025,.05,zf+.058,h,0);const c=me(sph(.075,10,8),'#f58f7c',s*.33,-.13,zf-.09,h,0);c.scale.z=.35}
if(style=='songkok'||style=='botak'){for(const s of[-1,1]){const e=me(cap(.025,.12),'#8a8078',s*.19,.17,zf+.01,h,0);e.rotation.z=1.57+s*.2}}
if(style=='songkok')me(cap(.04,.16),'#8a8078',0,-.11,zf+.02,h,0).rotation.z=1.57;
g.mo=me(new T.TorusGeometry(.1,.024,6,14,Math.PI),'#8c2f24',0,-.15,zf-.005,h,0);g.mood=x=>{g.mo.rotation.z=x=='s'?0:Math.PI;g.mo.position.y=x=='s'?-.27:-.15;g.mo.scale.setScalar(x=='h'?1.45:1)};g.mood('');
if(pack){me(rbox(.6,.62,.3,.12),m('#2fb0a6',{k:'cloth'}),0,1.04,-.4,b);me(rbox(.36,.24,.12,.06),'#ffcf3f',0,.93,-.58,b)}
g.arms=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.42,1.26,0);me(cap(.12,.32),shirt,0,-.2,0,a);me(sph(.13,10,8),skin,0,-.46,0,a);a.rotation.z=s*.3;b.add(a);return a});return g};
const hero=(k=S.kid,pack=0)=>person(k?{style:'tudung',shirt:'#8a4fd0',pants:'#4f2b86',hc:'#a976e6',pack}:{pack});
/* bilik: langit, cahaya, awan */
const room=(a,b,o={})=>{const sc=new T.Scene();const hm=new T.HemisphereLight('#fff',o.gnd||'#d9c08a',.35);sc.add(hm);const s=o.sh||9,sun=new T.DirectionalLight('#fff3d6',2.2);sun.position.set(6,14,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:50});sun.shadow.bias=-.0015;sun.shadow.normalBias=.03;sc.add(sun,sun.target);const sky=new T.Mesh(new T.SphereGeometry(150,20,16),new T.MeshBasicMaterial({side:T.BackSide,map:RL.sky(a,b,o.cov),depthWrite:false,toneMapped:false,fog:false}));sc.add(sky);RL.light(sc,sun,hm,rd,b,o.gnd||'#8a7a5a',a);return sc};
const cloud=(p,x,y,z)=>{const c=new T.Group();c.position.set(x,y,z);p.add(c);return c};
const palm=(p,x,z,s=1,y=0)=>{const g=new T.Group();let q=0;for(let i=0;i<7;i++){const t=me(cyl(.075-.004*i,.1-.005*i,.27,9),'#a77a4a',q,.13+i*.25,0,g);t.rotation.z=-.03*i;q+=.012*i}RL.fronds([[q,1.86,0,1]],g);for(let i=0;i<3;i++)me(sph(.085,10,8),'#6b3d1b',q+Math.cos(i*2)*.12,1.72,Math.sin(i*2)*.12,g);g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);return g};
const tree=(p,x,z,s=1,y=0,c='#3f9f4a')=>{const g=new T.Group();me(cyl(.07,.13,.95,9),'#7a4a28',0,.45,0,g);const b=me(cyl(.03,.05,.5,7),'#7a4a28',.16,.85,0,g);b.rotation.z=-.7;RL.leaves([[0,1.25,0,.5,0,.46],[.3,1.42,.12,.34],[-.3,1.2,.08,.33],[.02,1.62,-.05,.32]],c,g,30);g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=x*2;p.add(g);return g};
/* gerakan */
const tw=(d,f)=>new Promise(r=>tws.push({t:0,d:calm?Math.min(d,.12):d,f,r}));
const eo=k=>1-(1-k)**3,back=k=>1+2.7*(k-1)**3+1.7*(k-1)**2;
const COL=['#ffcf3f','#f0483e','#ffffff','#2fb0a6','#8a4fd0','#ff8fb0'];
const burst=(p,n=18,v=4,s=.12)=>{if(!cur)return;for(let i=0;i<(calm?5:n);i++){const o=new T.Mesh(new T.IcosahedronGeometry(s,0),new T.MeshBasicMaterial({color:COL[i%6],toneMapped:false}));o.position.copy(p);cur.sc.add(o);bits.push({o,sc:cur.sc,v:new T.Vector3((Math.random()-.5)*v*2,Math.random()*v*1.6,(Math.random()-.5)*v*2),t:1})}};
const cheer=(g,n=2)=>tw(.42*n,k=>{const a=Math.abs(Math.sin(k*n*Math.PI));g.b.position.y=a*.7;g.legs.forEach(l=>l.position.y=.62+a*.7);g.arms.forEach((q,i)=>q.rotation.z=(i?1:-1)*(.3+a*2.4))});
const sad=g=>{g.mood('s');return tw(.9,k=>{g.h.rotation.y=Math.sin(k*Math.PI*4)*.35;if(k==1)g.mood('')})};
/* sentuh */
const rc=()=>W._r=W._r||new T.Raycaster();
const hit=(e,list)=>{const r=cv.getBoundingClientRect(),v=new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);cur.sc.updateMatrixWorld();cur.cam.updateMatrixWorld();rc().setFromCamera(v,cur.cam);return rc().intersectObjects(list.filter(o=>o.visible),true)[0]};
const own=(o,key)=>{while(o){if(o.userData[key]!==undefined)return o;o=o.parent}};
const proj=v=>{const p=v.clone().project(cur.cam);return[(p.x+1)/2*cv.clientWidth,(1-p.y)/2*cv.clientHeight]};
for(const n of['down','move','up','cancel'])cv.addEventListener('pointer'+n,e=>{if(n=='down'){e.preventDefault();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}if(!cur)return;const h=cur.h||{},f=h['onpointer'+n]||(n=='cancel'&&h.onpointerup);f&&f(e)});
/* seret lawan ketuk */
const touch=(tap,drag,end)=>{let s=null;return{onpointerdown(e){s={x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,d:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}},onpointermove(e){if(!s)return;const dx=e.clientX-s.px,dy=e.clientY-s.py;s.d=Math.max(s.d,Math.hypot(e.clientX-s.x,e.clientY-s.y));s.px=e.clientX;s.py=e.clientY;if(s.d>7&&drag)drag(dx,dy,e.clientX-s.x)},onpointerup(e){if(!s)return;const q=s;s=null;if(q.d<=7&&e.type!='pointercancel')tap&&tap(e);else end&&end(q.px-q.x)}}};
/* bingkai: jarak kamera supaya jejari R muat dalam ruang antara pad atas dan bawah */
const frame=(cam,R,top,bot,Rw=R)=>{const w=cv.clientWidth,h=cv.clientHeight,t=Math.tan(cam.fov*Math.PI/360),ah=Math.max(120,h-top-bot);cam.aspect=w/h;cam.setViewOffset(w,h,0,(bot-top)/2,w,h);cam.updateProjectionMatrix();return Math.max(R*h/ah,Rw*h/w)/t};
const size=()=>{if(!cur||!rd)return;const p=cv.parentElement,w=p.clientWidth,h=p.clientHeight;if(!w)return;rd.setSize(w,h,false);cur.size&&cur.size(w,h)};
const step=dt=>{if(W.jeda){if(W.jeda==1)return;W.jeda--}RL&&RL.tick(dt);for(const t of tws.slice()){t.t+=dt;const k=Math.min(1,t.t/t.d);t.f(k);if(k>=1){tws.splice(tws.indexOf(t),1);t.r()}}for(let i=bits.length;i--;){const b=bits[i];b.t-=dt*1.1;b.v.y-=11*dt;b.o.position.addScaledVector(b.v,dt);b.o.scale.setScalar(Math.max(.01,b.t));if(b.t<=0){b.sc.remove(b.o);b.o.geometry.dispose();b.o.material.dispose();bits.splice(i,1)}}cur&&cur.tick(dt)};
let qa=0,qn=0,ql=0,low=0;const dim=()=>low&&cur&&cur.sc.traverse(l=>{if(l.isLight)l.castShadow=false});const adapt=d=>{if(d>.4||W.fast)return;qa+=d;if(++qn<45)return;const f=qa/qn;qa=qn=0;if(f>.034&&ql<3){ql++;rd.setPixelRatio([1.6,1.15,.85,.7][ql]*Math.min(1,devicePixelRatio||1));if(ql==3){low=1;dim()}size()}};
const loop=()=>{cancelAnimationFrame(raf);last=performance.now();const f=n=>{if(!cur)return;raf=requestAnimationFrame(f);const raw=(n-last)/1000,dt=Math.min(.06,raw);last=n;adapt(raw);if(W.fast){for(let i=0;i<4;i++)step(.05);return}step(dt);cur&&rd.render(cur.sc,cur.cam)};raf=requestAnimationFrame(f)};
const open=async(id,st)=>{const my=W.tok=(W.tok||0)+1;try{if(!T)$(id).classList.add('load');await load();if(my!=W.tok)return false;if(!st.sc){await st.init();if(my!=W.tok)return false}$(id).prepend(cv);rd.shadowMap.autoUpdate=true;cur=st;dim();size();loop();$(id).classList.remove('load');return true}catch(e){$(id).classList.remove('load');if(my!=W.tok)return false;console.error(e);if(id!='home')EK.sheet('<h2>Dunia 3D tak dapat dibuka</h2><p>Semak internet, kemudian cuba lagi.</p><div class="row"><button class="alt" id="eb">Menu</button><button class="go" id="er">Cuba lagi</button></div>',{eb:()=>EK.show('home'),er:()=>EK.show(id)});return false}};
const close=()=>{W.tok=(W.tok||0)+1;cur=null;cancelAnimationFrame(raf);tws=[];bits.forEach(b=>b.sc.remove(b.o));bits=[]};
addEventListener('resize',size);
const W={jeda:0,adapt:d=>adapt(d),go2:()=>cur&&loop(),load,m,me,box,cyl,sph,cap,cone,rbox,flat,poly,star,heart,tex,skyTex,inst,plate,person,hero,room,cloud,palm,tree,tw,eo,back,burst,cheer,sad,hit,own,proj,touch,frame,open,close,cv,step,stop(){cancelAnimationFrame(raf)},render(){cur&&rd.render(cur.sc,cur.cam)},get rd(){return rd},get cur(){return cur}};
return W})();
