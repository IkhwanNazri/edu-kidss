/* Alat kongsi game bermisi (Panjat Gaung, Kemas Kandang, Asing Najis, Nilai Murni; satu() juga dipakai Wira Bomba) */
{
const {shuf}=EK,W=EK.w3,PI=Math.PI;
/* cantum mesh warna rata jadi satu lukisan */
EK.satu=g=>{const T=W.T;g.updateMatrixWorld(true);const iv=g.matrixWorld.clone().invert(),P=[],N=[],C=[],bg=[];g.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&m.material.color&&!m.material.map&&!m.material.isMeshBasicMaterial&&!m.material.transparent&&m.visible)bg.push(m)});for(const m of bg){const q=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(iv.clone().multiply(m.matrixWorld)),k=m.material.color;P.push(q.attributes.position.array);N.push(q.attributes.normal.array);const n=q.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);C.push(a);m.removeFromParent()}const jn=L=>{const o=new Float32Array(L.reduce((a,l)=>a+l.length,0));let i=0;for(const l of L){o.set(l,i);i+=l.length}return new T.BufferAttribute(o,3)};const q=new T.BufferGeometry();q.setAttribute('position',jn(P));q.setAttribute('normal',jn(N));q.setAttribute('color',jn(C));const m=new T.Mesh(q,EK.S3().K.C('bmV',()=>EK.S3().K.phy({color:'#fff',vertexColors:true,roughness:.36,clearcoat:.6})));m.castShadow=m.receiveShadow=true;g.add(m);return g};
/* anjing dan babi: watak comel, h kepala, ek ekor */
const mataH=(A,h,y,z,sz)=>{const e=A.mata(sz);e.position.set(0,y,z);h.add(e)};
EK.anjing=(k='#c98a4e')=>{const{T,A,s,c}=EK.S3(),g=new T.Group(),B=new T.Group(),p='#fff3e0';g.add(B);s(.42,k,B,0,.62,-.1,.85,.82,1.25);s(.3,p,B,0,.54,.16,.85,.8,.9);g.kk=[];for(const x of[-1,1])for(const z of[-.42,.22]){const l=new T.Group();l.position.set(x*.22,.42,z);c(.09,.1,.4,k,l,0,-.2,0);s(.12,p,l,0,-.36,.04,1,.6,1.2);B.add(l);g.kk.push(l)}
const h=g.h=new T.Group();h.position.set(0,1.02,.42);B.add(h);s(.36,k,h,0,0,0,1,.95,.95);s(.2,p,h,0,-.1,.27,1,.8,1);s(.075,'#2a1a22',h,0,-.02,.45,1.2,.8,.8);for(const x of[-1,1]){const t=s(.17,'#7a4a28',h,x*.34,.02,-.02,.55,1.5,.8);t.rotation.z=x*.3}s(.09,'#ff6f91',h,0,-.24,.36,.8,.35,1.1);mataH(A,h,.08,.31,.085);
const e=g.ek=new T.Group();e.position.set(0,.82,-.58);c(.04,.09,.5,k,e,0,.2,-.08).rotation.x=-.4;B.add(e);const kl=new T.Mesh(new T.TorusGeometry(.24,.05,8,24),EK.S3().M('#ff3b4e'));kl.position.set(0,.8,.28);kl.rotation.x=PI/2-.5;B.add(kl);g.B=B;g.padu=.55;return g};
EK.babi=()=>{const{T,A,s,c,kn}=EK.S3(),g=new T.Group(),B=new T.Group(),k='#ffb3c1',k2='#ff8fa6';g.add(B);s(.52,k,B,0,.62,-.12,.95,.88,1.2);g.kk=[];for(const x of[-1,1])for(const z of[-.45,.25]){const l=new T.Group();l.position.set(x*.27,.32,z);c(.11,.1,.32,k,l,0,-.14,0);c(.105,.105,.08,'#7a4a55',l,0,-.28,0);B.add(l);g.kk.push(l)}
const h=g.h=new T.Group();h.position.set(0,.86,.52);B.add(h);s(.38,k,h,0,0,0,1,.95,.85);const m=c(.17,.18,.16,k2,h,0,-.08,.36);m.rotation.x=PI/2;for(const x of[-1,1]){s(.04,'#7a3a4a',h,x*.07,-.08,.445,.8,1.2,.4);const t=kn(.14,.26,k2,h,x*.25,.33,.02);t.rotation.set(.5,0,-x*.35)}mataH(A,h,.1,.28,.08);
const e=g.ek=new T.Group();e.position.set(0,.8,-.72);const t=new T.Mesh(new T.TorusGeometry(.1,.03,8,20,5),EK.S3().M(k2));t.rotation.y=PI/2;e.add(t);B.add(e);g.B=B;g.padu=.62;return g};
/* haiwan berjalan: pembungkus dengan ke() dan gaya(); k nama haiwan */
const SK={anjing:1.15,babi:1.15,kucing:1.15,ayam:1.05,arnab:1.05,kambing:1.35,lembu:1.65};
EK.ternak=(k,sc)=>{const{T,V}=EK.S3(),o=new T.Group(),q=k=='anjing'?EK.anjing():k=='babi'?EK.babi():EK.hwn(k);sc=sc||SK[k]||1.2;q.scale.multiplyScalar(sc);o.add(q);o.q=q;o.k=k;V.blob(1.1*sc,.9*sc,o);let f=Math.random()*6;q.traverse(m=>{if(m.isMesh)m.castShadow=true});const y0=q.position.y;
o.gaya=(d,v=0)=>{f+=d*(3+v*2.4);const w=Math.min(1,v/2);if(q.kk)q.kk.forEach((l,i)=>l.rotation.x=Math.sin(f+(i%3?PI:0))*.7*w);q.position.y=y0+Math.abs(Math.sin(f))*.1*w;if(q.ek)q.ek.rotation.z=Math.sin(f*2.2)*.4;if(q.h&&q.kk)q.h.rotation.z=Math.sin(f*.5)*.06;if(q.tick)q.tick(f*.4)};
o.ke=(x,z,v,d)=>{const dx=x-o.position.x,dz=z-o.position.z,l=Math.hypot(dx,dz),m=Math.min(l,v*d);if(l>.03){o.position.x+=dx/l*m;o.position.z+=dz/l*m;let e=Math.atan2(dx,dz)-o.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));o.rotation.y+=e*Math.min(1,d*8)}o.gaya(d,l>.05?v:0);return l-m};return o};
/* merayau dalam kotak [x0,x1,z0,z1] sehingga o.henti */
EK.rayauK=(g,o,K4,v=1.1)=>{const R=()=>[K4[0]+Math.random()*(K4[1]-K4[0]),K4[2]+Math.random()*(K4[3]-K4[2])];let t=R(),w=Math.random()*2;return g.tiap(d=>{if(o.henti)return;if(w>0){w-=d;o.gaya(d,0);return}if(o.ke(t[0],t[1],v,d)<.1){t=R();w=.6+Math.random()*2.5}})};
/* pelbagai alat untuk satu misi */
EK.misi=(g,id,th,TH,N)=>{const S3=EK.S3(),{A,T,K,V,b,c}=S3,G=g.grp,H=g.hr,v3=(x,y,z)=>new T.Vector3(x,y,z);let sg=0;g.th=th;g.bintang(0,N);
const M={S3,G,H,v3,
siap(t,k){sg++;g.sorak(t,H.position.clone().setY(H.position.y+2.6));EK.cakap(k||(sg%2?'hebat':'betul'));g.skor+=Math.ceil(100/N);g.bintang(sg,N);g.gembira(2);return g.wait(1100)},
soal:(q,op,ok,sl)=>g.tanya(q,shuf(op),ok,{salah:()=>sl&&g._tnyT&&g._tnyT(sl)}),
dekat:L=>[...L].sort((a,z)=>g.wp(a).setY(0).distanceTo(H.position)-g.wp(z).setY(0).distanceTo(H.position))[0],
/* tamat misi: bintang ikut silap, buka misi seterusnya */
tamat(tj,ms,had=[2,5]){const bt=g.silap<had[0]?3:g.silap<had[1]?2:1;g.tuju=null;EK.lulus(id,th,bt,TH.length);g.tamat(tj,ms+(th<TH.length?` Misi ${th+1} dah buka: ${TH[th][0]}!`:' Semua misi dah siap!'),()=>th<TH.length?g.mulai(th+1):g.mula(),th<TH.length?'Misi seterusnya':'Pilih misi')},
/* bulatan atas tanah yang boleh dipergi */
zon(x,z,tk,{r=1.2,k='#2fd46a',y=.08}={}){const q=new T.Group(),m=new T.Mesh(new T.RingGeometry(r-.2,r,44),new T.MeshBasicMaterial({color:k,transparent:true,opacity:.9,toneMapped:false,depthWrite:false}));m.rotation.x=-PI/2;m.position.y=y;q.add(m);q.position.set(x,0,z);q.tembus=1;q.tk=tk;q.jr=1.7;g.kotak(q,r*1.8,1.6,r*1.8,.6);G.add(q);g.tiap((d,t)=>m.scale.setScalar(1+Math.sin(t*4)*.07));return q},
pergi:(o,dy=1.8)=>g.ketuk([o],{o,dy,s:.5}),
papan(t,x,y,z,{w,h=.6,bg='#7b4be0',p=G,ry=0,tiang=0}={}){w=w||Math.max(1.4,t.length*.32);const l=A.tulis(t,{w,h,p:.8,bg,r:.35});l.position.set(x,y,z);l.rotation.y=ry;p.add(l);if(tiang)c(.07,.07,y,'#b98a5a',p,x,y/2,z-.06);return l},
orang(o,x,z,t,s=1.12){const p=EK.org(o,s);p.position.set(x,0,z);G.add(p);if(t){const n=A.tulis(t,{w:Math.max(1.4,t.length*.3),h:.56,p:.8,bg:'#7b4be0',r:.45});n.position.y=3;p.add(n);p.n=n}g.tiap(d=>{if(!p.sb)p.gaya(d,0)});return p},
/* p mengekor pemain; pulang fungsi henti */
ikut(p,{j=1.5,sisi=0,v=7.5}={}){p.sb=1;p.henti=1;p.tembus=1;return g.tiap(d=>{const a=H.rotation.y,x=H.position.x-Math.sin(a)*j+Math.cos(a)*sisi,z=H.position.z-Math.cos(a)*j-Math.sin(a)*sisi,l=Math.hypot(x-p.position.x,z-p.position.z);if(l>.35)p.ke(x,z,Math.min(v,2+l*2.4),d);else p.gaya(d,0)})},
/* pokok keliling dan rumput. kosong(x,z)=true jika tak perlu rumput */
hutan({x=20,z0=-18,z1=20,rumput=360,kosong,r=[36,34]}={}){const L=[];for(let i=0;i<30;i++)L.push([(i-14.5)*1.9,z0-(i%3)*2.4,1.15+K.R()*.5]);for(let i=0;i<14;i++)for(const s of[-1,1])L.push([s*(x+(i%3)*2.2),z0+2+i*(z1-z0)/14,1.1+K.R()*.4]);for(let i=0;i<22;i++)L.push([(i-10.5)*2.2,z1+(i%2)*2.6,1.1+K.R()*.4]);const pk=EK.alam.pokok(L,p=>Math.abs(p[0])>x+.6||p[1]<z0-1||p[1]>z1+.6);G.add(pk);g.pkk.push(pk);const rp=[];for(let i=0;i<rumput;i++){const a=(K.R()-.5)*r[0],e=(z0+z1)/2+(K.R()-.5)*r[1];if(!kosong||!kosong(a,e))rp.push([a,e,.85])}if(rp.length)G.add(EK.alam.rumput(rp))},
bunyi(d=.2,f=1500,v=.09){EK.noise&&EK.noise(d,f,v)}};return M};
/* pilihan jawapan nombor: ok dan dua yang hampir */
EK.opsi=(n,l=[1,2,3,10])=>{const S=new Set([n]);let i=0;while(S.size<3&&i++<60){const d=l[Math.floor(Math.random()*l.length)]*(Math.random()<.5?-1:1);if(n+d>=0)S.add(n+d)}return shuf([...S]).map(String)};
}
