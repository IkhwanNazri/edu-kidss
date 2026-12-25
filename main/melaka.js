/* Kapal Melaka: belayar di pelabuhan, ambil dagangan, jawab kisah Melaka */
{
const {shuf}=EK,W=EK.w3,PI=Math.PI;
/* [pedagang, warna, barang, x, z] */
const PD=[['China','#d33e34','sutera',-5.3,-4.5],['India','#3f8f55','kain kapas',5.3,-4.5],['Arab','#2b74b8','minyak wangi',-8,3],['Maluku','#d67b36','rempah',8,3]];
const SO=[['Siapa mengasaskan Melaka?','Parameswara',['Hang Tuah','Tun Perak'],'Parameswara mengasaskan Kesultanan Melayu Melaka'],
['Haiwan apa yang menendang anjing pemburu?','Pelanduk',['Gajah','Harimau'],'Pelanduk yang berani itu membuat Parameswara kagum'],
['Nama Melaka diambil daripada apa?','Pokok melaka',['Nama kapal','Nama raja'],'Parameswara berteduh di bawah pokok melaka'],
['Siapa menguruskan pelabuhan Melaka?','Syahbandar',['Laksamana','Temenggung'],'Syahbandar menguruskan pelabuhan dan pedagang']];
/* barang dagangan */
const BR={
sutera:g=>{const{c}=EK.S3();['#d33e34','#dfae3f','#d6608a'].forEach((k,i)=>{const q=c(.2,.2,1.1,k,g,[-.24,.24,0][i],[.2,.2,.56][i],0);q.rotation.x=PI/2;c(.07,.07,1.24,'#fff',g,q.position.x,q.position.y,0).rotation.x=PI/2})},
'kain kapas':g=>{const{b}=EK.S3();['#fff','#3f8f55','#fff3d0','#2b74b8'].forEach((k,i)=>b(1.05-i*.04,.19,.8,k,g,0,.1+i*.19,0,.07,{roughness:.9,clearcoat:0}))},
'minyak wangi':g=>{const{K,T,s,tr}=EK.S3();K.ms(K.lathe([[.001,0],[.3,0],[.42,.25],[.36,.5],[.12,.66],[.12,.8],[.001,.8]],36),K.phy({color:'#b282ed',roughness:.05,clearcoat:1,transparent:true,opacity:.85}),g);s(.17,'#dfae3f',g,0,.94,0);tr(.4,.04,'#dfae3f',g,0,.28,0).rotation.x=PI/2},
rempah:g=>{const{s,c,K,T}=EK.S3();s(.46,'#d9a066',g,0,.4,0,1,.9,1,{roughness:1,clearcoat:0});c(.36,.32,.16,'#c98a4a',g,0,.76,0);for(let i=0;i<12;i++)s(.08,i%2?'#873c1d':'#af5725',g,Math.cos(i*2.4)*.22*Math.sqrt(i/12),.86,Math.sin(i*2.4)*.22*Math.sqrt(i/12))}};
/* kapal kayu berlayar */
const kapal=(k,{d=1,ts,mz=-.75}={})=>{const{A,T,K,M,b,c,s}=EK.S3(),g=new T.Group(),w=M('#a5622c',{roughness:.6,clearcoat:.2,side:T.DoubleSide});const h=K.ms(new T.SphereGeometry(1,30,12,0,PI*2,PI/2,PI/2),w,g,0,.75,0);h.scale.set(1.05,.95,2.3);const dk=K.ms(new T.CylinderGeometry(1,1,.08,36),M('#dfb071',{roughness:.7}),g,0,.72,0);dk.scale.set(1,1,2.22);const t=K.ms(new T.TorusGeometry(1,.09,10,44),M(k),g,0,.8,0);t.rotation.x=PI/2;t.scale.set(1.04,2.28,1);
if(mz<0)b(1.3,.6,.8,'#c98a4a',g,0,1.0,-1.55,.08);c(.09,.11,4,'#7a4a28',g,0,2.6,mz);const ly=(W0,H0,y)=>{const q=new T.PlaneGeometry(W0,H0,10,6),p=q.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/W0*2,v=p.getY(i)/H0*2;p.setZ(i,.42*(1-u*u)*(1-v*v*.5));p.setX(i,p.getX(i)*(1-.1*v))}q.computeVertexNormals();const m=K.ms(q,K.std({side:T.DoubleSide,roughness:.9,map:K.cv(128,128,x=>{x.fillStyle='#fff6e2';x.fillRect(0,0,128,128);x.fillStyle=k;for(let i=0;i<2;i++)x.fillRect(0,20+i*56,128,28)})}),g,0,y,mz+.07);b(W0*1.08,.08,.08,'#7a4a28',g,0,y+H0/2,mz+.07,.03);b(W0*1.08,.08,.08,'#7a4a28',g,0,y-H0/2,mz+.07,.03);return m};ly(2.3,1.7,3.2);const bd=b(.7,.36,.04,k,g,.36,4.5,mz,.01);g.tick=q=>{bd.rotation.y=Math.sin(q*5)*.25};
if(ts){const p=new T.Group();b(2.7,.9,.14,k,p,0,0,0,.14);const l=A.tulis(ts,{w:2.5,h:.8,p:.86,ol:'#0004'});l.position.z=.09;p.add(l);p.position.set(0,4.7,-.2);p.rotation.x=-.2;g.add(p);g.pp=p}g.scale.setScalar(d);return g};
EK.hias.ml=()=>{const{T}=EK.S3(),g=new T.Group(),k=kapal('#d33e34');k.scale.setScalar(.36);k.rotation.y=.7;g.add(k);g.tick=(d,t)=>{k.tick(t);k.position.y=.08+Math.sin(t*2)*.05;k.rotation.z=Math.sin(t*1.6)*.07};return g};
EK.buat('ml','Kapal Melaka',{av:'atuk',warna:'#dba336',latar:'#9dd7f1',dunia:{langit:['#51ace3','#e6f8ff'],bukit:['#8dc190','#63c07c'],kabus:['#d9f3ff',45,120],gnd:'#9dcef1',laju:7.2,cam:{d:12.5,h:9.6,y:1.4,ah:4}},menu:g=>g.mulai(),
async main(g){const{A,T,K,M,V,s,b,c}=EK.S3(),G=g.grp,H=g.hr,L=shuf(PD),Q=shuf(SO),N=L.length;g.bintang(0,N);g.senyap=1;
/* laut */
const tx=K.cv(256,256,x=>{x.fillStyle='#40aadd';x.fillRect(0,0,256,256);x.strokeStyle='#9dd7f1';x.lineWidth=5;x.lineCap='round';for(let i=0;i<14;i++){const a=(i*71)%220,z=(i*113)%250;x.globalAlpha=.6;x.beginPath();x.moveTo(a,z);x.quadraticCurveTo(a+16,z-9,a+34,z);x.stroke()}});tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(34,34);const lt=g.lnt=new T.Mesh(new T.PlaneGeometry(240,240),K.std({map:tx,roughness:.4}));lt.rotation.x=-PI/2;lt.receiveShadow=true;G.add(lt);g.tiap((d,t)=>{tx.offset.x=Math.sin(t*.3)*.12;tx.offset.y=t*.02});
/* pelabuhan */
const pi=s(1,'#f3ddac',G,0,-.6,-22,26,1.6,9,{roughness:1,clearcoat:0});s(1,'#80b863',G,0,-.4,-24,24,2.0,8.4,{roughness:1,clearcoat:0});pi.castShadow=false;
for(const[x,z,k,q]of[[-9,-20,'#d67b36',1.7],[-4.8,-21.5,'#3f8f55',1.6],[5,-21.5,'#d6608a',1.6],[9.5,-20,'#2b74b8',1.7]]){const h=V.house(k,q);h.position.set(x,1.1,z);G.add(h)}
/* istana beratap bertingkat */
const is=new T.Group();b(5,.5,3,'#8a5a34',is,0,.6,0,.08);b(4.4,1.6,2.4,'#dda867',is,0,1.6,0,.08);for(let i=-2;i<3;i++)b(.5,.8,.1,'#743c18',is,i*.85,1.6,1.22,.04);[[3.7,1.2,2.9],[2.4,1.1,3.9],[1.2,.9,4.8]].forEach(([r,h,y])=>{const q=K.ms(new T.ConeGeometry(r,h,4),M('#b03a2a',{roughness:.7}),is,0,y,0);q.rotation.y=PI/4;q.scale.z=.72});is.position.set(0,1.2,-22.5);G.add(is);
for(const[x,z,q]of[[-13,-18,2.3],[13,-18,2.4],[-7,-17.4,1.9],[7.2,-17.3,2],[-16.5,-20,2.6],[16.5,-20,2.5]])W.palm(G,x,z,q,.4);
/* jeti dan papan nama */
const J=new T.Group();b(4.2,.24,6.4,'#d89a56',J,0,.9,-2.2,.05);for(let i=0;i<8;i++)b(4.22,.05,.08,'#a5662f',J,0,1.03,-5+i*.8,.01);for(const x of[-1.9,1.9])for(const z of[-4,-1.6,.8])c(.16,.16,2.2,'#8a5a34',J,x,.6,z);const pp=new T.Group();b(4.4,1.15,.2,'#d33e34',pp,0,0,0,.18);const pt=A.tulis('MELAKA',{w:4.1,h:1,p:.9,ol:'#0004'});pt.position.z=.13;pp.add(pt);pp.position.set(0,4.1,-3.2);J.add(pp);for(const x of[-1.8,1.8])c(.09,.09,3.2,'#fff',J,x,2.5,-3.3);J.position.set(0,0,-12);J.jr=5;J.tk='Hantar';g.kotak(J,4.6,3,6,1.4);G.add(J);
const ph=W.person({style:'songkok',shirt:'#3f8f55',hc:'#26222e'});ph.position.set(1.3,1.02,-12.4);G.add(ph);
/* kapal pedagang, batu dan ikan lumba-lumba */
const KP=PD.map(([n,k,br,x,z],i)=>{const o=kapal(k,{d:1.15,ts:n});o.nm=n;o.br=br;o.w=k;o.jr=4.1;o.tk='Ambil';o.position.set(x,0,z);o.rotation.y=x<0?.6:-.6;o.pp.rotation.y=-o.rotation.y;g.kotak(o,3,5,5,2.4);G.add(o);const u=new T.Group();BR[br](u);u.position.set(0,.76,.75);u.scale.setScalar(.9);o.add(u);o.u=u;return o});
g.halang=KP.map(o=>({x:o.position.x,z:o.position.z,r:2.6}));for(const[x,z,r]of[[-13.5,9.5,1.3],[13.5,9.5,1.4],[-13.8,0,1.2],[13.8,0,1.2]]){s(r,'#8d9db3',G,x,.1,z,1,.75,1,{roughness:.9,clearcoat:0});s(r*.6,'#a9b7ca',G,x+r*.6,.05,z+.4,1,.8,1,{roughness:.9,clearcoat:0});g.halang.push({x:x+r*.2,z,r:r+1})}g.had=[-15,15,-7.6,16];
/* kapal kita: budak berdiri di atas geladak */
const S=kapal('#dfae3f',{d:.95,mz:1.05});G.add(S);g.lt=()=>.74;H.position.set(0,0,13);g.st.sn=1;let lx=0,lz=13;g.gaya=(d,p)=>{H.legs.forEach(l=>l.rotation.x=0);H.b.rotation.x=0;H.b.position.y=Math.sin(p*.5)*.02;H.arms.forEach((m,i)=>{m.rotation.x=0;m.rotation.z=g.bwk?(i?2.75:-2.75):(i?.35:-.35)})};
g.tiap((d,t)=>{const P=H.position,v=Math.hypot(P.x-lx,P.z-lz)/Math.max(d,.001);lx=P.x;lz=P.z;S.position.set(P.x,Math.sin(t*2)*.05,P.z);S.rotation.set(Math.sin(t*1.7)*.03,H.rotation.y,Math.sin(t*1.3)*.04);S.tick(t);if(v>2&&Math.random()<d*9)W.burst(new T.Vector3(P.x-Math.sin(H.rotation.y)*2.2,.15,P.z-Math.cos(H.rotation.y)*2.2),2,1.3,.09);KP.forEach((o,i)=>{o.tick(t+i);o.position.y=Math.sin(t*1.5+i*2)*.07;o.rotation.z=Math.sin(t*1.2+i)*.03});ph.arms[1].rotation.z=2.4+Math.sin(t*6)*.35});
for(let n=0;n<N;n++){const[nm,,br]=L[n];g.say(`Pelabuhan mahu <big style="font-size:27px">${br}</big><small>Kapal pedagang mana yang bawa?</small>`,n?'gi4':'jom');
const o=await g.pilih(KP.filter(q=>!q.sd),q=>q.nm==nm,{panah:{dy:6.8,s:n?9:2.5},salah:q=>g.say(`Kapal ${q.nm} bawa ${q.br}<small>Cari kapal yang bawa ${br}</small>`)});
o.sd=1;g.betul(g.wp(o).setY(3));EK.cakap('betul');const u=new T.Group();G.add(u);u.position.copy(g.wp(o.u));o.u.visible=false;const uu=new T.Group();BR[br](uu);u.add(uu);await g.angkat(u,1);
g.say(`${nm} bawa <big style="font-size:26px">${br}</big><small>Belayar balik ke jeti Melaka</small>`);await g.ketuk([J],{o:J,dy:6,s:1.5});
g.kunci=true;g.kmr={p:[0,6.6,-1.6],l:[0,1.8,-13.5],v:3.5};await g.pergi(4.1,-7.2,7);g.hadap(1,-13);await g.letak(new T.Vector3(-1.4+(n%2)*1.3,1.04,-12.4-Math.floor(n/2)*1.5),.95);EK.sfx.syiling();W.burst(new T.Vector3(0,2.2,-12.4),18,3,.1);
const[so,jw,pl,fk]=Q[n];await g.tanya(so,shuf([jw,...pl]),jw,{salah:()=>g.say(`${so}<small>Cuba ingat kisah Parameswara</small>`)});g.say(`<big style="font-size:25px">${jw}</big><small>${fk}</small>`);EK.sorak('Tepat!');EK.cakap(n%2?'hebat':'betul');W.cheer(ph,2);g.gembira(2);g.skor+=25;g.bintang(n+1,N);await g.wait(2300);g.kmr=null;if(n<N-1){await g.pergi(0,-5,9);await g.pergi(0,13,13);H.rotation.y=PI}g.kunci=false}
g.kunci=true;g.kmr={p:[0,9,4],l:[0,2,-16],v:2.5};g.sorak('Melaka makmur!',new T.Vector3(0,5,-12));EK.sfx.win();for(let i=0;i<5;i++){W.burst(new T.Vector3((i-2)*3,6+(i%2)*1.5,-13),26,5,.16);EK.sfx.letup();await g.wait(330)}
g.tamat('Nakhoda Melaka!','Pedagang dari China, India, Arab dan Maluku singgah berdagang di Melaka.')}});
}
