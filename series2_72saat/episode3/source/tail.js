const order=TL.scenes.map(s=>s.name);
const ELS={};
order.forEach((n,i)=>{ ELS[n]=mk(n,SC[n].build(),i+1); });
(function(){ const c=document.createElement('canvas'); c.width=c.height=256; const x=c.getContext('2d'); const im=x.createImageData(256,256);
 let s=1; for(let i=0;i<im.data.length;i+=4){ s=(s*16807)%2147483647; const v=s%255; im.data[i]=im.data[i+1]=im.data[i+2]=v; im.data[i+3]=255; } x.putImageData(im,0,0);
 $('grain').style.backgroundImage=`url(${c.toDataURL()})`; $('grain').style.backgroundSize='512px 512px'; })();
const TAGN={you:'تو',kemal:'آقا کمال',hatice:'خانم معلم',bardia:'بردیا',moradi:'آقای مرادی',elnaz:'الناز',kiyan:'کیان',pa:'بلندگوی پاساژ'};
const TAGX=window.TAGX||{}, CAPTOP=Object.assign({choice:1600,end:1690},window.CAPTOP||{}), NOCAP=window.NOCAP||[];
let curLine=-1;
function capTop(n){ return CAPTOP[n]||1430; }
function lineWin(l){ const end=l.e+Math.min(l.gap,0.55)*0.85; const sc0=sceneOf(l.scene); const first=linesOf(l.scene)[0]===l; const cs=first?Math.max(l.s-0.1, sc0.s+SC[l.scene].fade*0.85):l.s-0.1; return [cs,end]; }
function renderCaption(T){
  let idx=-1; for(let i=0;i<TL.lines.length;i++){ const [cs,end]=lineWin(TL.lines[i]); if(T>=cs && T<=end) idx=i; }
  const cap=$('cap'), line=$('capline'), tag=$('tag');
  if(idx!==curLine){ curLine=idx; line.innerHTML=''; if(idx>=0){ const l=TL.lines[idx];
      l.words.forEach((w,j)=>{ const s=document.createElement('span'); s.className='w'; s.textContent=w.w; line.appendChild(s); if(j<l.words.length-1) line.appendChild(document.createTextNode(' ')); });
      tag.className='tag '+(l.who==='narr'?'':l.who); tag.textContent=(TAGX[l.scene]&&TAGX[l.scene][l.who])||TAGN[l.who]||''; } }
  if(idx<0||NOCAP.includes(TL.lines[idx].scene)){ cap.style.opacity=0; return; }
  const l=TL.lines[idx]; cap.style.top=capTop(l.scene)+'px';
  const [cs,end]=lineWin(l); const ap=seg(T,cs,cs+0.15), dp=1-seg(T,end-0.12,end);
  cap.style.opacity=ap*dp; cap.style.transform=`translateY(${(1-eo(ap))*14}px)`;
  tag.style.opacity=l.who==='narr'?0:1;
  const spans=line.querySelectorAll('.w');
  l.words.forEach((w,j)=>{ const s=spans[j]; const on=T>=w.s-0.02; const cur=T>=w.s-0.02&&T<w.e;
    s.style.color= on? (w.k?'#ffb02e':'#ffffff') : 'rgba(255,255,255,.36)';
    const pp=seg(T,w.s-0.02,w.s+0.12); s.style.transform= cur? `translateY(${-4*Math.sin(pp*Math.PI)}px) scale(${1+0.06*Math.sin(pp*Math.PI)})`:'none'; });
}
const HUD=window.HUD||null;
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
  const ch=sceneOf('choice'); const ho=seg(T,0.5,0.9)*(1-seg(T,ch.s-0.2,ch.s));
  $('hdr').style.opacity=ho*(window.HDRHIDE&&window.HDRHIDE(T)?0:1);
  if(HUD){ const h0=sceneOf(HUD.from).s+(HUD.delay||0); const a=seg(T,h0,h0+0.3)*(1-seg(T,ch.s-0.2,ch.s)); const hd=$('hud'); hd.style.opacity=a;
    const sec=Math.max(0,Math.floor((HUD.base||0)+(T-h0))); const p2=n=>String(n).padStart(2,'0'); $('hudt').textContent=`${p2(Math.floor(sec/3600))}:${p2(Math.floor(sec%3600/60))}:${p2(sec%60)}`;
    hd.querySelector('.rd').style.opacity=(Math.floor(T*2)%2)?1:.25; }
  const f=Math.floor(T*30); $('grain').style.transform=`translate(${-hash(f)*200}px,${-hash(f+1)*200}px)`;
  const fl=Math.max(seg(T,ch.s-0.2,ch.s)*(1-seg(T,ch.s,ch.s+0.45)), 0); $('flash').style.opacity=fl*0.95;
  $('black').style.opacity=1-seg(T,0,0.25);
};
window.READY=document.fonts.ready.then(()=>{ seek(0); return true; });
