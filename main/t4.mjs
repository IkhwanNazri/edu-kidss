import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:360,height:640}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/^https:/,r=>r.request().url().includes('three.min')?r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')}):r.abort());
await p.addInitScript(()=>localStorage.getItem('edukids-main-1')||localStorage.setItem('edukids-main-1',JSON.stringify({name:'Ikhwan',kid:1,exl:3,credit:120,stamp:10})));
await p.goto('file:///home/claude/main/dist.html');const s=n=>p.screenshot({path:'z_'+n+'.png'});
await s('1home');await p.click('[data-tab=me]');await s('2me');await p.click('#lc');await p.fill('#ri','ekabc23');await p.click('#rg');console.log(await p.evaluate(()=>[EK.S.credit,EK.S.friend,EK.S.stamp].join()));
await p.evaluate(()=>EK.show('co'));await p.click('[data-k=rama]');await p.click('[data-m=brush]');const c=await p.locator('#cc').boundingBox();await p.mouse.move(c.x+c.width*.2,c.y+c.height*.25);await p.mouse.down();for(let i=0;i<30;i++)await p.mouse.move(c.x+c.width*(.2+.02*i),c.y+c.height*(.25+.08*Math.sin(i)));await p.mouse.up();await p.click('[data-m=fill]');await p.mouse.click(c.x+c.width*.75,c.y+c.height*.7);await s('3co');
await p.evaluate(()=>EK.show('fl'));await p.click('[data-k=jw]');await s('4fl');await p.evaluate(()=>EK.show('bo'));await p.click('#m2');await p.waitForTimeout(300);await s('5bo');
await p.evaluate(()=>EK.show('ex'));await p.waitForSelector('#eg');await p.evaluate(()=>EK.ex.stop());await s('6menu');await p.evaluate(()=>{document.querySelector('[data-s=jw]').click();document.getElementById('eg').click();EK.ex.stop();for(let i=0;i<20;i++)EK.ex.tick(.03);EK.ex.render()});await s('7ex');
// uji menang + robot berkecai
await p.evaluate(()=>{EK.ex.st.got=6;EK.ex.kid.position.set(0,0,-57);for(let i=0;i<20;i++)EK.ex.tick(.03)});await p.waitForTimeout(4400);await p.evaluate(()=>{for(let i=0;i<60;i++)EK.ex.tick(.03);EK.ex.st.hit=7;EK.ex.render()});await p.waitForTimeout(1900);await s('8jw');
await p.evaluate(()=>{const e=EK.ex;e.throwTo(e.discs.find(d=>d.t==e.st.a));for(let i=0;i<18;i++)e.tick(.03)});await p.waitForTimeout(750);await p.evaluate(()=>{for(let i=0;i<14;i++)EK.ex.tick(.03);EK.ex.render()});await s('9win');
await b.close();
