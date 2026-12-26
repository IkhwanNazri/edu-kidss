/* Mod landscape untuk telefon: susun atur, pusing skrin, dan minta pusing bila menegak */
{const W=EK.w3,$=EK.$,D=document;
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
.ukd{left:auto;right:0;width:min(62%,460px);padding-bottom:10px}.ujd{font-size:40px}
.ukd i{aspect-ratio:auto;height:84px;background-size:contain;background-repeat:no-repeat;background-position:center}
.pg{max-width:none}
}
#pusing{position:absolute;inset:0;z-index:40;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:28px;text-align:center;background:#3b1f6bf2;color:#fff}
#pusing.on{display:flex}#pusing b{font-size:30px;line-height:1.15}#pusing p{margin:0;font-size:17px;max-width:300px}
#pusing i{width:74px;height:128px;border:7px solid #fff;border-radius:18px;animation:psg 1.8s ease-in-out infinite}
@keyframes psg{0%,25%{transform:rotate(0)}65%,100%{transform:rotate(-90deg)}}
#pusing .go{min-width:220px}#pusing .tg{background:none;border:0;color:#fff;text-decoration:underline;font:700 16px 'Baloo 2',sans-serif;min-height:44px}
`;D.head.append(css);
/* kanvas berubah saiz (panel di tepi, telefon dipusing): bingkai semula */
new ResizeObserver(()=>dispatchEvent(new Event('resize'))).observe(W.cv);
/* menu boleh menegak; permainan diminta melintang */
const MENU=['utama','home','ws','wt','cr','me'],telefon=matchMedia('(pointer:coarse) and (max-width:700px) and (orientation:portrait)');
const el=D.createElement('div');el.id='pusing';el.setAttribute('role','dialog');el.innerHTML='<i></i><b>Pusingkan telefon</b><p>Permainan ini lebih seronok melintang. Kalau tak berpusing, buka kunci putaran skrin.</p><button class="go">Pusing sekarang</button><button class="tg">Main menegak</button>';$('app').append(el);
let biar=false;
const kunci=async()=>{try{await D.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){}};
const semak=()=>{const on=D.querySelector('.scr.on'),p=!biar&&telefon.matches&&!!on&&!!EK.G[on.id]&&!MENU.includes(on.id);el.classList.toggle('on',p);W.tutup=p};
el.querySelector('.go').onclick=kunci;el.querySelector('.tg').onclick=()=>{biar=true;semak()};
const asal=EK.show;EK.show=id=>{asal(id);if(!MENU.includes(id)&&telefon.matches&&!biar)kunci();semak()};
telefon.addEventListener('change',semak);
new MutationObserver(semak).observe($('app'),{subtree:true,attributes:true,attributeFilter:['class'],childList:false});
}
