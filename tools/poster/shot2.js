const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:2000},deviceScaleFactor:1.35});
for(const f of process.argv.slice(2)){await p.goto('file://'+f);await p.waitForTimeout(1500);await (await p.$('.p')).screenshot({path:f.replace('.html','.png')});}await b.close();})();
