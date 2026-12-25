/* Kotak Deria: pilih deria yang sesuai, kemudian teka isi kotak */
{
const {shuf}=EK,W=EK.w3,PI=Math.PI;
/* deria: [nama, warna, soalan, cerita] */
const DR={
lihat:['Mata','#1b9bea','Nak tahu warna benda dalam kotak','Mata untuk melihat'],
dengar:['Telinga','#ff7a1f','Nak tahu bunyi benda dalam kotak','Telinga untuk mendengar'],
hidu:['Hidung','#2fb859','Nak tahu bau benda dalam kotak','Hidung untuk menghidu'],
rasa:['Lidah','#f2488a','Nak tahu rasa makanan dalam kotak','Lidah untuk merasa'],
sentuh:['Kulit','#8a4fd0','Nak tahu benda itu lembut atau keras','Kulit untuk menyentuh']};
/* benda untuk setiap deria: [barang, petunjuk, bunyi] */
const BD={
lihat:[['epal','Merah dan bulat'],['pisang','Kuning dan melengkung'],['baju','Hijau, ada lengan'],['payung','Ungu, ada pemegang']],
dengar:[['loceng','Ting, ting!',()=>EK.sfx.ding()],['gendang','Dum, dum, dum!',()=>[0,.2,.4].forEach(a=>EK.tone(105,.18,'sine',.4,a,55))],['wisel','Prittt!',()=>{for(let i=0;i<9;i++)EK.tone(i%2?2500:2250,.06,'square',.05,i*.055)}]],
hidu:[['sabun','Wangi dan bersih'],['stoking','Busuk! Belum dibasuh'],['sardin','Bau ikan']],
rasa:[['limau','Masam'],['pisang','Manis dan lembut'],['air','Tawar, tiada rasa']],
sentuh:[['teddy','Lembut dan gebu'],['kunci','Keras, sejuk dan kecil'],['span','Lembik dan berlubang'],['berus','Bulunya kasar']]};
/* model anggota deria */
const AG={
lihat:g=>{const e=EK.alat().mata(.24);e.position.set(0,.42,.05);g.add(e)},
dengar:g=>{const{s,tr}=EK.S3();s(.34,'#f7c493',g,0,.45,0,.72,1,.4);const t=tr(.2,.05,'#e09a6c',g,.02,.5,.13,4.4);t.rotation.z=-1.1;s(.07,'#e09a6c',g,-.02,.4,.13)},
hidu:g=>{const{T,K,M,s,b}=EK.S3();s(.44,'#f7c493',g,0,.46,-.12,1,.95,.5);const n=K.ms(new T.ConeGeometry(.2,.42,24),M('#eda877'),g,0,.52,.14);n.scale.z=.8;s(.15,'#eda877',g,0,.34,.2);for(const x of[-1,1]){s(.11,'#eda877',g,x*.16,.32,.15);s(.05,'#7a3b28',g,x*.09,.25,.3,1,.7,.6);s(.05,'#3b1f4d',g,x*.24,.62,.08);b(.17,.035,.04,'#3a2016',g,x*.24,.74,.08,.01)}},
rasa:g=>{const{s,b}=EK.S3();s(.36,'#d9304f',g,0,.55,0,1.1,.5,.5);b(.5,.08,.1,'#fff',g,0,.62,.15,.03);const l=s(.2,'#ff8fb0',g,0,.36,.18,.95,1.35,.45);l.rotation.x=-.2;b(.02,.3,.02,'#e0607f',g,0,.38,.28,.005)},
sentuh:g=>{const{s,K,T,M}=EK.S3(),m=M('#f7c493'),j=(x,y,l,r)=>{const q=K.ms(new T.CapsuleGeometry(.065,l,6,14),m,g,x,y,0);q.rotation.z=r};s(.24,m,g,0,.32,0,1,1,.45);j(-.17,.62,.22,.18);j(-.06,.68,.28,.05);j(.06,.67,.27,-.06);j(.17,.6,.2,-.2);j(.29,.36,.16,-.9)}};
const kotak=()=>{const{A,T,b,c,tr}=EK.S3(),g=new T.Group(),k='#e0a864',o={roughness:.8,clearcoat:.1};
b(2.5,1.6,.12,k,g,0,.8,.72,.04,o);b(2.5,1.6,.12,k,g,0,.8,-.72,.04,o);for(const x of[-1,1])b(.12,1.6,1.5,k,g,x*1.2,.8,0,.04,o);b(2.4,.1,1.4,'#8a5a2c',g,0,.06,0,.02,o);
const h=c(.44,.44,.05,'#3b1f4d',g,0,.62,.78);h.rotation.x=PI/2;tr(.46,.07,'#ffc91f',g,0,.62,.8);
for(const x of[-1,1]){const q=A.tulis('?',{w:.6,h:.7,c:'#fff',p:1,ol:'#b5702a'});q.position.set(x*.85,.75,.79);g.add(q)}
const e=A.mata(.17);e.position.set(0,1.32,.8);g.add(e);
g.pt=[-1,1].map(x=>{const p=new T.Group();p.position.set(x*1.24,1.6,0);b(1.24,.08,1.5,'#f0bd7c',p,-x*.62,0,0,.03,o);g.add(p);p.x=x;return p});
g.buka=k=>g.pt.forEach(p=>p.rotation.z=-p.x*k*2.2);return g};
EK.hias.dr=()=>{const{T}=EK.S3(),g=new T.Group(),k=kotak();k.scale.setScalar(.52);k.buka(.8);g.add(k);const t=EK.brg('teddy');t.scale.setScalar(.62);g.add(t);g.tick=(d,q)=>{t.position.set(0,.45+Math.max(0,Math.sin(q*1.8))*.35,0);t.rotation.y=Math.sin(q)*.4};return g};
EK.buat('dr','Kotak Deria',{av:'devi',warna:'#8a4fd0',latar:'#d9c8ff',kain:['#ffe3f1','#ffc4df'],vw:{t:[0,0,.1],v:3.25,w:2.6},menu:g=>g.mulai(),
async main(g){const{A,T,K,M,V,c}=EK.S3(),R=g.R,L=shuf(Object.keys(DR)),N=L.length;g.bintang(0,N);
const X=kotak();X.position.set(0,0,-1.55);g.kotak(X,2.7,1.8,1.7,.8);V.blob(2.6,1.7,X);g.grp.add(X);
const goyang=(ms=.7,a=.07)=>W.tw(ms,q=>{X.rotation.z=Math.sin(q*30)*a*(1-q);X.position.y=Math.abs(Math.sin(q*15))*.12*(1-q)});
for(let n=0;n<N;n++){const k=L[n],D=DR[k];X.buka(0);
/* 1: deria mana? */
const O=shuf(Object.keys(DR)).map((x,i)=>{const o=new T.Group(),q=new T.Group();c(.46,.5,.12,DR[x][1],o,0,.06,0);AG[x](q);q.position.y=.1;q.scale.setScalar(.86);q.rotation.x=-.3;o.add(q);const l=A.tulis(DR[x][0],{w:.98,h:.32,bg:DR[x][1],p:.84,r:.4});l.rotation.x=-.95;l.position.set(0,.14,.62);o.add(l);o.k=x;o.position.set(i<3?(i-1)*1.55:(i-3.5)*1.55,0,i<3?.75:2.15);g.kotak(o,.98,1.1,1.1,.5);g.grp.add(o);W.tw(.25+i*.06,z=>o.scale.setScalar(Math.max(.01,W.back(z))));return o});
g.say(`${D[2]}<small>Guna deria yang mana?</small>`,n?'gi4':'jom');goyang();
const p=await g.pilih(O,o=>o.k==k,{panah:{dy:1.3,s:n?12:3},salah:o=>g.say(`${DR[o.k][3]}<small>${D[2]}</small>`)});
g.betul(g.wp(p).setY(1));O.forEach(o=>{if(o!=p)W.tw(.25,q=>o.scale.setScalar(Math.max(.01,1-q))).then(()=>g.grp.remove(o))});
const a=p.position.clone(),e=new T.Vector3(1.9,0,-.35);await g.tw(.45,q=>{p.position.lerpVectors(a,e,q);p.position.y=Math.sin(q*PI)*.8});
/* 2: guna deria itu pada kotak */
const S=shuf(BD[k]),[b,pt,by]=S[0];g.say(`<big style="font-size:28px">${D[0]}</big><small>Sentuh kotak untuk cuba!</small>`);
await g.ketuk([X],{o:X,dy:1.0,dz:1.2,s:n?2.5:.8});
if(k=='sentuh'){await g.hid(R.go(new T.Vector3(0,.62,-.55),{pin:0,t:.35}));goyang(.9,.03);EK.sfx.gosok();await g.wait(500);EK.sfx.gosok();await g.wait(400);R.back()}
else if(k=='dengar'){goyang(1,.1);by();await g.wait(1000)}
else{if(k=='lihat')X.buka(.35);for(let i=0;i<4;i++){W.burst(new T.Vector3(0,k=='lihat'?1.9:.75,-.6),5,1.6,.06);EK.tone(600+i*140,.09,'sine',.09);await g.wait(170)}}
g.say(`<big style="font-size:27px">${pt}</big><small>Apa dalam kotak?</small>`,'gi4');
/* 3: teka benda */
const Q=shuf(S.slice(0,3)).map(([x],i)=>{const o=new T.Group(),q=EK.brg(x);c(.66,.7,.12,['#ff7a1f','#2fb859','#1b9bea'][i],o,0,.06,0);q.position.y=.12;q.scale.setScalar(.95);o.add(q);const l=A.tulis(EK.NB[x],{w:1.3,h:.34,bg:'#fff',c:'#3b1f6b',p:.84,r:.4});l.rotation.x=-.95;l.position.set(0,.14,.86);o.add(l);o.k=x;o.q=q;o.position.set((i-1)*1.62,0,1.65);g.kotak(o,1.5,1.4,1.6,.6);g.grp.add(o);W.tw(.25+i*.07,z=>o.scale.setScalar(Math.max(.01,W.back(z))));return o});
if(by)X.ul=by;const j=await g.pilih(Q,o=>o.k==b,{panah:{dy:1.6,s:n?14:6},salah:()=>{goyang();by&&by();g.say(`<big style="font-size:27px">${pt}</big><small>Cuba fikir lagi</small>`)}});
/* 4: buka kotak */
j.q.visible=false;const y=EK.brg(b);y.position.set(0,.2,-1.55);y.scale.setScalar(.9);g.grp.add(y);EK.sfx.letup();await g.tw(.3,q=>X.buka(q));by&&by();
await g.tw(.55,q=>{y.position.y=.2+W.back(q)*1.65;y.scale.setScalar(.9+.4*q);y.rotation.y=q*6.283});g.sorak(D[0]+'!',new T.Vector3(0,2.2,-1.4));EK.cakap(n%2?'hebat':'betul');
g.say(`<big style="font-size:28px">${EK.NB[b][0].toUpperCase()+EK.NB[b].slice(1)}!</big><small>${D[3]}</small>`);const f=g.tiap((d,t)=>{y.rotation.y+=d*1.6;y.position.y=1.85+Math.sin(t*3)*.08});g.skor+=20;g.bintang(n+1,N);await g.wait(1900);f();
[y,p,...Q].forEach(o=>g.grp.remove(o))}
g.tamat('Lima deria hebat!','Mata, telinga, hidung, lidah dan kulit. Jangan rasa benda yang kita tak kenal.')}});
}
