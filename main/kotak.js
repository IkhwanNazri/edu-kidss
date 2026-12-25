/* Watak gaya kotak (kepala segi empat bulat, rambut besar) ikut gambar rujukan Ikhwan. Rangka sama dengan watak.js: legs, b, h, arms[i].f.p, setMuka, mood.
   Dipanggil oleh WATAK bila pilihan gaya:'kotak'. A = {T,M,ms,cantum,gelap,ringan,MUKA} */
window.KOTAK=(A,o)=>{
const {T,M,ms,cantum,gelap,ringan,MUKA}=A,PI=Math.PI,V=(...p)=>new T.Vector3(...p),n=(a,m)=>ringan?m:a;
/* kotak bucu bulat; ubah(v) untuk tirus. Normal dikira daripada bentuk supaya licin */
const kb=(w,h,d,r,f,sg=n(14,8))=>{const g=new T.BoxGeometry(w,h,d,sg,sg,sg),p=g.attributes.position,q=g.attributes.normal,v=V(),c=V(),H=V(w/2-r,h/2-r,d/2-r),L=[w/2,h/2,d/2];
/* rapatkan garisan ke bucu supaya lengkung cukup bulat */const rp=(x,l)=>{const t=Math.abs(x)/l,k=.45,e=1-r/l;return Math.sign(x)*l*(t<k?t/k*e:e+(t-k)/(1-k)*(1-e))};
for(let i=0;i<p.count;i++){v.set(rp(p.getX(i),L[0]),rp(p.getY(i),L[1]),rp(p.getZ(i),L[2]));c.copy(v).clamp(H.clone().negate(),H);v.sub(c).normalize();q.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(r).add(c);f&&f(v);p.setXYZ(i,v.x,v.y,v.z)}
return g};
/* lok: tiub meruncing. P titik, a separuh lebar, b separuh tebal, N arah tebal (keluar dari kepala) */
const lok=(P,a,b,N,sg=n(40,22),rs=n(20,12))=>{const c=new T.CatmullRomCurve3(P.map(p=>V(...p))),X=[],I=[],ni=(L,t)=>{const x=t*(L.length-1),i=Math.min(L.length-2,Math.floor(x)),k=x-i,p=L[Math.max(0,i-1)],q=L[i],r=L[i+1],w=L[Math.min(L.length-1,i+2)];return Math.max(.004,.5*(2*q+(r-p)*k+(2*p-5*q+4*r-w)*k*k+(3*q-p-3*r+w)*k*k*k))};
for(let i=0;i<=sg;i++){const t=i/sg,p=c.getPoint(t),d=c.getTangent(t),nr=N?V(...N):V(p.x,p.y*.6,p.z+.12),s=V().crossVectors(d,nr).normalize(),u=V().crossVectors(s,d).normalize(),A1=ni(a,t),B1=ni(b,t);for(let j=0;j<=rs;j++){const q=j/rs*2*PI,cs=Math.cos(q),sn=Math.sin(q);const v=p.clone().addScaledVector(s,cs*A1).addScaledVector(u,sn*B1);X.push(v.x,v.y,v.z)}}
for(let i=0;i<sg;i++)for(let j=0;j<rs;j++){const k=i*(rs+1)+j;I.push(k,k+rs+1,k+1,k+1,k+rs+1,k+rs+2)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(X,3));g.setIndex(I);g.computeVertexNormals();
/* jahitan */const q=g.attributes.normal;for(let i=0;i<=sg;i++){const k=i*(rs+1),l=k+rs,v=V(q.getX(k)+q.getX(l),q.getY(k)+q.getY(l),q.getZ(k)+q.getZ(l)).normalize();q.setXYZ(k,v.x,v.y,v.z);q.setXYZ(l,v.x,v.y,v.z)}
g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(X.length/3*2),2));return g};
const plat=(L,d=.02,e=.008,ln)=>{const s=ln||new T.Shape(L.map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:n(4,2),curveSegments:n(12,8)});return g};
const bola=(r,a=n(32,20),b=n(24,14))=>new T.SphereGeometry(r,a,b),kap=(r,l)=>new T.CapsuleGeometry(r,l,n(10,5),n(20,12));
const g=new T.Group();g.o=o;const kl=M(o.kulit,'s'),rm=M(o.rc,'r'),bj=M(o.bc),sl=M(o.wc),bg=M(o.gc),ht=M('#2a272b','s'),tl=M(o.tali||'#262b5c');
/* ---- kaki ---- */
g.legs=[-1,1].map(s=>{const l=new T.Group();l.position.set(s*.175,.62,0);g.add(l);
ms(kb(.3,.7,.34,.1,v=>{const k=1+(.0-v.y)*.2;v.x=v.x*k+s*(.02-v.y*.07);v.z*=k}),sl,-s*.012,-.02,0,l);
ms(kb(.355,.13,.39,.045),sl,s*.034,-.335,0,l);
const sh=ms(kb(.36,.27,.52,.14,v=>{const k=Math.max(0,v.y)/.135;v.z-=k*.04;if(v.z>.04)v.y-=k*(v.z-.04)*.14}),M(o.kasut,'r'),s*.04,-.475,.075,l);
{const S=new T.Shape(),a=.185,z=.26,q=.13;S.absarc(a-q,z-q,q,0,PI/2);S.absarc(q-a,z-q,q,PI/2,PI);S.absarc(q-a,q-z,q,PI,PI*1.5);S.absarc(a-q,q-z,q,PI*1.5,PI*2);const e=plat(0,.05,.018,S);e.rotateX(PI/2);ms(e,M(gelap(o.kasut,.72),'r'),s*.04,-.552,.075,l)}
ms(lok([[-.13,-.39,.15],[0,-.342,.165],[.13,-.39,.15]],[.02,.028,.02],[.016,.022,.016],[0,.6,1],8,8),M(gelap(o.kasut,.75),'r'),s*.04,0,0,l);return l});
/* ---- badan ---- */
const b=g.b=new T.Group();g.add(b);
ms(kb(.54,.2,.36,.09),sl,0,.85,0,b);
ms(kb(.545,.52,.37,.13,v=>{const k=1-Math.max(0,v.y+.05)*.26;v.x*=k;v.z*=1-Math.max(0,v.y)*.3}),bj,0,1.17,0,b);
ms(kb(.57,.075,.39,.03),ht,0,.915,0,b);
for(const s of[-1,1])ms(kb(.045,.095,.03,.01),sl,s*.165,.915,.195,b);
/* kepala tali pinggang: bingkai */{const q=new T.Shape();q.absarc(.04,.02,.03,0,PI/2);q.absarc(-.04,.02,.03,PI/2,PI);q.absarc(-.04,-.02,.03,PI,PI*1.5);q.absarc(.04,-.02,.03,PI*1.5,PI*2);const h=new T.Path();h.moveTo(-.045,-.026);h.lineTo(.045,-.026);h.lineTo(.045,.026);h.lineTo(-.045,.026);q.holes.push(h);ms(plat(0,.014,.006,q),M('#b9b4b4','l'),0,.915,.2,b)}
ms(new T.CylinderGeometry(.115,.125,.2,n(28,16)),kl,0,1.44,0,b);
/* kolar */for(const s of[-1,1]){const k=ms(plat([[0,0],[.075,.085],[.165,.075],[.185,-.01],[.105,-.085]],.022,.014),bj,s*.004,1.375,.186,b);k.scale.x=s;k.rotation.set(-.42,s*.3,0)}
ms(new T.TorusGeometry(.135,.035,n(12,8),n(36,20)),bj,0,1.425,-.01,b).rotation.x=PI/2+.12;
/* tali leher */ms(plat([[-.047,.03],[.047,.03],[.03,-.045],[-.03,-.045]],.024,.01),tl,0,1.335,.196,b).rotation.x=-.12;
ms(plat([[-.03,0],[.03,0],[.068,-.29],[0,-.345],[-.068,-.29]],.016,.009),tl,0,1.29,.196,b).rotation.x=.012;
/* poket dan lencana */const pk=new T.Group();pk.position.set(.14,1.165,.186);pk.rotation.y=.1;b.add(pk);ms(plat([[-.055,.06],[.055,.06],[.055,-.045],[0,-.072],[-.055,-.045]],.012,.008),bj,0,0,0,pk);ms(plat([[-.033,.038],[.033,.038],[.033,-.024],[0,-.048],[-.033,-.024]],.006,.004),M('#2f4a94'),0,.0,.022,pk);ms(plat([[-.02,.014],[0,.004],[.02,.014],[.02,-.014],[0,-.026],[-.02,-.014]],.004,.002),M('#ffc93c'),0,.0,.031,pk);
/* beg */if(o.beg!='tiada'||o.begTetap){ms(kb(.62,.6,.26,.11),bg,0,1.13,-.31,b);ms(kb(.44,.27,.12,.05),M(gelap(o.gc,.88)),0,1.0,-.45,b);
for(const s of[-1,1]){ms(lok([[s*.22,1.4,-.24],[s*.222,1.45,-.03],[s*.225,1.34,.165],[s*.24,1.17,.2],[s*.26,1.0,.165],[s*.29,.92,-.02],[s*.27,.95,-.22]],[.05,.055,.055,.052,.042,.035,.035],[.024,.026,.026,.024,.02,.02,.02]),bg,0,0,0,b);
const k=ms(kb(.105,.075,.03,.014),M('#7d7b86','l'),s*.241,1.15,.222,b);k.rotation.y=s*.1;ms(kb(.066,.04,.03,.01),bg,s*.2415,1.15,.228,b).rotation.y=s*.1}}
/* ---- tangan ---- */
g.arms=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.3,1.31,0);a.rotation.z=s*.3;b.add(a);
/* lengan baju kembang dengan lipatan */ms(lok([[-s*.05,.05,0],[0,0,0],[s*.01,-.1,0],[s*.012,-.2,0]],[.075,.118,.132,.142],[.08,.122,.136,.146],[0,0,1]),bj,0,0,0,a);ms(new T.TorusGeometry(.126,.026,n(12,8),n(32,18)),bj,s*.012,-.2,0,a).rotation.x=PI/2;const tp=ms(new T.CircleGeometry(.13,n(28,18)),bj,s*.012,-.2,0,a);tp.rotation.x=PI/2;
ms(kap(.092,.12),kl,0,-.2,0,a);
const f=a.f=new T.Group();f.position.y=-.27;a.add(f);ms(lok([[0,.09,0],[0,.03,0],[0,-.08,0],[0,-.2,0],[0,-.31,0]],[.02,.088,.097,.108,.1],[.02,.088,.094,.098,.09],[0,0,1]),kl,0,0,0,f);
const p=new T.Group();p.position.y=-.24;f.add(p);a.p=new T.Group();a.p.position.y=-.27;f.add(a.p);ms(kb(.205,.2,.175,.085),kl,0,-.02,0,p);for(const[x,y,r]of[[s*.052,-.125,.05],[-s*.035,-.145,.053]]){ms(kap(r,.07),kl,x,y,.01,p).rotation.z=s*.05}const j=ms(kap(.05,.09),kl,-s*.115,-.035,.045,p);j.rotation.set(.1,0,-s*.42);return a});
/* ---- kepala ---- */
const h=g.h=new T.Group();h.position.y=1.86;b.add(h);
ms(kb(.76,.62,.66,.13,v=>{if(v.y<-.12)v.x*=1-(-.12-v.y)*.16}),kl,0,-.06,0,h);
for(const s of[-1,1]){const e=ms(bola(.125),kl,s*.44,-.12,-.03,h);e.scale.set(.86,.98,.62);const d=ms(bola(.07,16,10),M(gelap(o.kulit,.9),'s'),s*.455,-.12,.025,h);d.scale.set(.75,.9,.5)}
if(!A.TOPI[o.kepala]){
/* tempurung belakang */ms(kb(.9,.8,.62,.29,v=>{if(v.y<0){v.x*=1+v.y*.32;v.z+=-v.y*.08}}),rm,0,.09,-.17,h);
/* jambang */for(const s of[-1,1])ms(lok([[s*.4,.24,.16],[s*.415,.08,.2],[s*.405,-.06,.21],[s*.39,-.17,.2]],[.09,.085,.06,.012],[.045,.045,.035,.01],[s,0,.25]),rm,0,0,0,h);
/* bonjol kanan */const bk=ms(bola(1,n(36,22),n(26,16)),rm,.375,.25,.06,h);bk.scale.set(.155,.215,.34);bk.rotation.z=.16;
/* lok besar disikat ke kiri, dari belakang ke depan */
ms(lok([[.34,.4,-.12],[.22,.6,-.02],[-.05,.665,.06],[-.27,.625,.08],[-.43,.6,.07]],[.1,.17,.15,.09,.006],[.09,.12,.1,.06,.01]),rm,0,0,0,h);
ms(lok([[.2,.46,.0],[.0,.56,.12],[-.22,.5,.18],[-.42,.425,.18],[-.575,.43,.14]],[.1,.17,.15,.09,.006],[.09,.13,.1,.06,.01]),rm,0,0,0,h);
ms(lok([[.36,.33,.1],[.27,.47,.22],[.06,.485,.31],[-.18,.37,.33],[-.4,.255,.3],[-.62,.29,.2]],[.09,.15,.165,.15,.1,.006],[.08,.13,.13,.115,.08,.01]),rm,0,0,0,h);
ms(lok([[.37,.27,.2],[.26,.36,.32],[.08,.345,.375],[-.12,.265,.385],[-.32,.185,.365],[-.54,.2,.25]],[.075,.115,.115,.115,.078,.006],[.06,.095,.09,.08,.06,.01]),rm,0,0,0,h)}
/* ---- muka ---- */
const MK={...MUKA,ceria:{m:'o',b:0,u:'D'}};const muka=nm=>{const F=new T.Group();h.add(F);const q=MK[nm]||MK.ceria,H=M('#1a181b','s'),K=M(o.kening||o.rc,'r'),z=.33,mt=M('#4a1210','s');
for(const s of[-1,1]){const X=s*.198,Y=-.045;let t=q.m;if(t=='k')t=s>0?'^':'o';const L=q.l||[0,0];
if(t=='o'||t=='O')ms(kb(.118,t=='O'?.19:.165,.03,.013,0,6),H,X+L[0],Y+L[1],z,F);
else if(t=='-')ms(kb(.13,.034,.03,.012,0,6),H,X,Y-.02,z,F);
else{const P=t=='^'?[[-.07,-.035],[0,.04],[.07,-.035]]:[[s*.055,.055],[-s*.045,0],[s*.055,-.055]];ms(lok(P.map(([x,y])=>[x,y,0]),[.018,.021,.018],[.014,.016,.014],[0,0,1],14,8),H,X,Y,z+.004,F);for(const e of[P[0],P[2]])ms(bola(.018,10,8),H,X+e[0],Y+e[1],z+.004,F)}
const k=ms(kb(.18,.066,.045,.018,0,6),K,X,.098+q.b*.7,z+.004,F);k.rotation.z=s*-(q.bz||0)*-.9}
const Y=-.155,u=q.u;if(u=='D'||u=='s'){const w=u=='D'?.083:.07,t=u=='D'?.112:.03,S=new T.Shape();if(u=='D'){S.moveTo(-w+.012,0);S.quadraticCurveTo(0,-.018,w-.012,0);S.quadraticCurveTo(w,0,w,-.014);S.bezierCurveTo(w*.98,-t*.75,w*.5,-t,0,-t);S.bezierCurveTo(-w*.5,-t,-w*.98,-t*.75,-w,-.014);S.quadraticCurveTo(-w,0,-w+.012,0);
ms(plat(0,.006,.002,S),mt,0,Y,z-.002,F);const C=new T.Shape();C.moveTo(-.062,-.078);C.quadraticCurveTo(0,-.03,.062,-.078);C.bezierCurveTo(.04,-t+.004,.02,-t+.003,0,-t+.003);C.bezierCurveTo(-.02,-t+.003,-.04,-t+.004,-.062,-.078);ms(plat(0,.004,.001,C),M('#e0554f','l'),0,Y,z+.005,F)}
else ms(lok([[-.07,0,0],[-.035,-.026,0],[0,-.034,0],[.035,-.026,0],[.07,0,0]],[.01,.014,.015,.014,.01],[.01,.012,.013,.012,.01],[0,0,1],16,8),mt,0,Y-.01,z+.002,F)}
else if(u=='n')ms(lok([[-.06,-.03,0],[0,.012,0],[.06,-.03,0]],[.01,.015,.01],[.01,.013,.01],[0,0,1],14,8),mt,0,Y-.03,z+.002,F);
else if(u=='~')ms(kb(.1,.026,.02,.009,0,6),mt,0,Y-.03,z,F).rotation.z=.1;
else{const d=ms(bola(.045),mt,0,Y-.04,z-.004,F);d.scale.set(u=='o'?1:.7,u=='o'?1.25:.7,.3)}
if(q.a){const a=ms(bola(.028),M('#7fd0f5','l'),.26,-.17,z,F);a.scale.set(.9,1.4,.6)}return F};
const nm0=o.muka=='senyum'?'ceria':o.muka;g.F=muka(nm0);
if(A.TOPI[o.kepala])A.TOPI[o.kepala](h,o.kc);if(A.MATA[o.mata]){const q=new T.Group();q.scale.setScalar(.96);h.add(q);A.MATA[o.mata](q,o.mc)}if(A.BENDA[o.benda])A.BENDA[o.benda](g.arms[1].p);
if(ringan){const G=[];g.traverse(q=>q.isGroup&&G.push(q));G.forEach(cantum)}g.nm=nm0;
g.setMuka=n=>{if(n==g.nm)return;g.nm=n;h.remove(g.F);g.F.traverse(q=>q.geometry&&q.geometry.dispose());g.F=muka(n);if(ringan)cantum(g.F)};g.mood=x=>g.setMuka(x=='h'?'gembira':x=='s'?'sedih':nm0);return g};
