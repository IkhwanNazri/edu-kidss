/* Haiwan bergambar (2.5D): gambar dibengkokkan atas jaring, menghadap kamera, kena cahaya matahari dan ada bayang.
   Harimau, gajah, zirafah. Duduk bila diam, berjalan bila kumpulannya bergerak.
   Tambah haiwan baru: letak gambar dalam gambar.js dan satu set ukuran dalam HB (semua dalam piksel gambar asal).
   EK.hwn(nama,1) beri model 3D lama. */
{
const W=EK.w3,TAU=Math.PI*2,ss=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
const seg=(y,p)=>{if(y<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(y<=p[i][0])return lerp(p[i-1][1],p[i][1],(y-p[i-1][0])/(p[i][0]-p[i-1][0]));return p[p.length-1][1]};
/* kaki: p pangkal, t tapak, c tengah langkah, f fasa, y mula/habis ikut, k tapak kekal rata, b(x,y) kawasan. ptg: kaki jauh yang dipotong [x0,y0,x1,y1, letak x,y, nombor kaki] */
const kr=(b,n)=>(x,y)=>{const s=lerp(75,12,ss(400,640,y)),c=b.map(q=>ss(-s,s,x-(q.length?seg(y,q):q)));return n==0?1-c[0]:c[n-1]*(1-(c[n]||0))};
const bh=[[[300,740],[560,662],[650,600],[750,575]],930,[[420,1120],[560,1166],[640,1175],[700,1232],[810,1300]]];
const HB={
harimau:{tg:2.75,
 j:{g:'hj',W:1774,H:887,ax:900,ay:808,nx:60,ny:30,sk:1.385,mata:[[1430,172,50,48],[1581,182,33,42]],kl:'#f7e8da',LK:250,ang:62,tp:[655,745],
  kaki:[{p:[600,370],t:[395,806],c:500,f:0,y:[330,610],b:(x,y)=>kr(bh,0)(x,y)*(1-ss(0,.05,ss(590,120,x)*ss(30,-30,y-(400+(520-x)*.72)))),k:1},{p:[770,500],t:[815,800],c:745,f:.5,y:[520,640],b:kr(bh,1),k:1,z:-1},{p:[1090,520],t:[1085,806],c:1080,f:.75,y:[540,650],b:kr(bh,2),k:1,z:-1},{p:[1240,420],t:[1490,814],c:1365,f:.25,y:[400,620],b:kr(bh,3),k:1}],
  ekor:(x,y)=>ss(590,120,x)*ss(30,-30,y-(400+(520-x)*.72)),kpl:(x,y)=>ss(1090,1290,x+(420-y)*.25)*ss(560,360,y),kp:[1230,330]},
 d:{g:'hd',W:1185,H:1327,ax:700,ay:1290,nx:32,ny:38,mata:[[588,295,69,63],[832,285,60,60]],kl:'#f7e8da',kp:[700,620],ep:[265,1080],nf:[1150,600],
  kpl:(x,y)=>ss(690,500,y)*ss(300,320,x+(y<560?100:0)),ekor:(x,y)=>y>560?ss(1090,720,y)*ss(12,-12,x-seg(y,[[560,330],[780,300],[840,232],[930,215],[1000,244],[1080,262]])):0,mu:(x,y)=>ss(570,640,x)*ss(880,800,x)}},
gajah:{tg:3.3,
 j:{g:'gj',W:1536,H:1024,S:1366,ax:680,ay:985,nx:44,ny:30,sk:1.0,mata:[[930,283,68,64],[1155,246,42,60]],kl:'#a3a3b0',LK:200,ang:55,tp:[860,930],
  kaki:[{p:[390,640],t:[255,950],c:330,f:0,y:[600,820],b:(x,y)=>ss(520,440,x),k:1},{p:[800,630],t:[1030,930],c:900,f:.25,y:[610,820],b:(x,y)=>ss(640,740,x),k:0},{p:[540,740],t:[555,925],c:555,f:.5,k:1},{p:[745,730],t:[755,985],c:735,f:.75,k:1}],
  ptg:[[419,698,656,956,4,1028,2],[586,682,846,1016,249,1028,3]],
  ekor:(x,y)=>ss(310,140,x)*ss(720,680,y)*ss(400,440,y),kpl:(x,y)=>ss(600,780,x)*ss(700,520,y),kp:[860,430],tmb:(x,y,t)=>x<740&&y<600?(740-x)*.05*(1+Math.sin(t*3))*ss(600,430,y)*ss(330,420,x+60):0},
 d:{g:'gd',W:1312,H:1199,ax:680,ay:1160,nx:32,ny:30,mata:[[604,338,79,72],[889,307,56,70]],kl:'#a3a3b0',kp:[700,690],ep:[285,900],nf:[1050,560],
  kpl:(x,y)=>ss(770,650,y)*(x<300?ss(6,-6,y-(650+(x-200)*.45)):1),ekor:(x,y)=>ss(300,255,x)*ss(905,860,y)*ss(-6,6,y-(650+(x-200)*.45)),tmb:(x,y,t)=>{const k=1+Math.sin(t*2.6);return x<440&&y<735?(440-x)*.055*k*(x<300?ss(6,-6,y-(650+(x-200)*.45)):1):x>950&&y<690?-(x-950)*.04*k:0}}},
zirafah:{tg:4.35,
 j:{g:'zj',W:1000,H:887,S:1279,ax:470,ay:852,nx:36,ny:32,sk:1.08,mata:[[754,182,39,37],[857,159,25,34]],kl:'#f6dfae',LK:190,ang:60,tp:[760,810],
  kaki:[{p:[390,540],t:[230,832],c:330,f:0,y:[500,680],b:(x,y)=>ss(440,380,x)*ss(300,330,x+(y-470)),k:1},{p:[545,540],t:[508,843],c:530,f:.25,y:[520,690],b:(x,y)=>ss(430,480,x),k:1},{p:[445,560],t:[442,820],c:460,f:.5,k:1},{p:[622,560],t:[765,800],c:650,f:.75,k:0}],
  ptg:[[339,533,503,854,4,891,2],[572,470,836,854,176,891,3]],
  ekor:(x,y)=>ss(350,210,x)*ss(545,500,y),kpl:(x,y)=>ss(480,250,y)*ss(480,560,x),kp:[600,430]},
 d:{g:'zd',W:620,H:887,ax:325,ay:855,nx:24,ny:34,mata:[[270,223,41,40],[402,188,33,36]],kl:'#f6dfae',kp:[335,590],ep:[145,680],nf:[760,420],
  kpl:(x,y)=>ss(610,360,y),ekor:(x,y)=>y>560?ss(168,120,x)*ss(715,690,y):0}},
/* lon: bergerak dengan melompat, setinggi lon. Kalau ada j tanpa kaki, gambar itu dipakai semasa di udara */
katak:{tg:2.0,lon:1.5,
 d:{g:'kd',W:1312,H:1199,ax:655,ay:1145,nx:24,ny:24,mata:[[487,259,110,102],[892,199,92,99]],kl:'#8ccb28',kp:[690,620],ep:[0,0],nf:[1000,520],kpl:(x,y)=>ss(660,540,y),ekor:()=>0},
 j:{g:'kj',W:1536,H:1024,ax:770,ay:900,nx:24,ny:16,sk:.86,mata:[[609,194,98,84],[933,123,77,74]],kl:'#8ccb28',kp:[790,480],ep:[0,0],nf:[1e4,9999],kpl:(x,y)=>x>480&&x<1090?ss(540,440,y):0,ekor:()=>0,tmb:(x,y,t)=>x<480||x>1090?Math.sin(t*16+y*.004)*9:0}},
arnab:{tg:3.1,lon:1.15,d:{g:'ad',W:660,H:1024,ax:400,ay:1005,nx:20,ny:30,mata:[[271,426,43,47],[465,402,47,45]],kl:'#f3ece8',kp:[380,630],ep:[0,0],nf:[880,430],kpl:(x,y)=>ss(660,560,y),ekor:()=>0,tmb:(x,y,t)=>y<330?Math.sin(t*2.3+(x>330?1.4:0))*(330-y)*.085:0}},
belalang:{tg:1.9,lon:1.7,d:{g:'bd',W:1190,H:1024,ax:600,ay:965,nx:28,ny:24,mata:[[838,355,80,79],[1057,311,43,69]],kl:'#a5d62e',kp:[800,560],ep:[0,0],nf:[5e3,4999],kpl:(x,y)=>ss(690,800,x)*ss(620,520,y),ekor:()=>0,tmb:(x,y,t)=>y<215&&x>560?Math.sin(t*4+(x>900?1:0))*(215-y)*.16:0}},
kucing:{tg:2.5,j:{g:'cj',W:1536,H:1024,S:1359,ax:760,ay:968,nx:44,ny:30,sk:1,mata:[[1062,302,65,55],[1238,279,42,49]],kl:'#f3e6dc',LK:220,ang:60,tp:[860,920],
  kaki:[{p:[480,560],t:[325,930],c:390,f:0,y:[560,760],b:(x,y)=>ss(660,540,x),k:1},{p:[930,600],t:[1240,890],c:1100,f:.25,y:[600,800],b:(x,y)=>ss(820,930,x),k:0},{p:[640,700],t:[690,930],c:660,f:.5,k:1},{p:[895,730],t:[885,950],c:890,f:.75,k:1}],
  ptg:[[514,662,791,989,4,1028,2],[779,694,996,1009,289,1028,3]],ekor:(x,y)=>ss(510,300,x)*ss(585,490,y),kpl:(x,y)=>ss(770,900,x)*ss(570,440,y),kp:[960,480]}}};
EK.muatGb=(k,f)=>{const im=new Image();im.onload=()=>f(im);im.src='data:image/webp;base64,'+EK.gb[k]};
const kosong=()=>{const T=W.T,c=document.createElement('canvas');c.width=c.height=4;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
/* satu kepingan: titik, berat, tekstur, bentuk timbul untuk cahaya */
const siapkan=I=>{if(I.L)return;const S=I.S||I.H,L=I.L=[],uv=[],ix=[];
const jr=(x0,y0,x1,y1,sx,sy,nx,ny,kn)=>{const b=L.length;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,x=lerp(x0,x1,u),y=lerp(y0,y1,v);uv.push((sx+(x1-x0)*u)/I.W,1-(sy+(y1-y0)*v)/S);const o={x,y,h:0,e:0,z:0};if(kn!=null){o.l=I.kaki.map((_,n)=>n==kn?1:0);o.f=I.kaki[kn].k*ss(I.tp[0],I.tp[1],y);o.z=-.17+kn*.035}else{o.h=I.kpl(x,y);o.e=I.ekor(x,y);if(I.kaki){o.l=I.kaki.map(q=>q.b?q.b(x,y)*ss(q.y[0],q.y[1],y):0);let f=0,z=0,w=0;I.kaki.forEach((q,n)=>{f+=o.l[n]*q.k;w+=o.l[n];z+=o.l[n]*(q.z||1)});o.f=(w>.001?f/w:0)*ss(I.tp[0],I.tp[1],y);o.z=I.ptg?0:z*.06}else{o.n=ss(I.nf[0],I.nf[1],y);o.c=o.n*(1-o.h);o.m=I.mu?I.mu(x,y):0}}L.push(o)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=b+j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}};
for(const[a,b,c,d,x,y,n]of I.ptg||[])jr(a,b,c,d,x,y,6,8,n);jr(0,0,I.W,I.H,0,0,I.nx,I.ny);
I.uv=new Float32Array(uv);I.ix=ix;I.nm=new Float32Array(L.length*3);for(let i=2;i<I.nm.length;i+=3)I.nm[i]=1;I.vn=1;I.tx=[kosong(),kosong()];
EK.muatGb(I.g,im=>{I.tx.forEach((t,n)=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=im.width;c.height=im.height;x.drawImage(im,0,0);if(n){x.scale(im.width/I.W,im.width/I.W);for(const[p,q,r,s]of I.mata){x.save();x.translate(p,q);x.scale(r,s);const g=x.createRadialGradient(0,0,.9,0,0,1.06);g.addColorStop(0,I.kl);g.addColorStop(1,I.kl+'00');x.fillStyle=g;x.beginPath();x.arc(0,0,1.06,0,TAU);x.fill();x.restore();x.strokeStyle='#2d1c18';x.lineCap='round';x.lineWidth=r*.17;x.beginPath();x.ellipse(p,q,r*.8,s*.55,0,.3,Math.PI-.3);x.stroke()}}t.image=c;t.dispose();t.needsUpdate=true});
/* normal daripada siluet yang dikaburkan: tepi melengkung keluar, tengah rata */
const w=96,h=Math.round(96*S/I.W),c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});c.width=w;c.height=h;x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data;let a=new Float32Array(w*h);for(let i=0;i<a.length;i++)a[i]=d[i*4+3]/255;for(let r=0;r<3;r++){const b=new Float32Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let s=0;for(let v=-3;v<=3;v++)s+=(a[j*w+Math.min(w-1,Math.max(0,i+v))]+a[Math.min(h-1,Math.max(0,j+v))*w+i]);b[j*w+i]=s/14}a=b}
const at=(i,j)=>a[Math.min(h-1,Math.max(0,j))*w+Math.min(w-1,Math.max(0,i))];for(let i=0;i<L.length;i++){const p=Math.round(I.uv[i*2]*(w-1)),q=Math.round((1-I.uv[i*2+1])*(h-1));const nx=-(at(p+2,q)-at(p-2,q))*2.6,ny=(at(p,q+2)-at(p,q-2))*2.6,l=Math.hypot(nx,ny,1);I.nm[i*3]=nx/l;I.nm[i*3+1]=ny/l;I.nm[i*3+2]=1/l}I.vn++})};
/* mulut harimau: kecilkan jarak antara bibir atas (y 455) dan dagu (y 565) */
const dagu=(y,q)=>y<455?0:y<565?(y-455)*q:y<760?110*q*(1-ss(565,760,y)):0;
const v=()=>new W.T.Vector3();
EK.haiwan2d=k=>{const T=W.T,B=HB[k],kd=B.tg/(B.d||B.j).ay,kj=B.j?kd*B.j.sk:0;B.d&&siapkan(B.d);B.j&&siapkan(B.j);const g=new T.Group(),h=g.h=new T.Object3D();g.add(h);g.padu=.37*B.tg;
const buat=(I,s)=>{const ge=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(I.L.length*3),3);I.L.forEach((o,i)=>p.setXYZ(i,(o.x-I.ax)*s,(I.ay-o.y)*s,o.z));ge.setAttribute('position',p);ge.setAttribute('normal',new T.BufferAttribute(I.nm,3));ge.setAttribute('uv',new T.BufferAttribute(I.uv,2));ge.setIndex(I.ix);ge.computeBoundingSphere();ge.boundingSphere.radius*=1.15;ge.computeBoundingBox();const m=new T.Mesh(ge,new T.MeshLambertMaterial({map:I.tx[0],transparent:true,alphaTest:.2,side:T.DoubleSide,toneMapped:false}));m.material.color.setScalar(EK.HWcahaya||1.12);m.castShadow=true;m.renderOrder=1;g.add(m);return{m,L:I.L,t:I.tx,I,p,s,vn:0}};
const J=B.j&&buat(B.j,kj),D=B.d?buat(B.d,kd):J,OS=D==J||!J?[D]:[D,J],SATU=B.j&&B.j.LK?B.j.LK/.62*kj:1;if(J&&D!=J)J.m.visible=false;let jw=0,lh=0,sq=1;
let fs=0,jl=0,hala=1,vy=0,flip=1,lalu=null,akhir=0,lm=0,kl=1+Math.random()*3,mulut=1,t=Math.random()*9;const kini=v(),rp=v(),sk=v(),kn=v(),qt=new T.Quaternion(),q0=new T.Quaternion(),z3=v(),ek=new T.Euler(0,0,0,'YXZ');
g.buka=q=>{mulut=Math.min(1,Math.max(0,q))};
/* gerak: ukur laju dari kedudukan dunia, pilih jalan atau duduk */
const kira=()=>{const n=performance.now()/1000,d=n-akhir;if(d<.004)return;akhir=n;g.matrixWorld.decompose(kini,qt,sk);if(!lalu||d>.6){lalu=kini.clone();lm=0;return}rp.subVectors(kini,lalu);lalu.copy(kini);t+=d;vy=rp.y/d;const dst=Math.hypot(rp.x,rp.z),laju=dst/d;lm=!g.beku&&laju>.12&&laju<14?Math.min(.5,lm+d):Math.max(0,lm-d*2.2);jl=lm>.24?1:lm<.05?0:jl;jw+=(jl-jw)*Math.min(1,d*8);if(jl){fs=B.lon?(fs+d*2)%1:(fs+dst/(SATU*sk.y||1))%1;const x=rp.dot(kn)/d;if(Math.abs(x)>.12)hala=x>0?1:-1}flip+=Math.max(-d*11,Math.min(d*11,hala-flip));if((kl-=d)<0)kl=2+Math.random()*3;const c=kl<.13?1:0;for(const o of OS){o.m.material.map=o.t[c];if(o.vn!=o.I.vn){o.vn=o.I.vn;o.m.geometry.attributes.normal.needsUpdate=true}}if(B.lon){if(!jl)fs=0;const u=fs>.32?(fs-.32)/.68:0,ud=u>0||Math.abs(vy)>1.1;lh=u>0?Math.sin(u*Math.PI)*B.lon:0;sq=jl&&!u?1-Math.sin(fs/.32*Math.PI)*.2:u>0&&u<.5?1.06:1;if(J){D.m.visible=!ud;J.m.visible=ud}}else if(D!=J){D.m.visible=!jl;J.m.visible=!!jl}};
/* papan menghadap kamera, rebah sedikit bila kamera tinggi; putaran sendiri (g.rotation.y) jadi pusingan kad */
const S=v();const papan=function(f){T.Object3D.prototype.updateMatrixWorld.call(this,f);const c=W.cur&&W.cur.cam;if(!c)return;kn.set(1,0,0).applyQuaternion(c.quaternion);g.matrixWorld.decompose(kini,qt,sk);const cd=Math.asin(Math.max(-1,Math.min(1,z3.set(0,0,1).applyQuaternion(c.quaternion).y))),yaw=Math.atan2(-kn.z,kn.x);S.copy(sk);kini.y+=lh*sk.y;S.y*=sq;const p=Math.cos(g.rotation.y)*(B.lon||J&&this==J.m?flip:1);S.x*=Math.abs(p)<.1?(p<0?-.1:.1):p;this.matrixWorld.compose(kini,q0.setFromEuler(ek.set(-Math.max(0,cd)*.6,yaw,0)),S)};
/* bayang: papan dipusing ke arah matahari supaya bayangnya penuh */
const Mb=new T.Matrix4(),bayang=function(r,o,c,sc){z3.set(0,0,1).transformDirection(sc.matrixWorld);S.setFromMatrixScale(this.matrixWorld);S.x*=(B.lon||J&&this==J.m)&&flip<0?-1:1;Mb.compose(kini.setFromMatrixPosition(this.matrixWorld),q0.setFromEuler(ek.set(0,Math.atan2(z3.x,z3.z),0)),S);o.modelViewMatrix.multiplyMatrices(sc.matrixWorldInverse,Mb)};
for(const{m}of OS){m.updateMatrixWorld=papan;m.onBeforeShadow=bayang}const u0=g.updateMatrixWorld;g.updateMatrixWorld=function(f){u0.call(this,f);kira()};
const duduk=O=>()=>{const{I,L,p,s:k}=O,a=Math.sin(t*1.1)*.03+h.rotation.z,c=Math.cos(a),s=Math.sin(a),n=Math.sin(t*2.2),e=Math.sin(t*2.6)*.13+.03,ec=Math.cos(e),es=Math.sin(e),tk=h.rotation.y*I.W*.075,tt=(1-mulut)*.8,[kx,ky]=I.kp,[ex,ey]=I.ep,nk=I.H*.003;for(let i=0;i<L.length;i++){const o=L[i];let x=o.x,y=o.y;if(tt&&o.m)y-=dagu(o.y,tt)*o.m;if(I.tmb)x+=I.tmb(o.x,o.y,t);x+=(x-kx)*.014*n*o.c;y-=n*nk*o.n;if(o.h){const dx=x-kx,dy=y-ky;x+=(dx*c-dy*s-dx+tk)*o.h;y+=(dx*s+dy*c-dy)*o.h}if(o.e){const dx=x-ex,dy=y-ey;x+=(dx*ec-dy*es-dx)*o.e;y+=(dx*es+dy*ec-dy)*o.e}p.setXYZ(i,(x-I.ax)*k,(I.ay-y)*k,0)}p.needsUpdate=true};
const jalan=O=>()=>{const{I,L,p,s:k}=O,bob=Math.sin(fs*TAU*2)*7*jw,ek2=I.H*.054,K=I.kaki.map(q=>{let a=(fs+q.f)%1,fx,fy=q.t[1];if(a<.62)fx=q.c+I.LK*(.5-a/.62);else{a=(a-.62)/.38;fx=q.c+I.LK*(-.5+ss(0,1,a));fy-=Math.sin(a*Math.PI)*I.ang}if(D==J){fx=lerp(q.t[0],fx,jw);fy=lerp(q.t[1],fy,jw)}const rx=q.t[0]-q.p[0],ry=q.t[1]-q.p[1],tx=fx-q.p[0],ty=fy-q.p[1],d=rx*rx+ry*ry;return[(rx*tx+ry*ty)/d,(rx*ty-ry*tx)/d,fx-q.t[0],fy-q.t[1]]}),a=Math.sin(fs*TAU*2+.8)*.035*jw+Math.sin(t*1.3)*.025*(1-jw)+h.rotation.z,c=Math.cos(a),s=Math.sin(a),[kx,ky]=I.kp;for(let i=0;i<L.length;i++){const o=L[i],X=o.x,Z=o.y;let x=X,y=Z,tot=0;for(let n=0;n<4;n++){const w=o.l[n];if(w<.001)continue;tot+=w;const q=I.kaki[n].p,m=K[n],dx=X-q[0],dy=Z-q[1];x+=(lerp(q[0]+dx*m[0]-dy*m[1],X+m[2],o.f)-X)*w;y+=(lerp(q[1]+dx*m[1]+dy*m[0],Z+m[3],o.f)-Z)*w}y+=bob*(1-Math.min(1,tot));if(I.tmb)x+=I.tmb(X,Z,t);if(o.e){const u=o.e;y+=Math.sin(t*3.2-u*2.6)*ek2*u*u;x+=Math.cos(t*2.3-u*2)*ek2*.3*u}if(o.h){const dx=x-kx,dy=y-ky;x+=(dx*c-dy*s-dx)*o.h;y+=(dx*s+dy*c-dy)*o.h}p.setXYZ(i,(x-I.ax)*k,(I.ay-y)*k,o.z)}p.needsUpdate=true};
for(const o of OS)o.m.onBeforeRender=o.I.kaki?jalan(o):duduk(o);
return g};
const asal=EK.haiwan;EK.haiwan=(A,k,lama)=>HB[k]&&!lama?EK.haiwan2d(k):asal(A,k);EK.ada2d=k=>!!HB[k];
}
