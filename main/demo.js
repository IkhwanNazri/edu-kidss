/* Versi demo sahaja (dimasukkan oleh demo.py): kunci bahagian penuh, halang salin yang mudah. EK.DEMO datang daripada demo.json */
{
const D=EK.DEMO,doc=document;
const css=doc.createElement('style');css.textContent=`body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input{-webkit-user-select:text;user-select:text}img{-webkit-user-drag:none;pointer-events:none}#home .tkr,#wtg{display:none!important}
.pg .kc span::after{content:'';position:absolute;inset:0;border-radius:26%;background:#3b1f6b8c url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round'%3E%3Crect x='5' y='11' width='14' height='10' rx='2.500' fill='%23fff'/%3E%3Cpath d='M8 11V7a4 4 0 0 1 8 0v4'/%3E%3C/svg%3E") center/44% no-repeat}.pg .kc b{opacity:.55}
#lblD{position:absolute;z-index:30;left:50%;top:0;transform:translateX(-50%);padding:1px 14px 2px;border-radius:0 0 12px 12px;background:#3b1f6bcc;color:#fff;font:800 12px/1.4 'Baloo 2',sans-serif;letter-spacing:.06em;pointer-events:none}`;doc.body.append(css);
const l=doc.createElement('div');l.id='lblD';l.textContent='VERSI DEMO';EK.$('app').append(l);
for(const n of['contextmenu','dragstart','selectstart'])doc.addEventListener(n,e=>{if(!e.target.closest||!e.target.closest('input'))e.preventDefault()});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['s','u','p'].includes(e.key.toLowerCase())){e.preventDefault();e.stopPropagation()}},true);
/* bahagian yang tiada dalam demo */
const show=EK.show;EK.show=id=>{if(id=='ws'&&!D.worksheet||id=='cr'&&!D.cerita||EK.NM[id]&&!D.game.includes(id)){EK.toast('Ada dalam versi penuh');return}show(id)};
/* tapak rasmi: kalau disalin ke laman lain, demo tak dibuka */
const h=location.hostname;if(D.tapak.length&&!D.tapak.some(t=>h==t||h.endsWith('.'+t))){doc.body.textContent='Demo EduKids hanya boleh dimainkan di '+D.tapak[0];throw new Error('tapak')}
}
