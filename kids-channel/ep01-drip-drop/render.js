// node render.js <layout> <out.mp4> <startFrame> <endFrame> [fps]
// Renders frames [start,end) of the scene and pipes them straight into ffmpeg (video only).
const {chromium}=require('playwright'); const {spawn}=require('child_process');
const [,, layout, out, s, e, fpsS]=process.argv; const fps=+fpsS||30;
(async()=>{
  const W=layout==='vert'?1080:1920, H=layout==='vert'?1920:1080;
  const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-',
    '-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:W,height:H}});
  p.on('pageerror',x=>console.log('ERR',x.message));
  await p.goto('file://'+__dirname+'/index.html?layout='+layout); await p.evaluate(()=>window.READY);
  for(let f=+s; f<+e; f++){
    await p.evaluate(t=>seek(t), f/fps);
    const buf=await p.screenshot({type:'jpeg',quality:95});
    if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
    if(f%300===0) console.log(layout,'frame',f);
  }
  await b.close(); ff.stdin.end(); await new Promise(r=>ff.on('close',r));
})();
