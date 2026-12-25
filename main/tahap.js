/* Tahap permainan: helaian pilih tahap, kunci, bintang dan simpanan. Dipakai oleh Wira Hutan Bersih (hn) dan Keliling Malaysia (bo).
   S.th[id]={b:tahap tertinggi yang dibuka, s:[bintang setiap tahap]} */
{
const {$,qa,esc,S,save,sfx,sheet,I}=EK;
EK.thp=id=>{S.th=S.th||{};return S.th[id]=S.th[id]||{b:1,s:[]}};
/* simpan bintang dan buka tahap seterusnya; pulang true kalau baru dibuka */
EK.lulus=(id,n,bt,mx)=>{const t=EK.thp(id),br=n<mx&&t.b<=n;t.s[n-1]=Math.max(t.s[n-1]||0,bt);if(br)t.b=n+1;save();return br};
/* L [[nama, ayat pendek], …]; f(n) bila tahap dipilih; bw = html tambahan bawah senarai */
EK.tahap=(id,tj,ket,L,f,{bw='',acts={}}={})=>{const t=EK.thp(id);sheet(`<h2>${esc(tj)}</h2><p>${esc(ket)}</p>${acts.atas||''}<div class="thp">${L.map(([n,k],i)=>{const kc=i+1>t.b,b=t.s[i]||0;return`<button data-t="${i+1}" class="${kc?'kc':i+1==t.b?'br':''}" ${kc?'aria-disabled="true"':''}><i>${kc?'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.500" fill="currentColor"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>':i+1}</i><span><b>${esc(n)}</b><small>${esc(kc?'Habiskan tahap '+i+' dulu':k)}</small></span>${kc?'':`<em>${[1,2,3].map(j=>`<u class="${j<=b?'y':''}">${I.star}</u>`).join('')}</em>`}</button>`}).join('')}</div>${bw}<div class="row"><button class="alt" id="tmx">Menu</button></div>`,{tmx:()=>EK.show('home'),...acts});
qa('.thp button',$('sheet')).forEach(b=>b.onclick=()=>{if(b.classList.contains('kc')){sfx.no();b.classList.remove('gg');void b.offsetWidth;b.classList.add('gg');return}sfx.tap();f(+b.dataset.t)});const br=$('sheet').querySelector('.thp .br');br&&br.scrollIntoView({block:'nearest'})};
}
