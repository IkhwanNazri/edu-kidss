/* telefon melintang: habis game atau tekan Balik mesti sampai ke menu. HT=<fail html> node g_arah.mjs */
import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':'/opt/pw-browsers/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const cx=await b.newContext({viewport:{width:360,height:740},hasTouch:true,isMobile:true}),p=await cx.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/^https:/,r=>r.request().url().includes('three.min')?r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')}):r.abort());
/* telefon yang enggan dikunci arahnya, macam iPhone atau dalam bingkai */
await p.addInitScript(()=>{localStorage.getItem('edukids-main-1')||localStorage.setItem('edukids-main-1',JSON.stringify({name:'Uji',wk:0,credit:300,snd:false}));Element.prototype.requestFullscreen=()=>Promise.reject(new Error('x'))});
await p.goto('file://'+process.env.HT);await p.evaluate(()=>EK.w3.fast=true);await p.waitForSelector('#utama.d3',{timeout:60000});
const st=()=>p.evaluate(()=>({skrin:document.querySelector('.scr.on').id,pusing:document.querySelector('#pusing').classList.contains('on'),teks:document.querySelector('#pusing.on b')?.textContent}));
const gambar=n=>p.screenshot({path:`ar_${n}.png`});
await p.evaluate(()=>EK.show('zo'));await p.waitForTimeout(400);console.log('game, telefon menegak',await st());
await p.setViewportSize({width:740,height:360});await p.waitForTimeout(700);await p.waitForFunction(()=>EK.w3.cur==EK.zo.stt,null,{timeout:40000});console.log('game, melintang',await st());
await p.evaluate(()=>EK.zo.tamat('Siap','ujian'));await p.waitForTimeout(400);await gambar('tamat');
for(const q of await p.$$('#sheet button')){const t=await q.textContent();if(/menu|peta/i.test(t)){console.log('tekan',t);await q.tap();break}}
await p.waitForTimeout(900);console.log('lepas tekan Menu',await st());await gambar('menu');
if((await st()).pusing){await p.tap('#pusing .go');await p.waitForTimeout(1600);console.log('  tekan Pusing sekarang',await st());if((await st()).pusing){await p.tap('#pusing .tg');await p.waitForTimeout(400);console.log('  tekan Terus melintang',await st())}}
await p.evaluate(()=>EK.show('zo'));await p.waitForTimeout(900);if(!(await st()).pusing){await p.tap('#zo [data-back]');await p.waitForTimeout(600);console.log('butang Balik',await st())}
await p.evaluate(()=>EK.show('pz'));await p.waitForTimeout(600);console.log('game meja, melintang',await st());if((await st()).pusing){await p.tap('#pusing .go');await p.waitForTimeout(1700);console.log('  selepas butang',await st())}
for(const k of['utama','ws','wt','me']){await p.evaluate(k=>EK.show(k),k);await p.waitForTimeout(800);await gambar(k);console.log(await st())}
await b.close();
