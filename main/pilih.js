/* paparan ikon: semua permainan satu darjah dalam satu skrin, sentuh sekali terus main. Peta 3D tak dimuat dalam paparan ini */
{
const {$,qa,S,sfx,save,I}=EK,PG=EK.PG,NM=EK.NM,hm=$('home'),WR=['#ff7a2f','#f2488a','#1b9bea','#7b4be0','#2fb859','#ff4d5e'];
const GRID='<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="2.500" y="2.500" width="8" height="8" rx="2.500"/><rect x="13.500" y="2.500" width="8" height="8" rx="2.500"/><rect x="2.500" y="13.500" width="8" height="8" rx="2.500"/><rect x="13.500" y="13.500" width="8" height="8" rx="2.500"/></svg>',PETA='<svg width="26" height="24" viewBox="0 0 26 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 5.500 9 2.500l8 3 6.500-3v16L17 21.500l-8-3-6.500 3zM9 2.500v16M17 5.500v16"/></svg>';
const pil=document.createElement('div'),tk=document.createElement('button');pil.id='pil';hm.querySelector('.top').after(pil);tk.className='ic tkr';hm.querySelector('.coin').before(tk);
const dj=()=>Math.max(1,Math.min(6,S.dj||1)),ada=()=>!!S.ikon;
/* saiz ikon ikut ruang supaya tak perlu skrol */
const saiz=()=>{const g=pil.querySelector('.pg');if(!g||!g.clientHeight)return;const n=g.children.length,[z,k,r]=[3,4].map(k=>{const r=Math.max(4,Math.ceil(n/k));return[Math.min((g.clientWidth-(k-1)*8)/k,g.clientHeight/r-41),k,r]}).sort((a,b)=>b[0]-a[0])[0];g.style.gridTemplateColumns=`repeat(${k},minmax(0,1fr))`;g.style.gridTemplateRows=`repeat(${r},minmax(0,1fr))`;g.style.setProperty('--z',Math.floor(Math.max(44,Math.min(z,132)))+'px');g.classList.toggle('e',k>3)};
const lukis=()=>{const d=dj()-1;let h='';PG.forEach((p,j)=>p[0]==d&&p[1].forEach((k,n)=>{const b=Math.min(3,S.plays[k]||0);h+=`<button data-go="${k}" data-p="${j}" style="--w:${WR[(n+j*2)%6]}"><span><img src="data:image/webp;base64,${EK.IKON[k]}" alt="">${b?`<em>${I.star.repeat(b)}</em>`:''}</span><b>${NM[k]}</b></button>`}));pil.innerHTML=`<h2>Darjah ${d+1}</h2><div class="pg">${h}</div>`;qa('#pil [data-go]').forEach(b=>b.onclick=()=>{S.pg=+b.dataset.p;save();sfx.ok();EK.cakap('jom');EK.show(b.dataset.go)});qa('#dj button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.j==d));saiz()};
const darjah=d=>{d=Math.max(1,Math.min(6,d));if(d==dj())return;sfx.flip();S.dj=d;S.pg=PG.findIndex(p=>p[0]==d-1);save();lukis()};
const papar=()=>{const a=ada();hm.classList.toggle('ikn',a);tk.innerHTML=(a?PETA:GRID)+`<i>${a?'Peta':'Ikon'}</i>`;tk.setAttribute('aria-label',a?'Tukar ke peta':'Tukar ke ikon');a?lukis():pil.innerHTML=''};
tk.onclick=()=>{sfx.tap();S.ikon=ada()?0:1;save();EK.show('home')};
let sx=null;pil.addEventListener('pointerdown',e=>{sx=e.clientX});addEventListener('pointerup',e=>{if(sx===null)return;const x=e.clientX-sx;sx=null;if(Math.abs(x)>60)darjah(dj()+(x<0?1:-1))});addEventListener('resize',saiz);
EK.pilih={ada,papar,darjah};papar();
}
