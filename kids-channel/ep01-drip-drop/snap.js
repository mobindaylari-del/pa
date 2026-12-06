// node snap.js <layout> <outDir> t1 t2 ...   -> preview stills
const {chromium}=require('playwright');
const [,, layout, out, ...ts]=process.argv;
(async()=>{
  const W=layout==='vert'?1080:1920, H=layout==='vert'?1920:1080;
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:W,height:H}});
  p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>m.type()==='error'&&console.log('CONSOLE',m.text()));
  await p.goto('file://'+__dirname+'/index.html?layout='+layout); await p.evaluate(()=>window.READY);
  for(const t of ts){ await p.evaluate(t=>seek(t),+t); await p.screenshot({path:`${out}/${layout}_${t}.jpg`,type:'jpeg',quality:85}); }
  await b.close();
})();
