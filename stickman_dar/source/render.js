// node render.js <outdir> [t1,t2,...]   (no times = all frames; workers in parallel)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const out=process.argv[2],ts=process.argv[3];fs.mkdirSync(out,{recursive:true});const b=await chromium.launch({args:['--allow-file-access-from-files']});
 const open=async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>window.ready.then(()=>0));return p};
 const p0=await open(),D=await p0.evaluate(()=>DUR);fs.writeFileSync(path.join(__dirname,'events.json'),JSON.stringify(await p0.evaluate(()=>events())));
 const jobs=ts?ts.split(',').map(t=>[+t,`t${t}.jpg`]):Array.from({length:Math.round(D*30)},(_,i)=>[i/30,String(i).padStart(4,'0')+'.jpg']);let k=0;const s=Date.now();
 await Promise.all([p0,...await Promise.all([open(),open(),open()])].map(async p=>{while(k<jobs.length){const [t,n]=jobs[k++];const d=await p.evaluate(t=>{render(t);return cv.toDataURL('image/jpeg',.985)},t);fs.writeFileSync(path.join(out,n),Buffer.from(d.slice(23),'base64'))}}));
 console.log(jobs.length,'frames',(Date.now()-s)/1000,'s');await b.close()})();
