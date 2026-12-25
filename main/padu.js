/* Benda pejal: watak tak boleh tembus objek dalam dunia 3D. Berjalan sendiri untuk semua game EK.dunia.
   Setiap objek dalam g.grp jadi halangan ikut bentuk sebenarnya, termasuk yang bergerak.
   Kecuali: o.tembus=1 (objek dan anaknya), benda rendah boleh dilangkah, dan EK.dunia({padu:0}) untuk tutup terus.
   o.padu=[{x,z,r}] beri bulatan siap (pokok dan batu dalam alam.js). o.padu=r beri satu bulatan yang ikut objek. */
{
const RND=/Sphere|Icosa|Dodeca|Octa|Cylinder|Cone|Lathe|Capsule/,LGK=.48,KPL=1.5;
EK.padu=(g,{Y,T,jr=.4})=>{
const A=new T.Vector3(),B=new T.Vector3(),M=new T.Matrix4(),I=new T.Matrix4();let L=[],tl=0,bil=new WeakSet(),dk=new Map();
const kotakG=q=>{q.boundingBox||q.computeBoundingBox();return q.boundingBox};
/* jejak objek atas lantai: pusat, dua paksi, separuh ukuran, julat tinggi */
const jejak=(m,b,o)=>{const e=m.elements,hx=(b.max.x-b.min.x)/2,hy=(b.max.y-b.min.y)/2,hz=(b.max.z-b.min.z)/2;A.set((b.max.x+b.min.x)/2,(b.max.y+b.min.y)/2,(b.max.z+b.min.z)/2).applyMatrix4(m);
const v=[[e[0]*hx,e[2]*hx,e[1]*hx],[e[4]*hy,e[6]*hy,e[5]*hy],[e[8]*hz,e[10]*hz,e[9]*hz]];let u=v[0],l=0;for(const q of v){const n=q[0]*q[0]+q[1]*q[1];if(n>l){l=n;u=q}}l=Math.sqrt(l)||1;const ux=l>1e-6?u[0]/l:1,uz=l>1e-6?u[1]/l:0;let a=0,c=0,h=0;for(const q of v){a+=Math.abs(q[0]*ux+q[1]*uz);c+=Math.abs(-q[0]*uz+q[1]*ux);h+=Math.abs(q[2])}
o.x=A.x;o.z=A.z;o.ux=ux;o.uz=uz;o.a=a;o.b=c;o.y0=A.y-h;o.y1=A.y+h;o.cy=A.y;o.h=h;return o};
/* tapis: yang rendah boleh dilangkah, yang tinggi boleh dilalui bawahnya */
const kena=(o,y)=>o.y1>y+LGK&&o.y0<y+KPL;
const semak=(o,y)=>{o.k=1;if(o.bul){/* bola: ambil lebar pada paras badan */const t=Math.max(y+.3,Math.min(y+KPL,o.cy)),d=Math.min(1,Math.abs(t-o.cy)/(o.h||1));o.k=o.bola?Math.sqrt(1-d*d):1}return o.k>.05};
const bahan=m=>{const q=Array.isArray(m)?m[0]:m;return q&&q.visible!==false&&!q.isShaderMaterial&&!q.isMeshBasicMaterial&&!q.isSpriteMaterial&&q.depthWrite!==false&&(q.opacity??1)>.3};
let awal=1;const imbas=P=>{if(awal){awal=0;g.grp.updateMatrixWorld(true)}const S=[],y=Y(P.x,P.z),n=o=>{if(!o.visible||o.tembus||o.isBw)return;
if(typeof o.padu=='number'){const e=o.matrixWorld.elements,r=o.padu*Math.hypot(e[0],e[2]);if(r>.12&&Math.hypot(e[12]-P.x,e[14]-P.z)<5+r)S.push({m:o,r});return}
if(o.padu){for(const c of o.padu)if(Math.hypot(c.x-P.x,c.z-P.z)<4+c.r)S.push(c._o=c._o||{m:o,x:c.x,z:c.z,r:c.r,tp:1});return}
if(o.legs&&o.arms){const e=o.matrixWorld.elements;if(Math.hypot(e[12]-P.x,e[14]-P.z)<6)S.push({m:o,r:.36*Math.hypot(e[0],e[2])});return}
if(o.isInstancedMesh){if(bahan(o.material)&&o.geometry){const c=o.userData.pd=o.userData.pd||(()=>{o.updateWorldMatrix(true,false);const R=[],b=kotakG(o.geometry),rd=RND.test(o.geometry.type);for(let i=0;i<o.count&&R.length<900;i++){o.getMatrixAt(i,M);I.multiplyMatrices(o.matrixWorld,M);const q=jejak(I,b,{m:o,tp:1,bul:rd,bola:/Sphere|hedron/.test(o.geometry.type)});if(q.y1-q.y0>.3&&q.a<9&&q.b<9)R.push(q)}return R})();for(const q of c)if(Math.hypot(q.x-P.x,q.z-P.z)<4+Math.max(q.a,q.b)&&kena(q,y))S.push(q)}}
else if(o.isMesh&&!o.isSkinnedMesh&&o.geometry&&bahan(o.material)){const b=kotakG(o.geometry),q=jejak(o.matrixWorld,b,{});const w=Math.max(q.a,q.b);if(Math.hypot(q.x-P.x,q.z-P.z)<4.5+w&&(q.a<11||q.b<1.2)&&kena(q,y-.4)){const t=o.geometry.type,r=RND.test(t);if(t=='TorusGeometry'){if(q.y1-q.y0>1.6)for(const s of[-1,1])S.push({m:o,g:b,tor:s})}else S.push({m:o,g:b,bul:r,bola:/Sphere|hedron/.test(t)})}}
for(const c of o.children)n(c)};
for(const c of g.grp.children)n(c);
/* baru muncul di tempat watak berdiri: biar watak keluar dulu */
for(const o of S){const k=o.tp?o:o.m;if(!L.some(q=>(q.tp?q:q.m)==k)&&dalam(o,P))bil.add(k)}L=S};
const ukur=o=>{if(o.r!=null){if(!o.tp){const e=o.m.matrixWorld.elements;o.x=e[12];o.z=e[14];o.y=e[13]}return 1}if(!o.tp){jejak(o.m.matrixWorld,o.g,o);if(o.tor){const s=o.tor*(o.a-.12);o.x+=o.ux*s;o.z+=o.uz*s;o.a=.2;o.b=Math.max(.2,o.b)}}return 1};
/* jarak dari tepi objek ke titik, dan arah tolak */
const N={d:0,x:0,z:0};
const jarak=(o,p)=>{const dx=p.x-o.x,dz=p.z-o.z;if(o.r!=null){const l=Math.hypot(dx,dz)||1e-4;N.d=l-o.r;N.x=dx/l;N.z=dz/l;return N.d}const k=o.k||1;let u=dx*o.ux+dz*o.uz,v=-dx*o.uz+dz*o.ux,a=Math.max(.02,o.a*k-.03),b=Math.max(.02,o.b*k-.03);if(o.bul&&Math.abs(a-b)<.35*Math.max(a,b)){const l=Math.hypot(dx,dz)||1e-4;N.d=l-(a+b)/2;N.x=dx/l;N.z=dz/l;return N.d}if(o.bul){a*=.88;b*=.88}
const cu=Math.max(-a,Math.min(a,u)),cv=Math.max(-b,Math.min(b,v)),eu=u-cu,ev=v-cv,l=Math.hypot(eu,ev);let nu,nv;if(l>1e-5){N.d=l;nu=eu/l;nv=ev/l}else{const pu=a-Math.abs(u),pv=b-Math.abs(v);if(pu<pv){N.d=-pu;nu=Math.sign(u)||1;nv=0}else{N.d=-pv;nv=Math.sign(v)||1;nu=0}}N.x=nu*o.ux-nv*o.uz;N.z=nu*o.uz+nv*o.ux;return N.d};
const dalam=(o,P)=>{ukur(o);if(o.r==null){const y=Y(P.x,P.z);if(!kena(o,y)||!semak(o,y))return 0}return jarak(o,P)<jr-.12};
const ada=o=>{for(let q=o;q;q=q.parent){if(q==g.grp)return 1;if(!q.visible||q.isBw||q.tembus)return 0}return 0};
return{baru(){L=[];tl=0;bil=new WeakSet();dk.clear();awal=1},get L(){return L},ukur,
/* tolak watak keluar dari objek; ab: titik tuju jalan sendiri (objek di situ tak menghalang) */
tolak(P,dt,ab){if((tl-=dt)<0){tl=.4;imbas(P)}const y=P.y0??Y(P.x,P.z);dk.clear();let n=0;for(let k=0;k<3;k++){let ub=0;for(const o of L){if(!k){o.x_=0;if(!ada(o.m)||(ukur(o),o.r==null&&(!kena(o,y)||!semak(o,y)))||o.r!=null&&!o.tp&&Math.abs((o.y||0)-y)>2){o.x_=1;continue}}if(o.x_)continue;const id=o.tp?o:o.m,d=jarak(o,P);if(!k&&d<jr+.4)dk.set(o.m,d);if(d>=jr){if(d>jr+.05)bil.delete(id);continue}if(bil.has(id))continue;if(ab&&jarak(o,ab)<jr)continue;jarak(o,P);const s=Math.min(jr-d,k?1:.6);P.x+=N.x*s;P.z+=N.z*s;ub=n=1}if(!ub)break}return n},
/* objek q sedang bersentuh dengan watak? */
sentuh(q){for(const m of dk.keys())for(let o=m;o&&o!=g.grp;o=o.parent)if(o==q)return 1;return 0}}};
}
