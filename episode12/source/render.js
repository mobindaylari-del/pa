const {chromium}=require('playwright');
const [,, outDir, startS, endS, fpsS] = process.argv;
const fps=+fpsS||30;
(async()=>{
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto('file://'+__dirname+'/index.html'); await p.evaluate(()=>window.READY);
  for(let f=+startS; f<+endS; f++){
    await p.evaluate(t=>seek(t), f/fps);
    await p.screenshot({path:`${outDir}/f_${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});
    if(f%100===0) console.log('frame',f);
  }
  await b.close();
})();
