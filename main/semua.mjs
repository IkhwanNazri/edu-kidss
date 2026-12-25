/* node semua.mjs folder dist.html bahagian jumlah [id,id] : buka setiap game, ambil gambar, ukur masa lukis */
import {chromium} from 'playwright';import fs from 'fs';
const [,,dir,html,i,n,only]=process.argv;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:360,height:640}});let id='';p.on('pageerror',e=>console.log('ERR',id,e.message));p.on('console',m=>m.type()=='error'&&!/ERR_FAILED/.test(m.text())&&console.log('C',id,m.text().slice(0,600)));
await p.route(/^https:/,r=>r.request().url().includes('three.min')?r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')}):r.abort());
await p.addInitScript(()=>{let s=12345;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;localStorage.setItem('edukids-main-1',JSON.stringify({name:'Ikhwan',credit:300,dj:1,snd:false}))});
await p.goto('file://'+html);await p.evaluate(()=>EK.w3.fast=true);await p.waitForSelector('#utama.d3,#home.d3',{timeout:60000});
const ids=only?only.split(','):await p.evaluate(()=>['home',...Object.keys(EK.NM)]);const O={};
for(const k of ids.filter((_,j)=>only||j%n==i)){id=k;try{if(k!='home'){await p.evaluate(k=>EK.show(k),k);await p.waitForFunction(k=>EK.w3.cur&&document.querySelector('#'+k+' canvas#gl'),k,{timeout:25000})}
await p.waitForTimeout(900);const q=await p.evaluate(()=>{const w=EK.w3;w.stop();const gl=w.rd.getContext(),px=new Uint8Array(4);w.render();const t=performance.now();for(let i=0;i<4;i++){w.render();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)}const I=w.rd.info.render;return[Math.round((performance.now()-t)/4),I.calls,I.triangles]});O[k]=q;
await p.evaluate(()=>EK.w3.render());await p.screenshot({path:`${dir}/${k}.png`,timeout:60000});await p.evaluate(()=>{EK.w3.go2();EK.show('home')});await p.waitForTimeout(150)}catch(e){console.log('GAGAL',k,e.message.slice(0,150))}}
fs.writeFileSync(`${dir}/m${i}.json`,JSON.stringify(O));await b.close();
