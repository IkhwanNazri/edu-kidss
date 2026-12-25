/* Kilang Bentuk: pilih bentuk 3D ikut ciri, masukkan ke mesin, jadi barang */
{
const {shuf}=EK,W=EK.w3,PI=Math.PI;
/* titik bucu untuk ditunjuk pada mesin */
const kb=(x,y,z)=>[-1,1].flatMap(a=>[0,1].flatMap(b=>[-1,1].map(c=>[a*x,b*y,c*z])));
/* [nama, warna, petunjuk, barang jadi, soalan, jawapan, pilihan, bucu, fakta] */
const BT={
kubus:['Kubus','#d33e34','Semua 6 permukaan segi empat sama','Kotak hadiah','Kubus ada berapa bucu?','8',['4','6'],kb(.5,1,.5),'6 permukaan, 12 tepi, 8 bucu'],
kuboid:['Kuboid','#2b74b8','6 permukaan, bentuknya panjang','Bas','Kuboid ada berapa permukaan?','6',['4','8'],[],'6 permukaan, 12 tepi, 8 bucu'],
piramid:['Piramid','#dba336','4 permukaan segi tiga, tapak segi empat','Khemah','Piramid ini ada berapa bucu?','5',['3','8'],[[-.62,0,-.62],[.62,0,-.62],[-.62,0,.62],[.62,0,.62],[0,1.15,0]],'5 permukaan, 8 tepi, 5 bucu'],
kon:['Kon','#6d549f','Tapak bulat, atasnya tirus','Topi parti','Kon ada berapa permukaan rata?','1',['2','3'],[],'1 permukaan rata, 1 permukaan melengkung'],
silinder:['Silinder','#3f8f55','2 permukaan rata yang bulat','Tin minuman','Silinder ada berapa permukaan rata?','2',['1','6'],[],'2 permukaan rata, 1 permukaan melengkung'],
sfera:['Sfera','#d67b36','Bulat, tiada tepi dan tiada bucu','Bola','Sfera ada berapa bucu?','0',['1','2'],[],'1 permukaan melengkung sahaja']};
const rupa=k=>{const{T,K,M,s,c,b}=EK.S3(),g=new T.Group(),w=M(BT[k][1],{clearcoat:1,roughness:.2});
if(k=='kubus')b(1,1,1,w,g,0,.5,0,.03);if(k=='kuboid')b(1.6,.8,.8,w,g,0,.4,0,.03);if(k=='sfera')s(.58,w,g,0,.58,0);if(k=='silinder')c(.46,.46,1.15,w,g,0,.575,0);if(k=='kon')K.ms(new T.ConeGeometry(.56,1.2,40),w,g,0,.6,0);
if(k=='piramid'){const q=K.ms(new T.ConeGeometry(.88,1.15,4,1).toNonIndexed(),w,g,0,.575,0);q.geometry.computeVertexNormals();q.rotation.y=PI/4}return g};
/* barang yang keluar dari mesin */
const JD={
kubus:g=>{const{b,tr}=EK.S3();b(1,1,1,'#d33e34',g,0,.5,0,.04);b(.2,1.02,1.02,'#dfae3f',g,0,.5,0,.01);b(1.02,1.02,.2,'#dfae3f',g,0,.5,0,.01);for(const x of[-1,1]){const t=tr(.17,.06,'#dfae3f',g,x*.18,1.12,0);t.rotation.z=x*.5}},
kuboid:g=>{const{b,c}=EK.S3();b(1.7,.8,.8,'#2b74b8',g,0,.55,0,.1);for(let i=0;i<4;i++)b(.28,.28,.82,'#e6f8ff',g,-.57+i*.38,.68,0,.04);b(1.72,.1,.82,'#dfae3f',g,0,.38,0,.02);for(const x of[-.5,.5])for(const z of[-.36,.36])c(.18,.18,.14,'#3a3550',g,x,.18,z).rotation.x=PI/2},
piramid:g=>{const{T,K,M,b}=EK.S3();const q=K.ms(new T.ConeGeometry(.95,1.2,4,1).toNonIndexed(),M('#dba336'),g,0,.6,0);q.geometry.computeVertexNormals();q.rotation.y=PI/4;const s=new T.Shape();s.moveTo(-.26,0);s.lineTo(.26,0);s.lineTo(0,.72);const d=K.ms(new T.ShapeGeometry(s),M('#743c18',{side:T.DoubleSide}),g,0,.02,.69);d.rotation.x=-.51;b(.03,.4,.03,'#fff',g,0,1.35,0,.01);b(.26,.16,.02,'#d33e34',g,.14,1.46,0,.005)},
kon:g=>{const{T,K,M,s}=EK.S3();K.ms(new T.ConeGeometry(.56,1.2,40),M('#6d549f'),g,0,.6,0);for(let i=0;i<14;i++){const y=.15+(i%5)*.19,r=.56*(1-y/1.2)+.01,a=i*2.4;s(.065,['#dfae3f','#fff','#f19dbc'][i%3],g,Math.cos(a)*r,y,Math.sin(a)*r)}s(.14,'#dfae3f',g,0,1.24,0)},
silinder:g=>{const{c,tr}=EK.S3();c(.46,.46,1.1,'#3f8f55',g,0,.57,0);c(.465,.465,.36,'#fff',g,0,.57,0);for(const y of[.03,1.12])c(.42,.46,.06,'#dfe6ee',g,0,y,0,{metalness:.9,roughness:.2});const t=tr(.1,.025,'#b9c6d8',g,.05,1.17,0);t.rotation.x=PI/2},
sfera:g=>{const q=EK.brg('bola');q.scale.setScalar(1.25);g.add(q)}};
const gear=(k,r)=>{const{T,c,b}=EK.S3(),g=new T.Group();c(r,r,.18,k,g).rotation.x=PI/2;for(let i=0;i<8;i++){const a=i*PI/4,t=b(r*.36,r*.4,.18,k,g,Math.cos(a)*r*1.08,Math.sin(a)*r*1.08,0,.03);t.rotation.z=a-PI/2}c(r*.35,r*.35,.24,'#fff',g).rotation.x=PI/2;return g};
EK.hias.bt=()=>{const{T}=EK.S3(),g=new T.Group();[['kubus',-.5,.35,.62],['kon',.5,.35,.66],['silinder',0,-.45,.7]].forEach(([k,x,z,s])=>{const o=rupa(k);o.scale.setScalar(s);o.position.set(x,0,z);g.add(o)});const q=gear('#dfae3f',.34);q.position.set(0,1.15,-.35);g.add(q);g.tick=d=>{q.rotation.z+=d*1.4};return g};
EK.buat('bt','Kilang Bentuk',{av:'robot',warna:'#d67b36',latar:'#f5deba',dunia:{langit:['#f3d3a6','#fff4e0'],cam:{d:9.4,h:8.4,y:.5,ah:2.8,kx:2.6}},menu:g=>g.mulai(),
async main(g){const{A,T,K,M,V,s,b,c}=EK.S3(),G=g.grp,H=g.hr,L=shuf(Object.keys(BT)),N=L.length;g.bintang(0,N);EK.bilik(g,['#ffeccb','#f5ddb8'],['#9fe0d6','#8ad4c9']);g.had=[-5.6,5.6,-5.4,5.6];
/* mesin */
const X=new T.Group();b(4.4,1.1,2.2,'#5d4fa0',X,0,.55,0,.16);b(3.6,.12,1.7,'#373e54',X,0,1.13,0,.04);for(const x of[-1.95,1.95])b(.4,3.4,.5,'#dfae3f',X,x,2.4,-.5,.08);b(4.5,.8,1.1,'#d33e34',X,0,4.2,-.5,.16);const pr=new T.Group();b(2.6,.4,1.4,'#b9c6d8',pr,0,0,0,.08,{metalness:.7,roughness:.25});c(.22,.22,1.3,'#dfe6ee',pr,0,.75,0,{metalness:.8,roughness:.2});pr.position.set(0,3.35,-.1);X.add(pr);
const e=A.mata(.24);e.position.set(0,4.25,.1);X.add(e);const nm=A.tulis('KILANG BENTUK',{w:3.6,h:.62,p:.82,ol:'#0004'});nm.position.set(0,.58,1.12);X.add(nm);const gg=[gear('#25afaa',.5),gear('#dfae3f',.36)];gg[0].position.set(-2.6,2.3,.1);gg[1].position.set(-2.75,3.2,.1);X.add(...gg);
/* tali sawat keluar ke kanan */
b(3.4,.5,1.5,'#5a72c1',X,3.9,.9,0,.12);b(3.4,.06,1.2,'#3a3550',X,3.9,1.17,0,.02);X.position.set(0,0,-7.3);X.jr=3.1;X.tk='Masukkan';g.kotak(X,4.6,4.4,2.4,2.2);G.add(X);let lj=1;g.tiap(d=>{gg[0].rotation.z+=d*lj;gg[1].rotation.z-=d*lj*1.4});
const at=new T.Vector3(0,1.2,-7.2),K1=Object.keys(BT),KD=L=>shuf(L).map((k,i)=>{const o=new T.Group();const q=rupa(k);q.scale.setScalar(1.1);o.add(q);o.tk='Angkat';o.k=k;o.position.set((i%3-1)*3.4,.16,-1.2+Math.floor(i/3)*3.3);o.hm=o.position.clone();g.kotak(o,2,1.9,2,.7);G.add(o);const p=c(1.0,1.1,.16,'#fff',G,o.hm.x,.08,o.hm.z);p.receiveShadow=true;return o});
const O=KD(K1);g.tiap((d,t)=>O.forEach((o,i)=>{if(g.bwk!=o&&!o.sd)o.children[0].rotation.y=t*.7+i}));H.position.set(1.7,0,5);g.st.sn=1;
for(let n=0;n<N;n++){const k=L[n],[nama,,pt,jd,so,jw,pl,bc,fk]=BT[k];const ty=()=>g.say(`${pt}<small>Cari bentuk itu untuk buat ${jd.toLowerCase()}</small>`);ty();EK.cakap(n?'gi4':'jom');
const o=await g.pilih(O.filter(q=>!q.sd),q=>q.k==k,{panah:{dy:2.3,s:n?12:3},salah:q=>g.say(`Itu ${BT[q.k][0].toLowerCase()}<small>Cari: ${pt.toLowerCase()}</small>`)});
o.sd=1;g.betul(g.wp(o).setY(1.4));await g.angkat(o,.95);g.say(`<big style="font-size:28px">${nama}</big><small>Bawa ke mesin</small>`);await g.ketuk([X],{o:X,dy:5,s:n?3:.8});
g.kunci=true;g.kmr={p:[0,4.4,1.6],l:[0,2.2,-7.3],v:4.5};o.children[0].rotation.y=.5;await g.pergi(-2.5,-4.7,7);g.hadap(0,-7.3);await g.letak(at.clone(),1.25);
/* bentuk berpusing, bucu menyala */
const tt=bc.map(([x,y,z])=>{const q=s(.1,'#ffffff',o.children[0],x,y,z);q.material=new T.MeshBasicMaterial({color:'#e9de60',toneMapped:false});return q}),f=g.tiap((d,t)=>{o.rotation.y+=d*.8;tt.forEach(q=>q.scale.setScalar(1+Math.sin(t*6)*.25))});
await g.tanya(so,shuf([jw,...pl]),jw,{salah:()=>g.say(`${so}<small>Tengok betul-betul bentuk yang berpusing</small>`)});f();
/* tekan jadi barang */
g.say(`<big style="font-size:26px">${nama}</big><small>${fk}</small>`);EK.cakap(n%2?'hebat':'betul');lj=9;EK.sfx.goncang();const y=new T.Group();JD[k](y);y.scale.setScalar(1.25);y.visible=false;y.position.copy(at);G.add(y);
await g.tw(.35,q=>{pr.position.y=3.35-1.45*q*q;o.scale.y=1.25*(1-.75*q*q)});EK.sfx.cop();o.visible=false;y.visible=true;W.burst(at.clone().setY(2),26,3.6,.11);await g.tw(.4,q=>{pr.position.y=1.9+1.45*q;y.scale.setScalar(1.25*Math.max(.05,W.back(q)))});EK.sorak(jd+'!');g.gembira(2);await g.wait(900);lj=1;
await g.tw(1.1,q=>{y.position.x=6.2*q*q;y.rotation.y=q*2});G.remove(y,o);g.skor+=n<4?17:16;g.bintang(n+1,N);g.kmr=null;if(n<N-1)await g.pergi(1.7,5,10);H.rotation.y=PI;g.kunci=false}
g.gembira(4);await g.wait(900);g.tamat('Tukang bentuk hebat!','Kita kenal bentuk 3D daripada permukaan, tepi dan bucunya.')}});
}
