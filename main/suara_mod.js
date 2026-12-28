/* suara orang: satu fail panjang, dipotong ikut masa */
{
const {S}=EK;let ur=[],buf={},nd=[],tok=0;
const dec=async i=>{if(buf[i])return buf[i];const ac=EK.ac();if(!ac||!EK.suaraData?.[i])return null;const b=Uint8Array.from(atob(EK.suaraData[i].d),c=>c.charCodeAt(0)).buffer;/* suara yang dinyahkod besar (14 hingga 21 MB satu fail): simpan empat terakhir sahaja */ur=ur.filter(x=>x!=i);ur.push(i);while(ur.length>4)delete buf[ur.shift()];return buf[i]=new Promise((r,j)=>ac.decodeAudioData(b,r,j)).catch(()=>null)};
const find=k=>{if(!EK.suaraData)return null;for(let i=0;i<EK.suaraData.length;i++)if(EK.suaraData[i].k[k])return[i,...EK.suaraData[i].k[k]];return null};
let hbs=0,nxt=null,last='',tm=0,ld=0;const kini=()=>EK.ac()?.currentTime||0;
EK.diam=()=>{tok++;nxt=null;last='';ld=0;clearTimeout(tm);hbs=0;const t=kini();nd.forEach(([n,g])=>{try{g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.015);n.stop(t+.08)}catch(e){}});nd=[]};
/* berapa saat lagi suara habis */
EK.baki=()=>ld?9:Math.max(0,hbs-kini());
/* tunggu ayat habis (had masa supaya game tak tersekat) */
EK.habis=(had=4000)=>new Promise(r=>{const t0=performance.now(),f=()=>!S.snd||(!nxt&&EK.baki()<=0)||performance.now()-t0>had?r():setTimeout(f,50);f()});
const main=async(ks,rate)=>{const ac=EK.ac();if(!ac)return false;const f=ks.map(find);if(f.some(x=>!x))return false;const my=tok;last=ks+'';ld=1;const bs=await Promise.all(f.map(x=>dec(x[0])));if(my!=tok)return false;ld=0;if(bs.some(b=>!b)){last='';return false}let t=ac.currentTime+.03;nd=[];
f.forEach((x,i)=>{const n=ac.createBufferSource(),g=ac.createGain(),d=x[2]+.08;n.buffer=bs[i];n.playbackRate.value=rate;g.gain.value=1.25;n.connect(g).connect(ac.destination);n.start(t,x[1],d);nd.push([n,g]);t+=d/rate});hbs=t;return true};
const lagi=()=>{clearTimeout(tm);if(!nxt)return;const b=EK.baki();if(b>0){tm=setTimeout(lagi,Math.min(b*1000+90,300));return}const[k,r]=nxt;nxt=null;main(k,r)};
/* ks: senarai kunci; rate: tinggi rendah suara. Ayat yang sedang dicakap dihabiskan dulu; hanya ayat terbaru menunggu. potong=1 untuk tukar serta-merta */
EK.cakap=async(ks,rate=1,potong=0)=>{if(!S.snd){EK.diam();return false}ks=[].concat(ks);if(potong)EK.diam();if(EK.baki()>0){if(last!=ks+'')nxt=[ks,rate],lagi();return true}nxt=null;return main(ks,rate)};
/* nombor kepada klip */
EK.nom=n=>n<12?['n'+n]:n<20?['n'+n%10,'belas']:[...(n<100?['n'+Math.floor(n/10),'puluh']:[]),...(n%10?['n'+n%10]:[])];
addEventListener('pointerdown',()=>{EK.ac();dec(0);dec(1)},{once:true});
}
