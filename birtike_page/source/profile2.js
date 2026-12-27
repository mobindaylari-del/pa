// node profile2.js [preview.png] -> ../profile_v2_1080.png
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const star=(x,y,r,a='')=>`<g transform="translate(${x} ${y})" ${a}><rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}"/><rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" transform="rotate(45)"/></g>`;
const L=280,Rr=800,T=205,B=672; // body of the Arg
const rnd=s=>{const x=Math.sin(s*91.7)*4375.5;return x-Math.floor(x)};
let bricks='';for(let r=0,y=T+44;y<B;r++,y+=30)for(let x=L-(r%2)*34,i=0;x<Rr;x+=68,i++)bricks+=`<rect x="${x+2}" y="${y+2}" width="64" height="26" rx="4" fill="${['#F6DDB0','#F1D19B','#FAE6C2','#ECC78B'][Math.floor(rnd(r*13+i)*4)]}"/>`;
let tiles='';for(let x=L+23;x<Rr;x+=47.3)tiles+=star(x,T+21,9.5,'fill="#FBEBD0"');
let bgp='';for(let r=0;r<10;r++)for(let c=0;c<10;c++)bgp+=star(c*120+(r%2)*60,r*120,26,'fill="none" stroke="#FFD9A0" stroke-width="3"');
let ring='';for(let i=0;i<72;i++){const a=i*Math.PI/36;ring+=`<circle cx="${540+496*Math.cos(a)}" cy="${540+496*Math.sin(a)}" r="4.6"/>`}
let ntile='';for(let r=0;r<8;r++)for(let c=-2;c<3;c++)ntile+=star(540+c*52+(r%2)*26,330+r*50,11,'fill="none" stroke="#8FE3DC" stroke-width="3" opacity=".55"');
const bites=[[806,196,92],[712,214,58],[742,292,60],[806,322,62]];
const bc=(d,f)=>bites.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+d}" ${f}/>`).join('');
const arch='M446 674V452Q446 356 540 300Q634 356 634 452V674Z';
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080"><defs>
<radialGradient id="bg" cx=".5" cy=".4" r=".72"><stop offset="0" stop-color="#D2492C"/><stop offset=".55" stop-color="#A92F1F"/><stop offset="1" stop-color="#5E130F"/></radialGradient>
<radialGradient id="halo" cx=".5" cy=".42" r=".42"><stop offset="0" stop-color="#FFC46B" stop-opacity=".55"/><stop offset="1" stop-color="#FFC46B" stop-opacity="0"/></radialGradient>
<linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#B9741C"/><stop offset=".35" stop-color="#FFE3A0"/><stop offset=".6" stop-color="#F2B544"/><stop offset="1" stop-color="#9C5A12"/></linearGradient>
<linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE3A0"/><stop offset=".5" stop-color="#D8932E"/><stop offset="1" stop-color="#FFDD94"/></linearGradient>
<linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#8A3B10" stop-opacity=".42"/></linearGradient>
<linearGradient id="bot" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#7A2C0C" stop-opacity="0"/><stop offset="1" stop-color="#7A2C0C" stop-opacity=".4"/></linearGradient>
<linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B5E66"/><stop offset="1" stop-color="#17A2A0"/></linearGradient>
<filter id="ds" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="20" stdDeviation="20" flood-color="#2B0503" flood-opacity=".6"/></filter>
<filter id="bl"><feGaussianBlur stdDeviation="9"/></filter><filter id="b2"><feGaussianBlur stdDeviation="5"/></filter>
<clipPath id="body"><rect x="${L}" y="${T}" width="${Rr-L}" height="${B-T}" rx="20"/></clipPath><clipPath id="ar"><path d="${arch}"/></clipPath>
<mask id="m0"><rect width="1080" height="1080" fill="#fff"/>${bc(0,'fill="#000"')}</mask><mask id="m1"><rect width="1080" height="1080" fill="#fff"/>${bc(20,'fill="#000"')}</mask></defs>
<rect width="1080" height="1080" fill="url(#bg)"/><g opacity=".10">${bgp}</g><rect width="1080" height="1080" fill="url(#halo)"/>
<circle cx="540" cy="540" r="514" fill="none" stroke="url(#gg)" stroke-width="7"/><g fill="#F2B544">${ring}</g><circle cx="540" cy="540" r="478" fill="none" stroke="url(#gg)" stroke-width="4"/>
<g filter="url(#ds)"><path d="M392 640V728Q392 832 500 846Q514 850 514 872L506 962Q506 992 540 992T574 962L566 872Q566 850 580 846Q688 832 688 728V640H650V726Q650 776 604 782V640H566V786H514V640H476V782Q430 776 430 726V640Z" fill="url(#gold)" stroke="#7E430C" stroke-width="4"/></g>
<g filter="url(#ds)"><g mask="url(#m0)"><rect x="${L}" y="${T}" width="${Rr-L}" height="${B-T}" rx="20" fill="#C9692B"/></g></g>
<g mask="url(#m1)"><g clip-path="url(#body)"><rect x="${L}" y="${T}" width="${Rr-L}" height="${B-T}" fill="#CF9A58"/>${bricks}<rect x="${L}" y="${T}" width="${Rr-L}" height="42" fill="#128C8F"/>${tiles}<rect x="${L}" y="${T+42}" width="${Rr-L}" height="5" fill="url(#gg)"/>
<path d="${arch}" fill="none" stroke="#7A2C0C" stroke-opacity=".45" stroke-width="54" filter="url(#bl)"/><path d="${arch}" fill="none" stroke="url(#gg)" stroke-width="30"/><path d="${arch}" fill="url(#n)"/><g clip-path="url(#ar)">${ntile}<path d="${arch}" fill="none" stroke="#03282C" stroke-opacity=".75" stroke-width="44" filter="url(#bl)"/></g>
<rect x="${L}" y="${T}" width="${Rr-L}" height="${B-T}" fill="url(#sh)"/><rect x="${L}" y="${T}" width="${Rr-L}" height="${B-T}" fill="url(#bot)"/></g></g>
<g fill="#F2B544" stroke="#9C5A12" stroke-width="2"><circle cx="762" cy="246" r="15"/><circle cx="800" cy="300" r="10"/><circle cx="722" cy="205" r="9"/><circle cx="808" cy="206" r="7"/></g>
<g fill="none" stroke="#FFF3DC" stroke-width="13" stroke-linecap="round" opacity=".62" filter="url(#b2)" transform="translate(0 74) scale(1 .6)"><path d="M400 176Q372 146 400 118T400 66"/><path d="M500 172Q470 138 500 106T500 48"/><path d="M600 176Q572 146 600 118T600 66"/></g></svg>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage(),out=path.join(__dirname,'../profile_v2_1080.png');fs.writeFileSync(path.join(__dirname,'logo_v2.svg'),svg);
 await p.setViewportSize({width:1080,height:1080});await p.setContent(`<style>*{margin:0}svg{display:block}</style>${svg}`);await p.screenshot({path:out});
 if(process.argv[2]){const u='data:image/png;base64,'+fs.readFileSync(out).toString('base64');await p.setViewportSize({width:1000,height:740});await p.setContent(`<body style="margin:0;padding:20px;background:#fff"><style>img{border-radius:50%;margin:8px}</style><img width=680 src="${u}"><img width=110 src="${u}"><img width=44 src="${u}">`);await p.screenshot({path:process.argv[2]})}
 await b.close()})();
