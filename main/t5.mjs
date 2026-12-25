import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const[w,h]of[[360,640],[360,800],[412,915],[720,800]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));await p.route(/^https:/,r=>r.abort());await p.addInitScript(()=>localStorage.setItem('edukids-main-1',JSON.stringify({name:'Ikhwan'})));await p.goto('file:///home/claude/main/dist.html');await p.screenshot({path:`h_${w}_${h}.png`})}
await b.close();
