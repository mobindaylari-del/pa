// node make.js  -> profile + highlight covers (PNG) in the parent folder
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const R='#B23A26',D='#8C2A1A',C='#FBEBD0',O='#F0B347';
const bg=(w,h)=>`<rect width="${w}" height="${h}" fill="${R}"/>`;
// the Arg of Tabriz: massive brick block with a tall arched niche, held on a fork, one bite missing
const logo=`<defs><mask id="m"><rect width="1080" height="1080" fill="#fff"/>
 <g fill="#000"><circle cx="742" cy="232" r="76"/><circle cx="672" cy="300" r="62"/><circle cx="764" cy="352" r="70"/><circle cx="700" cy="215" r="60"/><circle cx="800" cy="270" r="80"/></g></mask></defs>
 <g stroke="${C}" stroke-linecap="round" fill="none"><path d="M540 760V960" stroke-width="46"/><path d="M416 650V715Q416 800 540 800T664 715V650" stroke-width="38"/><path d="M540 650V800" stroke-width="38"/></g>
 <g mask="url(#m)"><path d="M300 668V250Q300 226 324 226H756Q780 226 780 250V668Q780 690 758 690H322Q300 690 300 668Z" fill="${C}" stroke="${R}" stroke-width="22"/>
 <path d="M448 690V452Q448 372 540 326Q632 372 632 452V690Z" fill="${D}"/><path d="M448 690V452Q448 372 540 326Q632 372 632 452V690" fill="none" stroke="${O}" stroke-width="16"/>
 <g stroke="${R}" stroke-width="11" stroke-linecap="round" opacity=".55"><path d="M338 300H412M352 366H398M338 432H408M352 498H408M338 564H408M352 630H398M676 432H742M676 498H728M676 564H742M682 630H728M470 278H560"/></g></g>
 <g fill="${O}"><circle cx="806" cy="196" r="17"/><circle cx="846" cy="262" r="11"/><circle cx="764" cy="150" r="10"/></g>`;
const petals=Array.from({length:8},(_,i)=>`<circle cx="${540+128*Math.cos(i*Math.PI/4)}" cy="${960+128*Math.sin(i*Math.PI/4)}" r="66"/>`).join('');
const almonds=Array.from({length:8},(_,i)=>`<ellipse cx="540" cy="838" rx="15" ry="32" transform="rotate(${i*45} 540 960)"/>`).join('');
const icons={
 '1-khiabooni':`<path d="M350 1150L730 770" stroke="${O}" stroke-width="22" stroke-linecap="round"/><g fill="${C}" stroke="${R}" stroke-width="12"><rect x="-62" y="-52" width="124" height="104" rx="34" transform="translate(445 1055) rotate(-45)"/><rect x="-62" y="-52" width="124" height="104" rx="34" transform="translate(540 960) rotate(-45)"/><rect x="-62" y="-52" width="124" height="104" rx="34" transform="translate(635 865) rotate(-45)"/></g>`,
 '2-restaurant':`<path d="M350 1040A190 190 0 0 1 730 1040Z" fill="${C}"/><circle cx="540" cy="832" r="24" fill="${O}"/><path d="M320 1082H760" stroke="${O}" stroke-width="30" stroke-linecap="round"/><path d="M412 1000A140 140 0 0 1 490 908" stroke="${R}" stroke-width="16" stroke-linecap="round" fill="none"/>`,
 '3-shirini':`<g fill="${C}">${petals}<circle cx="540" cy="960" r="130"/></g><g fill="${R}" opacity=".8">${almonds}</g><circle cx="540" cy="960" r="44" fill="${O}"/>`,
 '4-zire-gheymat':`<g transform="rotate(-35 540 960)"><path d="M400 860H640L752 960L640 1060H400Q376 1060 376 1036V884Q376 860 400 860Z" fill="${C}"/><circle cx="664" cy="960" r="24" fill="${R}"/></g><path d="M478 958V1052M438 1018L478 1058L518 1018" stroke="${R}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
 '5-addressha':`<path d="M540 1160Q400 1010 400 905A140 140 0 0 1 680 905Q680 1010 540 1160Z" fill="${C}"/><path d="M490 962V900Q490 868 540 842Q590 868 590 900V962Z" fill="${R}"/><path d="M450 1186H630" stroke="${O}" stroke-width="20" stroke-linecap="round"/>`};
(async()=>{const b=await chromium.launch(),p=await b.newPage(),out=path.join(__dirname,'..');
 const shot=async(w,h,body,f)=>{const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;await p.setViewportSize({width:w,height:h});await p.setContent(`<style>*{margin:0}svg{display:block}</style>${svg}`);await p.screenshot({path:path.join(out,f)});return svg};
 fs.writeFileSync(path.join(__dirname,'logo.svg'),await shot(1080,1080,bg(1080,1080)+'<g transform="translate(540 540) scale(1.17) translate(-540 -572)">'+logo+'</g>','profile_1080.png'));
 for(const k in icons)await shot(1080,1920,bg(1080,1920)+'<g transform="translate(540 960) scale(1.4) translate(-540 -960)">'+icons[k]+'</g>',`highlight_${k}.png`);
 if(process.argv[2]){const u=f=>'data:image/png;base64,'+fs.readFileSync(path.join(out,f)).toString('base64');await p.setViewportSize({width:1100,height:560});
  await p.setContent(`<body style="margin:0;background:#fff;padding:20px;width:1060px"><style>.c{border-radius:50%;object-fit:cover;margin:8px}</style><img class=c width=360 height=360 src="${u('profile_1080.png')}"><img class=c width=110 height=110 src="${u('profile_1080.png')}"><img class=c width=40 height=40 src="${u('profile_1080.png')}"><br>${Object.keys(icons).map(k=>`<img class=c width=130 height=130 src="${u(`highlight_${k}.png`)}">`).join('')}</body>`);await p.screenshot({path:process.argv[2]})}
 await b.close()})();
