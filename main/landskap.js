/* Mod landscape untuk telefon: susun atur, pusing skrin, dan minta pusing bila menegak */
{const W=EK.w3,$=EK.$,S=EK.S,D=document;
const css=D.createElement('style');css.textContent=`
@media (orientation:landscape) and (max-height:560px){
#app{max-width:none}
.top{padding-top:max(8px,env(safe-area-inset-top));padding-left:max(12px,env(safe-area-inset-left));padding-right:max(12px,env(safe-area-inset-right))}
.gm .at .top{pointer-events:none;padding-bottom:0}.gm .at .top>*{pointer-events:auto}.gm .at .top h2{visibility:hidden}
.gm .at .bb,.gm .at .bb[style*="--av"]{margin:-52px auto 0!important;left:0;max-width:min(56%,460px);min-height:50px;font-size:17px;padding-top:4px;padding-bottom:4px}
.gm .at .bb[style*="--av"]{padding-left:44px}.gm .at .bb[style*="--av"]::before{width:58px;height:58px;margin-top:-30px;left:-24px}
.gm .at .bb big{font-size:26px}.gm .at .bb small{font-size:14px}
.gm .phn:has(.qs){left:auto!important;right:max(8px,env(safe-area-inset-right))!important;width:44%;bottom:8px;max-height:calc(100% - 70px);overflow:auto;gap:8px!important;padding:10px 12px}
.gm .phn .qs{font-size:18px;min-height:48px}.gm .phn .qs i{width:46px;height:46px}.gm .phn .qs small{font-size:14px}.gm .phn:has(.qs) button{min-height:42px!important;font-size:18px!important}
.gm .pcg{left:auto;right:max(10px,env(safe-area-inset-right));width:min(46%,380px);bottom:10px}.gm .pcg button{height:70px}
#joy{left:110px;bottom:22px}
.md{padding:8px 16px}.md .mk,.md.kb .mk{max-width:600px;max-height:100%;overflow:auto;margin-top:0;padding:14px 24px 14px}.md .ma,.md.kb .ma{display:none}.md .mt{font-size:23px}.md .mt small{font-size:17px}
#toast{top:64px}
#ke:has(#kp:not(:empty))>canvas,#co>canvas{width:56%!important}
#ke:has(#kp:not(:empty)) #ket,#cot{width:56%}
#kp{position:absolute;right:0;bottom:0;width:44%;max-height:100%;overflow:auto;z-index:3}
#co #cob{position:absolute;right:0;top:0;bottom:0;width:44%;overflow:auto;border-radius:28px 0 0 28px}
#co #cog{right:44%}
#co #cob button{font-size:16px;padding-left:4px;padding-right:4px}
#ke .top h2,#co .top h2{font-size:20px}
#sheet{max-height:96%;overflow:auto}#sheet h2{font-size:24px;margin:0}#sheet p{margin:4px 0}#sheet .gam{margin-top:8px}#sheet .gam img{height:92px;width:auto;max-width:100%;margin:0 auto;display:block}#sheet button{min-height:44px}
#cot h2{visibility:hidden}#cot .chips{margin-top:-48px;margin-left:66px;margin-right:118px;overflow-x:auto}#pics button{width:44px;height:44px;min-width:44px;min-height:44px}
/* menu utama: watak di kiri, tiga kad besar di kanan */
.ujd{left:0;right:auto;width:44%;top:max(64px,calc(48px + 4vh));font-size:clamp(40px,7vw,64px)}.ujd b{-webkit-text-stroke-width:11px}
.ukd{left:auto;right:max(16px,env(safe-area-inset-right));width:52%;top:68px;bottom:22px;padding:0;gap:12px;align-items:center}
.ukd button{gap:8px;padding:9px 9px 12px}.ukd i{aspect-ratio:1/1.1;height:auto;background-size:cover;background-position:center;background-repeat:no-repeat}.ukd b{font-size:clamp(17px,2.7vw,24px)}
/* pilih game: darjah di kiri, ikon di kanan */
#home .tkr{display:none}
#dj{left:max(12px,env(safe-area-inset-left));right:auto;top:74px;bottom:12px;width:132px;padding:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,1fr);gap:10px;align-items:stretch}
#dj button{max-width:none;aspect-ratio:auto;border-radius:20px;font-size:26px}#dj [aria-pressed=true]{transform:none;outline-width:4px}
#home.ikn #pil{top:66px;bottom:6px;left:calc(156px + env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right));padding:0}#pil h2{display:none}
#home.ikn #wsp{position:absolute;top:10px;right:auto;left:calc(150px + env(safe-area-inset-left));width:auto;height:50px;font-size:17px;padding:0 14px 0 10px}#home.ikn #wsp>:not(svg){display:inline}
/* reka watak: watak di kiri, pilihan di kanan */
#wtb{position:absolute;right:0;top:0;bottom:0;width:54%;height:auto;border-radius:28px 0 0 28px}#wt>.top{width:46%}#wts{width:46%;flex:1;padding:8px 10px;justify-content:center}.wta{grid-auto-flow:column;align-items:center}.wta .go{min-height:48px;font-size:20px}
#wtt{padding-right:10px}#wtt button{font-size:15px;padding:0 5px}
.pg{max-width:none}
/* tolok di sebelah butang, supaya watak tak terlindung */
.kua{left:max(16px,env(safe-area-inset-left));right:calc(238px + env(safe-area-inset-right));bottom:44px}.aks.bs{left:auto;right:max(16px,env(safe-area-inset-right));bottom:18px;transform:none}.aks.bs:active{transform:translateY(6px)}
/* tamat game: skor dan butang mesti nampak tanpa skrol */
#sheet:has(.tigab){padding-top:8px;padding-bottom:10px}#sheet .tigab{position:absolute;right:16px;top:4px;height:44px;margin:0;gap:2px;transform:none}#sheet .tigab svg{width:36px!important;height:36px!important;margin:0!important}#sheet:has(.tigab) h2{padding-right:120px}#sheet .gain{margin:6px 0}#sheet .gain div{padding:5px 8px}#sheet .gain b{font-size:22px}#sheet .row{margin-top:8px}
#pusing i{width:46px!important;height:80px!important;border-width:5px!important}#pusing{gap:9px!important;padding:12px!important}
}
.wpil{display:grid;grid-auto-flow:row;grid-template-rows:none;grid-auto-columns:auto;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;overflow:visible;margin:0;padding:6px 0 4px}.wpil button{padding:2px;border-radius:16px;gap:0;min-height:0}.wpil button>b{display:none}.wpil span,.wpil .reka i{width:100%!important;height:auto!important;aspect-ratio:1;border-radius:13px}.wpil img{transform:scale(1.62) translateY(12%)}.wpil .reka svg{width:60%;height:60%}.wpil [aria-pressed=true]{box-shadow:0 0 0 2px #fff,0 0 0 5px var(--grape)}#sheet{scrollbar-width:none}#sheet::-webkit-scrollbar{display:none}
@media(max-height:719px){.wpil{grid-template-columns:repeat(6,minmax(0,1fr))}}
#pusing{position:absolute;inset:0;z-index:40;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:28px;text-align:center;background:#3b1f6bf2;color:#fff}
#pusing.on{display:flex}#pusing b{font-size:30px;line-height:1.15}#pusing p{margin:0;font-size:17px;max-width:300px}
#pusing i{flex:none;width:74px;height:128px;border:7px solid #fff;border-radius:18px;animation:psg 1.8s ease-in-out infinite}
@keyframes psg{0%,25%{transform:rotate(0)}65%,100%{transform:rotate(-90deg)}}
#pusing.tgk i{animation-direction:reverse}
#pusing .go{min-width:220px}#pusing .tg{background:none;border:0;color:#fff;text-decoration:underline;font:700 16px 'Baloo 2',sans-serif;min-height:44px}
`;D.body.append(css);
/* kanvas berubah saiz (panel di tepi, telefon dipusing): bingkai semula */
new ResizeObserver(()=>dispatchEvent(new Event('resize'))).observe(W.cv);
/* arah skrin ikut game. LEBAR: dunia luas yang guna joystick, main melintang.
   BEBAS: mewarna, elok dua-dua arah. Yang lain main menegak: menu, pilih game, pilih watak dan permainan meja (papan, jam, piza...) */
const LEBAR=['ex','zo','mc','km','sz','gn','hn','lk','jg','su','mj','tt','ji','jd','bt','ml','jh','tm','tj','oa','bm','gg','kd','nj','nn'],BEBAS=['co'];
const arah=id=>!id||BEBAS.includes(id)?'':LEBAR.includes(id)?'landscape':'portrait';
const tegak=matchMedia('(pointer:coarse) and (max-width:700px) and (orientation:portrait)'),lintang=matchMedia('(pointer:coarse) and (max-height:560px) and (orientation:landscape)');
const el=D.createElement('div');el.id='pusing';el.setAttribute('role','dialog');el.innerHTML='<i></i><b></b><p>Kalau skrin tak berpusing, buka kunci putaran telefon.</p><button class="go">Pusing sekarang</button><button class="tg"></button>';$('app').append(el);
const biar={};let kini='';
const kunci=async a=>{try{if(!penuh())await D.documentElement.requestFullscreen();await screen.orientation.lock(a)}catch(e){}},lepas=()=>{try{screen.orientation.unlock()}catch(e){}};
/* buang address bar: pelayar hanya benarkan skrin penuh selepas sentuhan. Worksheet dikecualikan supaya simpan dan cetak PDF macam biasa */
const app=()=>matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches||navigator.standalone,penuh=()=>!!D.fullscreenElement||app();
D.addEventListener('click',e=>{if(!matchMedia('(pointer:coarse)').matches||penuh()||kini=='ws'||e.target.closest('input,[data-k=ws],#wsp'))return;const r=D.documentElement.requestFullscreen;if(r)Promise.resolve(r.call(D.documentElement,{navigationUI:'hide'})).then(()=>{const a=arah(kini);if(a&&!biar[a])kunci(a)}).catch(()=>{})},true);
/* arah yang diperlukan tapi telefon belum ikut */
const salah=id=>{const a=arah(id);return a=='landscape'&&tegak.matches||a=='portrait'&&lintang.matches?a:''};
const MENU=['utama','home','ws','wt','cr','me'];
/* sebarang tukar skrin, termasuk butang Balik dan Menu, dikesan di sini */
const ikut=id=>{kini=id;const a=arah(id);if(!a)lepas();else if(salah(id)?!biar[a]:penuh()&&!biar[a])kunci(a)};
/* menu tak pernah dihalang: susunannya elok dua-dua arah, jadi budak sentiasa boleh keluar dari game */
const semak=()=>{const on=D.querySelector('.scr.on');if(on&&on.id!=kini)ikut(on.id);const a=on&&!MENU.includes(on.id)?salah(on.id):'',p=!!a&&!biar[a];if(p){const l=a=='landscape';el.classList.toggle('tgk',!l);el.querySelector('b').textContent=l?'Pusingkan telefon':'Tegakkan telefon';el.querySelector('.tg').textContent=l?'Main menegak':'Main melintang'}el.classList.toggle('on',p);W.tutup=p};
/* kalau telefon enggan berpusing sendiri, teruskan juga: butang mesti sentiasa ada kesan */
el.querySelector('.go').onclick=async()=>{const a=arah(kini),k=kini;await Promise.race([kunci(a),new Promise(r=>setTimeout(r,900))]);setTimeout(()=>{if(kini==k&&salah(k)){biar[a]=1;EK.toast('Pusingkan telefon dengan tangan');semak()}},450)};
el.querySelector('.tg').onclick=()=>{biar[arah(kini)]=1;semak()};
const asal=EK.show;EK.show=id=>{asal(id);semak()};
/* peta pulau bentuknya tinggi: bila melintang, guna paparan ikon */
const rata=matchMedia('(orientation:landscape) and (max-height:560px)');
/* selepas dipusing: lepaskan jari dan joystick lama, kemudian semak arah dan saiz sekali lagi bila skrin dah tenang */
let lama=innerWidth>innerHeight;const henti=()=>{W.batal();const on=D.querySelector('.scr.on'),g=on&&EK[on.id];g&&g.lepasJoy&&g.lepasJoy()};
const pusing=()=>{const l=innerWidth>innerHeight;semak();if(l==lama)return;lama=l;henti();for(const t of[120,450,1000])setTimeout(()=>{semak();W.cur&&dispatchEvent(new Event('resize'))},t);W.cur&&W.go2()};
addEventListener('resize',pusing);D.addEventListener('fullscreenchange',semak);addEventListener('orientationchange',()=>{henti();setTimeout(semak,300)});
for(const m of[tegak,lintang])m.addEventListener('change',semak);
rata.addEventListener('change',()=>{if($('home').classList.contains('on')&&!S.ikon)asal('home')});
new MutationObserver(semak).observe($('app'),{subtree:true,attributes:true,attributeFilter:['class'],childList:false});
}
