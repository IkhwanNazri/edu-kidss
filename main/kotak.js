/* Watak gaya kotak (kepala segi empat bulat, rambut besar) ikut gambar rujukan Ikhwan. Rangka sama dengan watak.js: legs, b, h, arms[i].f.p, setMuka, mood.
   Semua watak guna rangka ini. A = {T,M,ms,cantum,gelap,ringan,MUKA,BENDA} daripada watak.js. Tambah baju: BJ. Tambah rambut: RM. Tambah topi: TP. */
window.KOTAK=(A,o)=>{
const {T,M,ms,cantum,gelap,ringan,MUKA}=A,PI=Math.PI,V=(...p)=>new T.Vector3(...p),n=(a,m)=>ringan?m:a;
/* kotak bucu bulat; ubah(v) untuk tirus. Normal dikira daripada bentuk supaya licin */
const kb=(w,h,d,r,f,sg)=>{const mx=Math.max(w,h,d);sg=sg||(ringan?mx<.12?4:mx<.42?6:8:14);const g=new T.BoxGeometry(w,h,d,sg,sg,sg),p=g.attributes.position,q=g.attributes.normal,q2=g.attributes.uv,v=V(),c=V(),H=V(w/2-r,h/2-r,d/2-r),L=[w/2,h/2,d/2];
/* rapatkan garisan ke bucu supaya lengkung cukup bulat */const rp=(x,l)=>{const t=Math.abs(x)/l,k=.45,e=1-r/l;return Math.sign(x)*l*(t<k?t/k*e:e+(t-k)/(1-k)*(1-e))};
for(let i=0;i<p.count;i++){v.set(rp(p.getX(i),L[0]),rp(p.getY(i),L[1]),rp(p.getZ(i),L[2]));c.copy(v).clamp(H.clone().negate(),H);v.sub(c).normalize();q.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(r).add(c);const m=Math.floor(i/((sg+1)*(sg+1)));q2.setXY(i,(m<2?v.z/d:v.x/w)+.5,(m==2||m==3?v.z/d:v.y/h)+.5);f&&f(v);p.setXYZ(i,v.x,v.y,v.z)}
return g};
/* lok: tiub meruncing. P titik, a separuh lebar, b separuh tebal, N arah tebal (keluar dari kepala) */
const lok=(P,a,b,N,sg=n(40,22),rs=n(20,12))=>{const c=new T.CatmullRomCurve3(P.map(p=>V(...p))),X=[],I=[],ni=(L,t)=>{const x=t*(L.length-1),i=Math.min(L.length-2,Math.floor(x)),k=x-i,p=L[Math.max(0,i-1)],q=L[i],r=L[i+1],w=L[Math.min(L.length-1,i+2)];return Math.max(.004,.5*(2*q+(r-p)*k+(2*p-5*q+4*r-w)*k*k+(3*q-p-3*r+w)*k*k*k))};
for(let i=0;i<=sg;i++){const t=i/sg,p=c.getPoint(t),d=c.getTangent(t),nr=N?V(...N):V(p.x,p.y*.6,p.z+.12),s=V().crossVectors(d,nr).normalize(),u=V().crossVectors(s,d).normalize(),A1=ni(a,t),B1=ni(b,t);for(let j=0;j<=rs;j++){const q=j/rs*2*PI,cs=Math.cos(q),sn=Math.sin(q);const v=p.clone().addScaledVector(s,cs*A1).addScaledVector(u,sn*B1);X.push(v.x,v.y,v.z)}}
for(let i=0;i<sg;i++)for(let j=0;j<rs;j++){const k=i*(rs+1)+j;I.push(k,k+rs+1,k+1,k+1,k+rs+1,k+rs+2)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(X,3));g.setIndex(I);g.computeVertexNormals();
/* jahitan */const q=g.attributes.normal;for(let i=0;i<=sg;i++){const k=i*(rs+1),l=k+rs,v=V(q.getX(k)+q.getX(l),q.getY(k)+q.getY(l),q.getZ(k)+q.getZ(l)).normalize();q.setXYZ(k,v.x,v.y,v.z);q.setXYZ(l,v.x,v.y,v.z)}
g.setAttribute('uv',new T.Float32BufferAttribute(Array.from({length:X.length/3*2},(_,i)=>i%2?Math.floor((i>>1)/(rs+1))/sg:(i>>1)%(rs+1)/rs),2));return g};
const plat=(L,d=.02,e=.008,ln)=>{const s=ln||new T.Shape(L.map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:n(4,2),curveSegments:n(12,8)});return g};
const bola=(r,a=n(32,20),b=n(24,14))=>new T.SphereGeometry(r,a,b),kap=(r,l)=>new T.CapsuleGeometry(r,l,n(10,5),n(20,12));
const g=new T.Group();g.o=o;const kl=M(o.kulit,'s'),rm=M(o.rc,'r'),bj=M(o.bc),bg=M(o.gc),ht=M('#2a272b','s'),tl=M(o.tali||'#262b5c');
/* ---- kaki ---- */
const B=o.baju,rok=B=='pinafore'||B=='kurung',jk=B=='kurung'?'panjang':B=='pinafore'||o.bawah=='rok'&&!rok&&B!='angkasa'?'rok':B=='angkasa'?'panjang':o.bawah,angk=B=='angkasa';
const warnaS=angk?o.bc:B=='kurung'?gelap(o.bc,.8):o.wc,sl=M(warnaS),kasual=['tshirt','belang','hoodie','jersi'].includes(B),ksut=angk?'#dfe4ee':o.kasut,tapak=kasual?'#ffffff':angk?'#ff8a3c':gelap(ksut,.72);
const per=o.kepala=='tudung'||rok||['tocang','bob','sanggul'].includes(o.rambut)&&B!='bomba';
g.legs=[-1,1].map(s=>{const l=new T.Group();l.position.set(s*.175,.62,0);g.add(l);
/* baju labuh: pangkal kaki pendek dan nipis supaya tak tembus kain masa berjalan */const lb=['melayu','doktor','bomba','kurung','chef'].includes(B);if(jk=='panjang'){ms(kb(.3,lb?.5:.7,.34,.1,v=>{if(lb)v.y-=.1;const k=1+(.0-v.y)*.2;v.x=v.x*k+s*(.02-v.y*.07);v.z*=lb?1.06-Math.max(0,v.y+.3)*.75:k}),sl,-s*.012,-.02,0,l);
ms(kb(.355,.13,.39,.045),B=='bomba'?M('#f5e36a','l'):angk?M('#ff8a3c','l'):sl,s*.034,-.335,0,l)}
else{ms(kb(.2,.56,.23,.085),kl,s*.015,-.14,0,l);ms(kb(.235,.16,.265,.06),M('#ffffff'),s*.03,-.325,.005,l);if(kasual)ms(kb(.245,.035,.275,.015),M(o.bc),s*.03,-.285,.005,l);
if(jk=='pendek'){ms(kb(.31,.42,.35,.1,v=>{const k=1-v.y*.22;v.x*=k;v.z*=k}),sl,-s*.006,.04,0,l);ms(kb(.345,.06,.385,.027),M(gelap(warnaS,.86)),-s*.004,-.15,0,l)}}
const sh=ms(kb(.36,.27,.52,.14,v=>{const k=Math.max(0,v.y)/.135;v.z-=k*.04;if(v.z>.04)v.y-=k*(v.z-.04)*.14}),M(ksut,'r'),s*.04,-.475,.075,l);
{const S=new T.Shape(),a=.185,z=.26,q=.13;S.absarc(a-q,z-q,q,0,PI/2);S.absarc(q-a,z-q,q,PI/2,PI);S.absarc(q-a,q-z,q,PI,PI*1.5);S.absarc(a-q,q-z,q,PI*1.5,PI*2);const e=plat(0,.05,.018,S);e.rotateX(PI/2);ms(e,M(tapak,'r'),s*.04,-.552,.075,l)}
const tb=(z,y,c)=>ms(lok([[-.13,y-.048,z-.015],[0,y,z],[.13,y-.048,z-.015]],[.02,.028,.02],[.016,.022,.016],[0,.6,1],8,8),c,s*.04,0,0,l);
if(kasual){tb(.165,-.342,M('#ffffff'));tb(.235,-.36,M('#ffffff'))}else if(!angk)tb(.165,-.342,M(gelap(ksut,.75),'r'));return l});
/* ---- badan ---- */
const b=g.b=new T.Group();g.add(b);const PT='#ffffff',tirus=v=>{const k=1-Math.max(0,v.y+.05)*.26;v.x*=k;v.z*=1-Math.max(0,v.y)*.3};
const tubuh=(m,t=0,bw=.85)=>ms(kb(.545+t,1.43-bw+t*.3,.37+t,.13,v=>{v.y+=(bw-.91)/2;tirus(v);v.y-=(bw-.91)/2}),m,0,(1.43+bw)/2+t*.1,0,b);
const lilit=(m,y,w,d,h=.075)=>ms(kb(w,h,d,Math.min(.03,h*.45)),m,0,y,0,b);
const kain=(m,y0,y1,w,d,fl,r=.12)=>{const h=y1-y0;return ms(kb(w,h,d,r,v=>{const k=1+(h/2-v.y)*fl;v.x*=k;v.z*=k}),m,0,(y0+y1)/2,0,b)};
const rib=(m,r=.135,t=.036,y=1.425)=>{ms(new T.TorusGeometry(r,t,n(12,8),n(36,20)),m,0,y,-.01,b).rotation.x=PI/2+.12};
const kolar=bj=>{for(const s of[-1,1]){const k=ms(plat([[0,0],[.075,.085],[.165,.075],[.185,-.01],[.105,-.085]],.022,.014),bj,s*.004,1.375,.186,b);k.scale.x=s;k.rotation.set(-.42,s*.3,0)}
ms(new T.TorusGeometry(.135,.035,n(12,8),n(36,20)),bj,0,1.425,-.01,b).rotation.x=PI/2+.12;};
const biji=(c,Y,z=.186,x=0)=>Y.forEach(y=>{const q=ms(bola(.021,n(14,10),n(10,6)),M(c,'l'),x,y,z-Math.max(0,y-1.12)*.09,b);q.scale.z=.6});
const poket=(c,x,y,z,w,h)=>ms(kb(w,h,.03,.014),M(c),x,y,z,b);
const nombor=(t,c)=>{const e=document.createElement('canvas');e.width=e.height=128;const x=e.getContext('2d');x.font='800 112px "Baloo 2",sans-serif';x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.fillText(t,64,72);const m=new T.CanvasTexture(e);m.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:m,transparent:true,roughness:.9})};
let dz=0,LG={p:0,m:bj,cf:bj};/* lengan: p panjang */
const kelabu=(m,L,r=.018)=>ms(lok(L,L.map(()=>r),L.map(()=>r),[.3,1,.2],L.length*4,8),m,0,0,0,b);
ms(kb(.54,.2,.36,.09),jk=='rok'&&B=='pinafore'?bj:sl,0,.85,0,b);ms(new T.CylinderGeometry(.115,.125,.2,n(28,16)),kl,0,1.44,0,b);
const BJ={
tshirt(){tubuh(bj);rib(M(gelap(o.bc,.84)));LG.cf=M(gelap(o.bc,.84));const S=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,r=i%2?.052:.108;S[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}ms(plat(0,.008,.008,S),M(/^#ff[bcd]/i.test(o.bc)?'#ff5a4a':'#ffc93c'),0,1.12,.188,b)},
belang(){tubuh(M(PT,'k','belang',o.bc,[1,5]));rib(bj);LG={p:1,m:M(PT,'k','belang',o.bc,[1,3]),cf:bj}},
sekolah(){tubuh(bj,0,.91);ms(kb(.57,.075,.39,.03),ht,0,.915,0,b);
for(const s of[-1,1])ms(kb(.045,.095,.03,.01),sl,s*.165,.915,.195,b);
/* kepala tali pinggang: bingkai */{const q=new T.Shape();q.absarc(.04,.02,.03,0,PI/2);q.absarc(-.04,.02,.03,PI/2,PI);q.absarc(-.04,-.02,.03,PI,PI*1.5);q.absarc(.04,-.02,.03,PI*1.5,PI*2);const h=new T.Path();h.moveTo(-.045,-.026);h.lineTo(.045,-.026);h.lineTo(.045,.026);h.lineTo(-.045,.026);q.holes.push(h);ms(plat(0,.014,.006,q),M('#b9b4b4','l'),0,.915,.2,b)}
kolar(bj);if(per)biji('#cfd6e4',[1.28,1.18,1.08,.98]);else{/* tali leher */ms(plat([[-.047,.03],[.047,.03],[.03,-.045],[-.03,-.045]],.024,.01),tl,0,1.335,.196,b).rotation.x=-.12;
ms(plat([[-.03,0],[.03,0],[.068,-.29],[0,-.345],[-.068,-.29]],.016,.009),tl,0,1.29,.196,b).rotation.x=.012;
}
/* poket dan lencana */const pk=new T.Group();pk.position.set(.14,1.165,.186);pk.rotation.y=.1;b.add(pk);ms(plat([[-.055,.06],[.055,.06],[.055,-.045],[0,-.072],[-.055,-.045]],.012,.008),bj,0,0,0,pk);ms(plat([[-.033,.038],[.033,.038],[.033,-.024],[0,-.048],[-.033,-.024]],.006,.004),M('#2f4a94'),0,.0,.022,pk);ms(plat([[-.02,.014],[0,.004],[.02,.014],[.02,-.014],[0,-.026],[-.02,-.014]],.004,.002),M('#ffc93c'),0,.0,.031,pk);
},
pinafore(){const w=M(PT),gl=M(gelap(o.bc,.82));LG={p:0,m:w,cf:w};tubuh(w);kolar(w);kain(bj,.36,.97,.6,.42,.42);ms(kb(.38,.32,.035,.017),bj,0,1.09,.185,b);lilit(gl,.955,.58,.41,.06);
for(const s of[-1,1])ms(lok([[s*.15,1.22,.195],[s*.185,1.38,.13],[s*.195,1.44,0],[s*.185,1.38,-.13],[s*.15,1.0,-.2]],[.04,.042,.042,.042,.04],[.018,.02,.02,.02,.018]),bj,0,0,0,b);
for(const z of[-1,1])for(const x of[-.2,-.07,.07,.2])ms(lok([[x*.93,.9,z*.212],[x*1.05,.66,z*.234],[x*1.17,.4,z*.257]],[.008,.011,.012],[.006,.008,.008],[0,0,z],8,6),gl,0,0,0,b);
ms(plat([[0,0],[.075,.04],[.085,-.035]],.016,.012),M('#ff5a6a'),0,1.355,.2,b);ms(plat([[0,0],[-.075,.04],[-.085,-.035]],.016,.012),M('#ff5a6a'),0,1.355,.2,b);biji('#ffd45c',[1.355],.24)},
kurung(){const m=M(o.bc,'k','bunga','#ffe3ea',[2.2,3]),q=M('#fff1f4');LG={p:1,m:M(o.bc,'k','bunga','#ffe3ea',[2,1.6]),cf:q};tubuh(m,.01,.95);kain(sl,.12,.7,.58,.44,.34);kain(m,.48,1.06,.56,.385,.3);rib(q);ms(kb(.05,.17,.02,.009),q,0,1.32,.18,b).rotation.x=-.1;biji('#ffd45c',[1.36,1.29],.205)},
melayu(){LG={p:1,m:bj,cf:bj};tubuh(bj,.01,.8);const q=M(gelap(o.bc,.88));ms(new T.CylinderGeometry(.142,.155,.09,n(32,18)),q,0,1.45,0,b);biji('#ffd45c',[1.385,1.29,1.19],.2);kain(M('#7a2440','k','songket','#e9c25a',[4,3]),.46,.95,.6,.43,.12,.1);lilit(M('#5c1a30'),.935,.6,.43,.07);ms(kb(.1,.075,.03,.014),M('#ffd45c','d'),0,.935,.222,b)},
hoodie(){const q=M(gelap(o.bc,.84));LG={p:1,m:bj,cf:q};dz=.03;tubuh(bj,.05);lilit(q,.83,.56,.4,.09);const r=ms(new T.TorusGeometry(.2,.085,n(14,8),n(36,20)),bj,0,1.43,-.03,b);r.rotation.x=PI/2+.24;ms(kb(.46,.36,.2,.095),bj,0,1.33,-.23,b);ms(kb(.34,.17,.05,.024),q,0,.99,.205,b);for(const s of[-1,1]){kelabu(M(PT),[[s*.06,1.38,.23],[s*.065,1.27,.226],[s*.062,1.16,.224]],.012);ms(bola(.02,10,8),M(PT),s*.062,1.15,.224,b)}},
jersi(){const q=M(gelap(o.wc,1));LG={p:0,m:bj,cf:q};tubuh(bj);rib(q);for(const s of[-1,1])ms(kb(.03,.46,.2,.014),q,s*.268,1.08,0,b);for(const s of[1,-1]){const p=ms(new T.PlaneGeometry(.34,.34),nombor('7',o.wc),0,1.1,s*.1885,b);p.rotation.y=s>0?0:PI;p.castShadow=false}},
doktor(){const w=bj,q=M('#eef1f7'),h=M('#30343f','l');LG={p:1,m:w,cf:w};dz=.03;tubuh(w,.045,.9);kain(w,.5,1.02,.6,.43,.1,.1);
/* baju dalam di celah kot */ms(plat([[-.1,.36],[.1,.36],[.055,0],[.05,-.22],[-.05,-.22],[-.055,0]],.012,.006),M('#5aa9d6'),0,1.06,.198,b).rotation.x=-.02;
for(const s of[-1,1]){const l=ms(plat([[0,0],[.05,.3],[.13,.3],[.16,.14],[.11,.12]],.016,.01),q,s*.045,1.09,.212,b);l.scale.x=s;l.rotation.x=-.06;poket('#eef1f7',s*.2,.74,.222,.15,.15)}
kelabu(M('#d5dae5'),[[0,.84,.216],[0,.68,.222],[0,.53,.226]],.006);biji('#b9c0cf',[.8,.7],.226,.045);
kelabu(h,[[-.13,1.46,-.05],[-.175,1.4,.13],[-.15,1.24,.235],[-.06,1.13,.243],[.0,1.11,.243],[.06,1.13,.243],[.15,1.24,.235],[.175,1.4,.13],[.13,1.46,-.05]]);kelabu(h,[[0,1.11,.243],[.02,1.03,.246],[.07,.97,.24]],.016);const d=ms(new T.CylinderGeometry(.05,.05,.03,n(24,14)),M('#cfd4dc','d'),.085,.94,.238,b);d.rotation.x=PI/2},
bomba(){const k=M('#f5e36a','l'),e=M('#e8ecf2','l');LG={p:1,m:bj,cf:M(gelap(o.bc,.75)),jl:k};dz=.03;tubuh(bj,.05,.9);kain(bj,.6,1.0,.59,.415,.1,.1);for(const[y,w,d]of[[.7,.625,.45],[1.13,.6,.43]]){lilit(k,y,w,d,.1);lilit(e,y,w+.008,d+.008,.035)}ms(new T.CylinderGeometry(.15,.185,.12,n(28,16)),M(gelap(o.bc,.8)),0,1.445,0,b);ms(kb(.05,.68,.03,.014),M('#2b2f3a'),0,1.0,.215,b);for(const s of[-1,1])poket(gelap(o.bc,.88),s*.18,.87,.21,.17,.13)},
chef(){const w=M(PT),q=M(gelap(o.bc,.84));LG={p:1,m:w,cf:w};tubuh(w);rib(M(o.bc),.14,.045,1.43);ms(plat([[-.09,.03],[.09,.03],[0,-.11]],.02,.014),bj,0,1.37,.19,b);ms(kb(.4,.3,.03,.014),bj,0,1.1,.187,b);const s=kain(bj,.42,.98,.585,.24,.14,.1);s.position.z=.1;lilit(q,.955,.565,.39,.05);ms(kb(.26,.15,.03,.014),q,0,.76,.23,b);biji('#cfd6e4',[1.3,1.3],.2)},
angkasa(){const j=M('#ff8a3c','l'),k=M('#dfe4ee','l');LG={p:1,m:M(o.bc,'r'),cf:j,t:.02};tubuh(M(o.bc,'r'),.07,.82);rib(j,.17,.05,1.445);lilit(k,.9,.62,.44,.07);ms(kb(.32,.22,.06,.028),k,0,1.16,.225,b);['#ff5a5a','#ffc93c','#4fc37a'].forEach((c,i)=>ms(bola(.027,n(16,10),n(12,8)),M(c,'l'),(i-1)*.085,1.2,.258,b));ms(kb(.2,.05,.02,.009),M('#5aa9e6','l'),0,1.11,.256,b);ms(kb(.56,.62,.24,.09),k,0,1.13,-.33,b);for(const s of[-1,1]){ms(kap(.075,.32),j,s*.15,1.13,-.45,b);kelabu(k,[[s*.2,1.42,-.24],[s*.235,1.46,-.02],[s*.22,1.32,.18],[s*.17,1.2,.23]],.024)}}};
(BJ[B]||BJ.tshirt)();
if(jk=='rok'&&B!='pinafore'){kain(sl,.38,.92,.57,.4,.4);lilit(M(gelap(warnaS,.82)),.9,.565,.39,.05)}
if(o.kepala=='tudung')dz+=.035;
/* beg */if(!angk&&(o.beg=='sekolah'||o.begTetap)){const zz=z=>z+Math.sign(z)*dz;ms(kb(.62,.6,.26,.11),bg,0,1.13,-.31-dz,b);ms(kb(.44,.27,.12,.05),M(gelap(o.gc,.88)),0,1.0,-.45-dz,b);
for(const s of[-1,1]){ms(lok([[s*.22,1.4,-.24],[s*.222,1.45,-.03],[s*.225,1.34,.165],[s*.24,1.17,.2],[s*.26,1.0,.165],[s*.29,.92,-.02],[s*.27,.95,-.22]].map(([x,y,z])=>[x,y+dz*.6,zz(z)]),[.05,.055,.055,.052,.042,.035,.035],[.024,.026,.026,.024,.02,.02,.02]),bg,0,0,0,b);
const k=ms(kb(.105,.075,.03,.014),M('#7d7b86','l'),s*.241,1.15,.222+dz,b);k.rotation.y=s*.1;ms(kb(.066,.04,.03,.01),bg,s*.2415,1.15,.228+dz,b).rotation.y=s*.1}}
if(o.beg=='sayap'&&!angk)for(const s of[-1,1])for(const[y,r,k,L]of[[1.3,.36,.45,1],[.98,.25,-.3,0]]){const q=ms(bola(r,n(28,16),n(20,12)),M(o.gc,'r'),s*(r+.06),y,-.27-L*.02-dz,b);q.scale.set(1,.66,.1);q.rotation.set(0,s*.35,s*k);const t=ms(bola(r*.55,n(20,12),n(14,8)),M('#ffffff','r'),s*(r+.09),y,-.3-L*.02-dz,b);t.scale.set(1,.62,.12);t.rotation.set(0,s*.35,s*k)}
/* ---- tangan ---- */
g.arms=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.3,1.31,0);a.rotation.z=s*.3;b.add(a);
/* lengan baju: pendek kembang dengan lipatan, atau panjang dengan manset */const t=LG.t||0;ms(lok([[-s*.05,.05,0],[0,0,0],[s*.01,-.1,0],[s*.012,-.2,0],...(LG.p?[[s*.01,-.29,0]]:[])],LG.p?[.075,.118,.126,.12+t,.05]:[.075,.118,.132,.142],LG.p?[.08,.122,.128,.122+t,.05]:[.08,.122,.136,.146],[0,0,1]),LG.m,0,0,0,a);if(!LG.p){ms(new T.TorusGeometry(.126,.026,n(12,8),n(32,18)),LG.cf,s*.012,-.2,0,a).rotation.x=PI/2;ms(new T.CircleGeometry(.13,n(28,18)),LG.m,s*.012,-.2,0,a).rotation.x=PI/2}
ms(kap(.092,.12),kl,0,-.2,0,a);
const f=a.f=new T.Group();f.position.y=-.27;a.add(f);ms(lok([[0,.09,0],[0,.03,0],[0,-.08,0],[0,-.2,0],[0,-.31,0]],[.02,.088,.097,.108,.1],[.02,.088,.094,.098,.09],[0,0,1]),kl,0,0,0,f);
if(LG.p){ms(lok([[0,.12,0],[0,.06,0],[0,-.06,0],[0,-.19,0]],[.03,.118+t,.122+t,.128+t],[.03,.118+t,.12+t,.122+t],[0,0,1]),LG.m,0,0,0,f);ms(new T.TorusGeometry(.112+t*.6,.028,n(12,8),n(32,18)),LG.cf,0,-.19,0,f).rotation.x=PI/2;if(LG.jl){const e=ms(new T.CylinderGeometry(.13,.133,.06,n(28,16)),LG.jl,0,-.07,0,f)}}
const p=new T.Group();p.position.y=-.24;f.add(p);a.p=new T.Group();a.p.position.y=-.27;f.add(a.p);ms(kb(.205,.2,.175,.085),kl,0,-.02,0,p);for(const[x,y,r]of[[s*.052,-.125,.05],[-s*.035,-.145,.053]]){ms(kap(r,.07),kl,x,y,.01,p).rotation.z=s*.05}const j=ms(kap(.05,.09),kl,-s*.115,-.035,.045,p);j.rotation.set(.1,0,-s*.42);return a});
/* ---- kepala ---- */
const h=g.h=new T.Group();h.position.y=1.86;b.add(h);
ms(kb(.76,.62,.66,.13,v=>{if(v.y<-.12)v.x*=1-(-.12-v.y)*.16}),kl,0,-.06,0,h);
if(o.kepala!='tudung')for(const s of[-1,1]){const e=ms(bola(.125),kl,s*.44,-.12,-.03,h);e.scale.set(.86,.98,.62);const d=ms(bola(.07,16,10),M(gelap(o.kulit,.9),'s'),s*.455,-.12,.025,h);d.scale.set(.75,.9,.5)}

/* ---- rambut ---- */
const lk=(P,a,b,N,m=rm)=>ms(lok(P,a,b,N),m,0,0,0,h),tmp=(w=.9,hh=.8,d=.62,r=.29,y=.09,z=-.17)=>ms(kb(w,hh,d,r,v=>{if(v.y<0){v.x*=1+v.y*.32;v.z+=-v.y*.08}}),rm,0,y,z,h),jbg=(y=.24)=>{for(const s of[-1,1])lk([[s*.4,y,.16],[s*.415,.08,.2],[s*.405,-.06,.21],[s*.39,-.17,.2]],[.09,.085,.06,.012],[.045,.045,.035,.01],[s,0,.25])};
/* belah tengah: dua sapuan ke tepi */const belah=()=>{for(const s of[-1,1])lk([[s*.02,.44,.16],[s*.1,.4,.31],[s*.25,.29,.355],[s*.4,.13,.27],[s*.43,.0,.12]],[.1,.14,.13,.1,.02],[.06,.08,.07,.05,.015])};
const gelung=(L)=>L.forEach(([x,y,z,r])=>ms(bola(r,n(20,12),n(14,9)),rm,x,y,z,h));
const tcg=()=>{for(const s of[-1,1]){const t=ms(new T.TorusGeometry(.07,.035,n(12,8),n(24,14)),M('#ff5a6a'),s*.5,.12,-.16,h);t.rotation.y=PI/2;lk([[s*.47,.12,-.16],[s*.6,.1,-.15],[s*.68,-.1,-.12],[s*.66,-.32,-.08],[s*.6,-.5,-.04]],[.05,.095,.135,.12,.012],[.05,.09,.12,.1,.012],[0,0,1])}};
const bobS=(y=.3)=>{ms(kb(1.0,.74,.56,.2,v=>{v.x*=1-v.y*.1}),rm,0,-.06,-.19,h);for(const s of[-1,1])lk([[s*.4,y,.12],[s*.45,.1-(.3-y)*.3,.2],[s*.455,-.16,.21],[s*.42,-.4,.18]],[.1,.115,.12,.05],[.055,.065,.07,.03],[s,0,.2])};
const sgl=()=>{ms(bola(.235,n(28,18),n(20,13)),rm,0,.5,-.44,h).scale.set(1,.92,.9);const t=ms(new T.TorusGeometry(.165,.04,n(12,8),n(28,16)),M('#ffc93c'),0,.41,-.35,h);t.rotation.x=-PI/2+.75};
const RM={botak(){},
nipis(){ms(kb(.88,.38,.56,.17,v=>{if(v.y<0)v.x*=1+v.y*.3}),rm,0,-.03,-.16,h);for(const s of[-1,1])ms(kb(.07,.24,.2,.034),rm,s*.4,.0,.1,h)},
pendek(){tmp();jbg();ms(kb(.84,.3,.62,.14),rm,0,.33,.0,h);lk([[.4,.42,.02],[.3,.5,.16],[.05,.5,.27],[-.2,.42,.3],[-.44,.31,.24]],[.08,.13,.14,.12,.02],[.07,.1,.1,.08,.015]);lk([[.42,.2,.16],[.34,.32,.3],[.12,.31,.375],[-.14,.245,.38],[-.4,.17,.3]],[.06,.1,.115,.1,.012],[.05,.075,.08,.065,.012]);lk([[.1,.46,-.1],[.0,.56,-.02],[-.12,.55,.08],[-.24,.6,.12]],[.08,.12,.1,.008],[.05,.08,.06,.008])},
jambul(){/* tempurung belakang */ms(kb(.9,.8,.62,.29,v=>{if(v.y<0){v.x*=1+v.y*.32;v.z+=-v.y*.08}}),rm,0,.09,-.17,h);
/* jambang */for(const s of[-1,1])ms(lok([[s*.4,.24,.16],[s*.415,.08,.2],[s*.405,-.06,.21],[s*.39,-.17,.2]],[.09,.085,.06,.012],[.045,.045,.035,.01],[s,0,.25]),rm,0,0,0,h);
/* bonjol kanan */const bk=ms(bola(1,n(36,22),n(26,16)),rm,.375,.25,.06,h);bk.scale.set(.155,.215,.34);bk.rotation.z=.16;
/* lok besar disikat ke kiri, dari belakang ke depan */
ms(lok([[.34,.4,-.12],[.22,.6,-.02],[-.05,.665,.06],[-.27,.625,.08],[-.43,.6,.07]],[.1,.17,.15,.09,.006],[.09,.12,.1,.06,.01]),rm,0,0,0,h);
ms(lok([[.2,.46,.0],[.0,.56,.12],[-.22,.5,.18],[-.42,.425,.18],[-.575,.43,.14]],[.1,.17,.15,.09,.006],[.09,.13,.1,.06,.01]),rm,0,0,0,h);
ms(lok([[.36,.33,.1],[.27,.47,.22],[.06,.485,.31],[-.18,.37,.33],[-.4,.255,.3],[-.62,.29,.2]],[.09,.15,.165,.15,.1,.006],[.08,.13,.13,.115,.08,.01]),rm,0,0,0,h);
ms(lok([[.37,.27,.2],[.26,.36,.32],[.08,.345,.375],[-.12,.265,.385],[-.32,.185,.365],[-.54,.2,.25]],[.075,.115,.115,.115,.078,.006],[.06,.095,.09,.08,.06,.01]),rm,0,0,0,h)},
keriting(){tmp(.86,.76,.58,.27);const L=[];for(let i=0;i<54;i++){const y=1-i/54*1.35,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.4,e=.55,x=Math.cos(a)*r,z=Math.sin(a)*r,p=v=>Math.sign(v)*Math.pow(Math.abs(v),e);if(z>.1&&y<.42)continue;L.push([p(x)*.4,p(y)*.36+.1,p(z)*.33-.07,.125+(i%3)*.012])}for(const x of[-.3,-.1,.1,.3])L.push([x,.3-(Math.abs(x)>.2?.02:0),.3,.115]);gelung(L)},
tocang(){tmp();jbg();belah();ms(kb(.8,.28,.6,.13),rm,0,.33,-.02,h);tcg()},
bob(){tmp();bobS();ms(kb(.86,.32,.68,.15),rm,0,.335,.01,h);ms(kb(.72,.2,.13,.055,v=>{v.z-=v.x*v.x*.12}),rm,0,.255,.315,h);for(const x of[-.17,0,.17])ms(kb(.012,.13,.02,.005),M(gelap(o.rc,.75),'r'),x,.225,.378-x*x*.12,h)},
sanggul(){tmp();jbg();belah();ms(kb(.8,.28,.6,.13),rm,0,.33,-.02,h);sgl()}};
/* rambut di bawah topi */const bwh=()=>{const r=o.rambut;if(r=='botak')return;if(r=='nipis')return RM.nipis();ms(kb(.88,.6,.58,.2,v=>{if(v.y<0)v.x*=1+v.y*.32}),rm,0,-.02,-.17,h);jbg(.12);if(r=='bob')bobS(.1);if(r=='tocang')tcg();if(r=='keriting')for(const s of[-1,1])gelung([[s*.42,.06,.08,.1],[s*.43,-.08,-.1,.11],[s*.4,-.16,-.3,.12],[s*.16,-.2,-.44,.13]]);if(r=='sanggul'){ms(bola(.17,n(22,14),n(16,10)),rm,0,-.12,-.5,h)}};
/* ---- topi ---- */
const TP={
topi(){const c=M(o.kc),q=M(gelap(o.kc,.84));bwh();ms(kb(.95,.48,.88,.24,v=>{if(v.y>0){v.x*=1-v.y*.25;v.z*=1-v.y*.25}}),c,0,.36,-.04,h);ms(kb(.965,.07,.895,.03),q,0,.17,-.04,h);const v=ms(kb(.74,.06,.42,.028,v=>{v.z*=1-Math.pow(Math.abs(v.x)/.37,3)*.32;v.y-=v.x*v.x*.25}),q,0,.2,.52,h);v.rotation.x=.14;ms(bola(.045,12,8),q,0,.6,-.04,h);const l=ms(new T.CylinderGeometry(.1,.1,.03,n(28,18)),M(PT),0,.37,.4,h);l.rotation.x=PI/2-.1;const S=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,r=i%2?.032:.068;S[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}ms(plat(0,.004,.004,S),q,0,.37,.415,h).rotation.x=-.1},
songkok(){bwh();ms(kb(.87,.36,.8,.11,v=>{const k=1-(v.y+.18)*.12;v.x*=k;v.z*=k}),M(o.kc),0,.36,-.04,h);ms(kb(.88,.04,.81,.018),M(gelap(o.kc,.65)),0,.2,-.04,h);ms(kb(.6,.02,.56,.008),M(gelap(o.kc,.65)),0,.54,-.04,h)},
tudung(){const c=M(o.kc),q=M(gelap(o.kc,.9));ms(kb(.98,.96,.74,.27),c,0,.02,-.15,h);
/* bingkai muka */lk([[0,.32,.3],[-.2,.32,.3],[-.37,.26,.28],[-.425,.05,.27],[-.41,-.2,.27],[-.3,-.38,.28],[0,-.43,.3],[.3,-.38,.28],[.41,-.2,.27],[.425,.05,.27],[.37,.26,.28],[.2,.32,.3],[0,.32,.3]],Array(13).fill(.085),Array(13).fill(.1),0,c);
/* labuh atas bahu dan dada */ms(kb(.74,.5,.54,.16,v=>{const k=1+(.1-v.y)*.42;v.x*=k;v.z*=k*(v.z>0?1.02:.95)}),c,0,-.62,-.01,h);
for(const s of[-1,1])lk([[s*.03,-.47,.3],[s*.12,-.6,.325],[s*.24,-.78,.335]],[.012,.018,.012],[.01,.014,.01],[0,0,1],q);ms(bola(.032,12,8),M('#ffd45c','d'),0,-.47,.36,h)},
helmet(){const c=M(o.kc,'l'),q=M(gelap(o.kc,.84),'l');bwh();ms(kb(1.0,.52,.96,.25),c,0,.37,-.04,h);ms(kb(1.14,.07,1.2,.032,v=>{v.y-=v.z>0?v.z*.05:-v.z*-.12}),q,0,.17,-.04,h);ms(kb(.1,.16,.86,.045),q,0,.62,-.04,h);const l=ms(plat([[-.1,.1],[0,.13],[.1,.1],[.085,-.05],[0,-.12],[-.085,-.05]],.03,.014),M('#e8574a','l'),0,.39,.425,h);l.rotation.x=-.05;const e=ms(plat([[0,.075],[.045,-.0],[.03,-.055],[-.03,-.055],[-.045,.0]],.01,.006),M(PT,'l'),0,.385,.47,h);e.rotation.x=-.05},
chef(){const w=M(PT);bwh();ms(kb(.9,.26,.82,.11),w,0,.3,-.03,h);for(let i=0;i<7;i++){const a=i/7*6.283;ms(bola(.23,n(24,14),n(18,10)),w,Math.cos(a)*.3,.6,Math.sin(a)*.27-.03,h)}ms(kb(.72,.36,.66,.17),w,0,.68,-.03,h)},
jerami(){const m=M('#e8c06a','k','petak','#d2a042',[7,7]),S=new T.Shape(),a=.74,r=.5;S.absarc(a-r,a-r,r,0,PI/2);S.absarc(r-a,a-r,r,PI/2,PI);S.absarc(r-a,r-a,r,PI,PI*1.5);S.absarc(a-r,r-a,r,PI*1.5,PI*2);bwh();const e=plat(0,.02,.022,S);e.rotateX(PI/2);const p=e.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)-Math.pow(p.getX(i),2)*.12);e.computeVertexNormals();ms(e,m,0,.24,-.02,h).rotation.x=-.05;ms(kb(.9,.44,.84,.2),M('#e8c06a','k','petak','#d2a042',[5,3]),0,.4,-.04,h);ms(kb(.925,.1,.865,.045),M(o.kc),0,.3,-.04,h)},
fon(){(RM[o.rambut]||RM.pendek)();const q=M('#2f3340','l'),c=M(o.kc,'l'),t=o.rambut=='jambul'?.12:0;lk([[-.5,-.05,-.08],[-.52,.25,-.08],[-.42,.52+t,-.08],[0,.6+t*1.6,-.08],[.42,.52+t,-.08],[.52,.25,-.08],[.5,-.05,-.08]],Array(7).fill(.05),Array(7).fill(.035),0,q);for(const s of[-1,1]){ms(kb(.12,.3,.28,.055),q,s*.47,-.1,-.05,h);ms(kb(.1,.24,.22,.045),c,s*.54,-.1,-.05,h)}},
tanjak(){bwh();const m=M(o.kc,'k','songket','#e9c25a',[4,1.4]),m2=M(o.kc,'k','songket','#e9c25a',[4,4]);ms(kb(.92,.26,.84,.11),m,0,.27,-.04,h);ms(kb(.8,.26,.72,.12),M(gelap(o.kc,.85)),0,.38,-.05,h);const A1=ms(plat([[-.4,0],[-.3,.24],[-.06,.32],[.24,.56],[.24,.3],[.42,.0]],.05,.02),m2,.02,.26,.3,h);A1.rotation.set(-.12,.1,-.04);const A2=ms(plat([[-.32,0],[-.16,.24],[.1,.46],[.14,.2],[.3,0]],.04,.02),m2,-.1,.27,.24,h);A2.rotation.set(-.2,-.25,.1)}};
(TP[o.kepala]||RM[o.rambut]||RM.pendek)();
/* misai */if(o.janggut)for(const s of[-1,1])ms(lok([[0,-.115,.345],[s*.05,-.125,.35],[s*.115,-.15,.34]],[.026,.03,.006],[.016,.018,.006],[0,0,1],10,8),M(o.jc||o.rc,'r'),0,0,0,h);
/* cermin mata: bingkai segi bucu bulat */if(o.mata!='tiada'){const c=M(o.mc,'l');for(const s of[-1,1]){const bk=(a,q,r,P)=>{P.moveTo(a-r,-q);P.absarc(a-r,r-q,r,-PI/2,0);P.absarc(a-r,q-r,r,0,PI/2);P.absarc(r-a,q-r,r,PI/2,PI);P.absarc(r-a,r-q,r,PI,PI*1.5);return P},H=o.mata=='hitam',S=bk(.155,H?.115:.148,H?.06:.11,new T.Shape());if(!H)S.holes.push(bk(.125,.118,.085,new T.Path()));ms(plat(0,.018,.006,S),H?M('#16181d','l'):c,s*.198,-.045,.366,h);if(H)ms(kb(.07,.022,.01,.004),M('#5a6070','l'),s*.198-.05,.01,.392,h);lk([[s*.345,-.01,.37],[s*.42,-.0,.3],[s*.44,-.01,.02]],[.014,.014,.012],[.014,.014,.012],0,c)}lk([[-.05,-.02,.375],[0,-.005,.385],[.05,-.02,.375]],[.014,.014,.014],[.012,.012,.012],[0,0,1],c)}
/* ---- muka ---- */
const MK={...MUKA,ceria:{m:'o',b:0,u:'D'}};const muka=nm=>{const F=new T.Group();h.add(F);const q=MK[nm]||MK.ceria,H=M('#1a181b','s'),K=M(o.kening||o.rc,'r'),z=.33,mt=M('#4a1210','s');
for(const s of[-1,1]){const X=s*.198,Y=-.045;let t=q.m;if(t=='k')t=s>0?'^':'o';const L=q.l||[0,0];
if(t=='o'||t=='O')ms(kb(.118,t=='O'?.19:.165,.03,.013,0,6),H,X+L[0],Y+L[1],z,F);
if(per&&(t=='o'||t=='O'))for(const[x,y,r]of[[.068,.075,.5],[.076,.035,.15]])ms(kb(.06,.022,.022,.009,0,4),H,X+s*x+L[0],Y+y+L[1],z+.006,F).rotation.z=s*r;if(t=='o'||t=='O');else if(t=='-')ms(kb(.13,.034,.03,.012,0,6),H,X,Y-.02,z,F);
else{const P=t=='^'?[[-.07,-.035],[0,.04],[.07,-.035]]:[[s*.055,.055],[-s*.045,0],[s*.055,-.055]];ms(lok(P.map(([x,y])=>[x,y,0]),[.018,.021,.018],[.014,.016,.014],[0,0,1],14,8),H,X,Y,z+.004,F);for(const e of[P[0],P[2]])ms(bola(.018,10,8),H,X+e[0],Y+e[1],z+.004,F)}
const k=ms(per?kb(.15,.042,.04,.017,0,6):kb(.18,.066,.045,.018,0,6),K,X,.098+q.b*.7,z+.004,F);k.rotation.z=s*-(q.bz||0)*-.9}
const Y=-.155,u=q.u;if(u=='D'||u=='s'){const w=u=='D'?.083:.07,t=u=='D'?.112:.03,S=new T.Shape();if(u=='D'){S.moveTo(-w+.012,0);S.quadraticCurveTo(0,-.018,w-.012,0);S.quadraticCurveTo(w,0,w,-.014);S.bezierCurveTo(w*.98,-t*.75,w*.5,-t,0,-t);S.bezierCurveTo(-w*.5,-t,-w*.98,-t*.75,-w,-.014);S.quadraticCurveTo(-w,0,-w+.012,0);
ms(plat(0,.006,.002,S),mt,0,Y,z-.002,F);const C=new T.Shape();C.moveTo(-.062,-.078);C.quadraticCurveTo(0,-.03,.062,-.078);C.bezierCurveTo(.04,-t+.004,.02,-t+.003,0,-t+.003);C.bezierCurveTo(-.02,-t+.003,-.04,-t+.004,-.062,-.078);ms(plat(0,.004,.001,C),M('#e0554f','l'),0,Y,z+.005,F)}
else ms(lok([[-.07,0,0],[-.035,-.026,0],[0,-.034,0],[.035,-.026,0],[.07,0,0]],[.01,.014,.015,.014,.01],[.01,.012,.013,.012,.01],[0,0,1],16,8),mt,0,Y-.01,z+.002,F)}
else if(u=='n')ms(lok([[-.06,-.03,0],[0,.012,0],[.06,-.03,0]],[.01,.015,.01],[.01,.013,.01],[0,0,1],14,8),mt,0,Y-.03,z+.002,F);
else if(u=='~')ms(kb(.1,.026,.02,.009,0,6),mt,0,Y-.03,z,F).rotation.z=.1;
else{const d=ms(bola(.045),mt,0,Y-.04,z-.004,F);d.scale.set(u=='o'?1:.7,u=='o'?1.25:.7,.3)}
if(q.a){const a=ms(bola(.028),M('#7fd0f5','l'),.26,-.17,z,F);a.scale.set(.9,1.4,.6)}return F};
const nm0=o.muka=='senyum'?'ceria':o.muka;g.F=muka(nm0);
if(A.BENDA[o.benda])A.BENDA[o.benda](g.arms[1].p);
if(ringan){const G=[];g.traverse(q=>q.isGroup&&G.push(q));G.forEach(cantum)}g.nm=nm0;
g.setMuka=n=>{if(n==g.nm)return;g.nm=n;h.remove(g.F);g.F.traverse(q=>q.geometry&&q.geometry.dispose());g.F=muka(n);if(ringan)cantum(g.F)};g.mood=x=>g.setMuka(x=='h'?'gembira':x=='s'?'sedih':nm0);return g};
