/* Lagu kanak-kanak di main page dan peta darjah. Melodi rakyat domain awam sahaja (tiada hak cipta), dimainkan sendiri dengan WebAudio, jadi tiada fail muzik.
   Nota: huruf not, lalu ' naik oktaf atau , turun oktaf, lalu panjang dalam ketukan (kosong = 1). k: kord setiap q ketukan. */
{
const {S}=EK,LG={
u:{n:'Skip to My Lou',b:126,t:0,m:"e c e.75 e.25 e.5 g.5 d b, d.75 d.25 d.5 f.5 e c e.75 e.25 e.5 g.5 d.5 e.5 f.5 e.5 d.5 c.5 c",k:'C C G G C C G C'},
1:{n:'Twinkle Twinkle',b:112,t:0,m:'c c g g a a g2 f f e e d d c2 g g f f e e d2 g g f f e e d2 c c g g a a g2 f f e e d d c2',k:'C C F C F C G C C F C G C F C G C C F C F C G C'},
2:{n:'Frère Jacques',b:124,t:5,m:'c d e c c d e c e f g2 e f g2 g.5 a.5 g.5 f.5 e c g.5 a.5 g.5 f.5 e c c g, c2 c g, c2',k:'C C C C C C C C C C C C G C G C'},
3:{n:'Mary Had a Little Lamb',b:132,t:3,m:'e1.5 d.5 c d e e e2 d d d2 e g g2 e1.5 d.5 c d e e e e d d e d c4',k:'C C C C G G C C C C C C G G C C'},
4:{n:'London Bridge',b:138,t:0,m:'g1.5 a.5 g f e f g2 d e f2 e f g2 g1.5 a.5 g f e f g2 d2 g2 e c3',k:'C C C C G G C C C C C C G G C C'},
5:{n:'Row, Row, Row Your Boat',b:290,q:3,t:0,m:"c3 c3 c2 d e3 e2 d e2 f g6 c' c' c' g g g e e e c c c g2 f e2 d c6",k:'C C C C C C C C C C C C G G C C'},
6:{n:'Old MacDonald',b:142,t:5,m:'c c c g, a, a, g,2 e e d d c3 g, c c c g, a, a, g,2 e e d d c3 g,.5 g,.5 c c c g,.5 g,.5 c c c2 c.5 c.5 c c.5 c.5 c c.5 c.5 c.5 c.5 c c c c c g, a, a, g,2 e e d d c4',k:'C C F C C G C C C C F C C G C C C C C C C C C C C C F C C G C C'}};
const NT={c:0,d:2,e:4,f:5,g:7,a:9,b:11},KD={C:[0,4,7],F:[5,9,12],G:[-5,-1,2]},hz=n=>261.63*2**(n/12);
let kini=null,mst=null,mula=0,p=0,jt=0,sen=0;
/* satu not kotak muzik: lembut di hujung supaya tak menyengat telinga */
const not=(ac,f,t,l,v,ty='triangle')=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+l);o.connect(g).connect(mst.i);o.start(t);o.stop(t+l+.03)};
const tik=(ac,t,v)=>{if(!mst.nz){const b=ac.createBuffer(1,ac.sampleRate*.08,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**4;mst.nz=b}const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=mst.nz;f.type='highpass';f.frequency.value=5200;g.gain.value=v;s.connect(f).connect(g).connect(mst.i);s.start(t)};
/* senarai kejadian satu pusingan: [masa ketukan, jenis, nada, panjang] */
const susun=L=>L.ev=L.ev||(()=>{const R=[],q=L.q||2,ks=L.k.split(' ');let t=0;for(const w of L.m.split(' ')){const[,a,o,d]=w.match(/^([a-g])([',]*)([\d.]*)$/),l=+d||1,n=NT[a]+(o=="'"?12:o==','?-12:0),c=KD[ks[Math.floor(t/q)]];/* suara kedua: not kord terdekat di atas */let h=n+3;while(!c.some(x=>(x-h)%12==0))h++;R.push([t,'m',n+L.t,l,h+L.t]);t+=l}L.pj=t;ks.forEach((k,i)=>{const c=KD[k],b=i*q;R.push([b,'b',c[0]-12+L.t,q*.8]);for(let j=1;j<q;j++)R.push([b+j,'k',c,.7],[b+j,'h',0,0]);R.push([b,'h',1,0])});R.sort((a,b)=>a[0]-b[0]);return R})();
const mati=(t=.35)=>{if(!mst)return;const m=mst,ac=EK.ac();mst=null;kini=null;try{m.o.gain.cancelScheduledValues(ac.currentTime);m.o.gain.setTargetAtTime(0,ac.currentTime,t/3);setTimeout(()=>m.o.disconnect(),t*1000+400)}catch(e){}};
const buka=k=>{const ac=EK.ac();if(!ac||ac.state!='running')return;mati(.25);const i=ac.createGain(),o=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;o.gain.value=0;i.connect(lp).connect(o).connect(ac.destination);mst={i,o};kini=k;susun(LG[k]);mula=ac.currentTime+.25;p=0;jt=0};
/* satu lagu untuk main page dan semua darjah. Lepas UL pusingan, tukar lagu rawak; semua lagu dapat giliran sebelum berulang */
const UL=4;let kini0=null,beg=[];const pilih=()=>{if(!beg.length){beg=EK.shuf(Object.keys(LG));if(beg[0]==kini0)beg.push(beg.shift())}return kini0=beg.shift()};
const layar=()=>{const e=document.querySelector('.scr.on');return e&&(e.id=='utama'||e.id=='home')?kini0||pilih():null};
const jalan=()=>{const k=sen&&S.snd&&S.lagu!==false&&!document.hidden?layar():null;if(k!=kini){if(k==null)mati();else buka(k)}if(!mst)return;const ac=EK.ac(),L=LG[kini],b=60/L.b,ev=L.ev;/* perlahan bila ada orang bercakap */mst.o.gain.setTargetAtTime(EK.baki&&EK.baki()>0?.16:.62,ac.currentTime,.12);
for(;;){if(p>=ev.length){if(jt+1>=UL){/* tunggu not akhir habis, kemudian lagu baru */if(ac.currentTime>mula+L.pj*b+.8)pilih();break}p=0;jt++;mula+=(L.pj+(L.q||2)*(jt%2?0:1))*b}const[t,j,n,l,h]=ev[p],w=mula+t*b;if(w>ac.currentTime+.45)break;p++;if(w<ac.currentTime-.05)continue;const s=l*b,g2=jt%2;
if(j=='m'){not(ac,hz(n+12),w,Math.min(1.5,s*1.4+.25),.13);not(ac,hz(n+24),w,Math.min(.6,s+.1),.035,'sine');if(g2)not(ac,hz(h),w,s+.15,.045,'sine')}else if(j=='b')not(ac,hz(n-12),w,s+.1,.15,'sine'),not(ac,hz(n),w,s*.7,.035);else if(j=='k')n.forEach(q=>not(ac,hz(q+L.t),w,.16,.026,'triangle'));else tik(ac,w,n?.05:.03)}};
addEventListener('pointerdown',()=>{sen=1},{capture:true});addEventListener('visibilitychange',()=>document.hidden&&mati(.1));setInterval(jalan,110);
EK.lagu={LG,get kini(){return kini},get main(){return!!mst},get ulang(){return jt},mati};
}
