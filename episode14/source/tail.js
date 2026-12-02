const order=TL.scenes.map(s=>s.name);
const ELS={};
order.forEach((n,i)=>{ ELS[n]=mk(n,SC[n].build(),i+1); });

// grain texture
(function(){ const c=document.createElement('canvas'); c.width=c.height=256; const x=c.getContext('2d'); const im=x.createImageData(256,256);
 let s=1; for(let i=0;i<im.data.length;i+=4){ s=(s*16807)%2147483647; const v=s%255; im.data[i]=im.data[i+1]=im.data[i+2]=v; im.data[i+3]=255; } x.putImageData(im,0,0);
 $('grain').style.backgroundImage=`url(${c.toDataURL()})`; $('grain').style.backgroundSize='512px 512px'; })();

// captions
let curLine=-1;
function capTop(n){ return {choice:1600,end:1690,plate:1700,sms:1600,teaser:1600,bag7:1600,sms7:1600,envelope:1650,pen:1600}[n]||1430; }
function renderCaption(T){
  let idx=-1;
  for(let i=0;i<TL.lines.length;i++){ const l=TL.lines[i]; const end=l.e+Math.min(l.gap,0.55)*0.85; const sc0=sceneOf(l.scene); const first=linesOf(l.scene)[0]===l; const cs=first?Math.max(l.s-0.1, sc0.s+SC[l.scene].fade*0.85):l.s-0.1; if(T>=cs && T<=end){ idx=i; } }
  const cap=$('cap'), line=$('capline'), tag=$('tag');
  if(idx!==curLine){ curLine=idx; line.innerHTML=''; if(idx>=0){ const l=TL.lines[idx];
      l.words.forEach((w,j)=>{ const s=document.createElement('span'); s.className='w'; s.textContent=w.w; line.appendChild(s); if(j<l.words.length-1) line.appendChild(document.createTextNode(' ')); });
      tag.className='tag '+(l.who==='narr'?'':l.who); tag.textContent=({landlady:'مهین خانم',you:'تو',behrouz:'بهروز',phone:'پشتِ تلفن',bphone:'بهروز · تلفن',mansour:'منصور',leila:'لیلا',bdoor:'بهروز · پشتِ در',lphone:'لیلا · پشتِ در',kamran:'کامران سعادت',eng:'کارشناس'})[l.who]||''; } }
  if(idx<0||['facts','final'].includes(TL.lines[idx].scene)){ cap.style.opacity=0; return; }
  const l=TL.lines[idx]; cap.style.top=capTop(l.scene)+'px';
  const end=l.e+Math.min(l.gap,0.55)*0.85; const sc0=sceneOf(l.scene); const first=linesOf(l.scene)[0]===l;
  const cs=first?Math.max(l.s-0.1, sc0.s+SC[l.scene].fade*0.85):l.s-0.1; const ap=seg(T,cs,cs+0.15), dp=1-seg(T,end-0.12,end);
  cap.style.opacity=ap*dp; cap.style.transform=`translateY(${(1-eo(ap))*14}px)`;
  tag.style.opacity=l.who==='narr'?0:1;
  const spans=line.querySelectorAll('.w');
  l.words.forEach((w,j)=>{ const s=spans[j]; const on=T>=w.s-0.02; const cur=T>=w.s-0.02&&T<w.e;
    const spoken = l.who==='landlady' ? '#ffc6cc' : (w.k?'#f5a524':'#ffffff');
    s.style.color= on? spoken : 'rgba(255,255,255,.36)';
    const pp=seg(T,w.s-0.02,w.s+0.12); s.style.transform= cur? `translateY(${-4*Math.sin(pp*Math.PI)}px) scale(${1+0.06*Math.sin(pp*Math.PI)})`:'none'; });
}

window.seek=function(T){
  TL.scenes.forEach((sc,i)=>{ const el=ELS[sc.name]; const f=SC[sc.name].fade;
    const next=TL.scenes[i+1]; const outEnd= next? next.s+SC[next.name].fade : TL.total+1;
    const vis = T>=sc.s-0.001 && T<outEnd;
    if(!vis){ el.style.display='none'; return; }
    el.style.display='block';
    el.style.opacity = i===0?1:eio(seg(T,sc.s,sc.s+f));
    SC[sc.name].update(T,sc,el);
  });
  renderCaption(T);
  // header
  const ch=sceneOf('choice')||sceneOf('facts'); const ho=seg(T,0.5,0.9)*(1-seg(T,ch.s-0.2,ch.s));
  $('hdr').style.opacity=ho;
  // grain shift
  const f=Math.floor(T*30); $('grain').style.transform=`translate(${-hash(f)*200}px,${-hash(f+1)*200}px)`;
  // flash before choice
  const fl=Math.max(seg(T,ch.s-0.2,ch.s)*(1-seg(T,ch.s,ch.s+0.45)), 0); $('flash').style.opacity=fl*0.95;
  // fade in from black at start
  $('black').style.opacity=1-seg(T,0,0.25);
};
window.READY=document.fonts.ready.then(()=>{ seek(0); return true; });
