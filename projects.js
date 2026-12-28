const r=(x,y,w,h,f,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
const c=(x,y,s,f)=>`<circle cx="${x}" cy="${y}" r="${s}" fill="${f}"/>`;
const p=(d,s,w,extra='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${extra}/>`;
const shape=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const blocks=(list,f,o=1,s=34)=>list.map(([x,y])=>r(x*s,y*s,s-3,s-3,f,`opacity="${o}" rx="4"`)).join('');
const rock=(x,y,s)=>c(x,y,s,'#b59a7a')+c(x-s*.3,y-s*.2,s*.25,'#7d6650')+c(x+s*.35,y+s*.3,s*.18,'#7d6650');
const round='stroke-linecap="round" stroke-linejoin="round"';

const art={
 calendar:r(240,30,130,120,'none','rx="16" stroke="#fff" stroke-width="8"')+p('M240 66h130M272 18v26M338 18v26','#fff',8,round)+[0,1,2].map(i=>r(262+i*34,84,20,20,i==1?'#ffd60a':'#fff','rx="4"')+r(262+i*34,114,20,20,i==2?'#ff5a4f':'#fff','rx="4"')).join('')+p('M60 590a50 50 0 0 1 88-28M160 610a50 50 0 0 1-88 28','#fff',12,round)+p('M150 528v36h-36M70 672v-36h36','#fff',12,round)+c(300,600,36,'#fff')+p('M300 564v22l20 14-8 24h-24l-8-24 20-14','#0e4a6b',5),
 grotrack:[0,14,22,44,52,70,92,100,118,130,152,160,184,204,212,234].map((x,i)=>r(80+x,560,i%3?5:11,100,'#fff')).join('')+p('M50 610H350','#ff453a',5)+c(312,120,46,'#ff453a')+c(348,120,46,'#ff453a')+p('M330 80q0-26 24-36','#30d158',9),
 walkjog:p('M-10 610C70 520 130 660 215 585S320 540 345 575','#fff',7,'stroke-dasharray="2 18" stroke-linecap="round"')+c(30,586,13,'#fff')+shape('M345 578c-30-34-26-62 0-62s30 28 0 62z','#ff9f0a')+c(345,540,9,'#0c5c42')+c(322,52,14,'#fff')+p('M316 72l-14 38 24 18-8 34M302 110l-22 24-26-4M313 80l-30 8-8 22M314 84l20 20 24-4','#fff',9,round)+p('M214 90h42M196 112h54M222 134h34','#fff',5,round),
 toolbox:'<g transform="rotate(40 318 80)">'+r(309,70,18,106,'#e0a458','rx="8"')+r(278,44,80,34,'#dfe3e8','rx="7"')+'</g><g transform="rotate(45 95 590)">'+r(83,560,24,116,'#dfe3e8','rx="12"')+shape('M95 505a36 36 0 0 0-14 69h28a36 36 0 0 0-14-69v30z','#dfe3e8')+r(84,497,22,36,'#7a3b0c')+c(95,658,5,'#7a3b0c')+'</g>'+shape('M180 590h150v34l-12-12-13 14-12-14-13 14-12-14-13 14-12-14-13 14-12-14-13 14-12-14-14 12z','#dfe3e8')+shape('M326 576h44q14 0 14 14v30q0 14-14 14h-44z','#e0a458')+r(342,592,26,26,'#7a3b0c','rx="10"'),
 pong:p('M0 42H400M0 662H400','#4f6bff',10)+p('M200 60V112M200 560V646','#fff',6,'stroke-dasharray="18 16"')+r(30,56,18,82,'#fff','rx="9"')+r(352,536,18,96,'#fff','rx="9"')+c(222,622,7,'#ff5a4f')+c(244,608,10,'#ff5a4f')+c(272,590,15,'#ff3b30')+c(302,100,32,'#fff')+p('M302 80l18 8q-2 23-18 34-16-11-18-34z','#12206b',7),
 galaxy:Array.from({length:24},(_,i)=>c((i*97)%400,(i*211)%700,i%4?1.5:2.6,'#fff')).join('')+rock(320,90,40)+rock(70,570,30)+shape('M300 540l16 52 26 26v14l-30-8h-24l-30 8v-14l26-26z','#c9ced6')+shape('M290 634h20l-10 50z','#ff9f0a')+p('M300 512v-26','#f5f56b',6,round),
 snake:Array.from({length:30},(_,i)=>p(`M${(i*83)%400} ${(i*149)%700}l4-12 3 12`,'#9be15d',2)).join('')+p('M-20 590H150V640H300','#2fbf4a',30,round)+c(300,630,6,'#fff')+c(300,650,6,'#fff')+c(302,630,3,'#000')+c(302,650,3,'#000')+c(320,110,28,'#e02424')+p('M320 84q2-14 14-18','#7a4a1f',6,round),
 tetris:Array.from({length:21},(_,i)=>r(0,i*34,24,31,'#5b7088')+r(376,i*34,24,31,'#5b7088')).join('')+[[0,.12],[2,.25],[4,.5],[6,1]].map(([dy,o])=>blocks([[7,dy],[8,dy],[9,dy],[8,dy-1]],'#a020f0',o*.9)).join('')+blocks([[1,19],[2,19],[2,18],[3,18]],'#7ee83a')+blocks([[5,19],[6,19],[7,19],[6,18]],'#d6d6d6'),
 tank:p('M0 96H92V30M400 130H316M0 530H74M0 650H100V700','#fff',12,round)+p('M150 92q40-60 90-30t76-14','#fff',5,'stroke-dasharray="3 14" stroke-linecap="round"')+shape('M312 34l44-4-20 38z','#ff6b4a')+'<g transform="translate(0 26)">'+r(216,590,160,44,'#d8d42a','rx="22"')+[240,276,316,352].map(x=>c(x,612,12,'#3f4718')).join('')+shape('M232 590l16-28h96l22 28z','#d8d42a')+shape('M262 562a34 30 0 0 1 68 0z','#8ed62f')+p('M270 546l-92-28','#8ed62f',15,round)+c(178,518,12,'#8ed62f')+c(178,518,5,'#3f4718')+'</g>'
};

const youtube=id=>'https://youtu.be/'+id;
const list=[
['Sports Calendar Sync','#0e4a6b','calendar','A free web app that adds the sports you follow to Apple or Google Calendar and keeps it up to date. Choose from 24 leagues and sports, narrow them to your teams, fighters, or weight classes, and subscribe once.',['Cloudflare Workers','Cloudflare KV','ESPN data'],'https://sportscalsync.dan-kulakouski.workers.dev/','Open the app'],
['GroTrack','#2a2a2e','grotrack','Scan a barcode with your webcam and keep track of what’s left, what’s in it, and when it expires. Made for HackOn 2.0.',['HTML, CSS, JavaScript','PHP and SQL','AWS']],
['WalkJog','#0c5c42','walkjog','An iOS app that taps or speaks to tell you when to run and when to walk, while tracking speed and distance.',['Swift','iOS','Haptics']],
['Community Toolbox','#7a3b0c','toolbox','Rent tools from other people. Built with a group at StarterHacks.',['HTML and CSS','PHP','MySQL'],'https://github.com/danielkulakouski/communitytoolbox','View the code'],
['Pong','#12206b','pong','The classic, played solo against the computer or head to head. Grab a shield, or set off the chaos power-up, which floods the screen with colour and throws in decoy balls so nobody knows which one is real. There’s a secret cheat code, too.',['Single player','Two players','Power-ups'],youtube('YlM9L3CRWuE')],
['Galaxy','#07070f','galaxy','Pilot a spaceship through an asteroid belt and blast the rocks before they hit you. Power-ups include a shield, asteroid slow motion, and a super beam that wipes out everything ahead.',['Space shooter','Power-ups'],youtube('l-UZeCvQ66E')],
['Snake','#2f5d14','snake','Eat apples to grow, steer clear of the poisoned ones that damage you, and don’t bite your own tail.',['Classic arcade','Poison apples'],youtube('pcbRR47tcm8')],
['Tetris','#0d0d12','tetris','The classic falling-block puzzle, finished with fading animations.',['Puzzle','Animations'],youtube('XPvklOyH-a4')],
['Tank Trouble','#3f4718','tank','Two players hunt each other through a maze until one tank is left standing. Pick your own base and turret colours, and watch out for the remote-controlled missile.',['Two players','Custom tanks','Power-ups'],youtube('CHdsMituwx0')]
];
document.querySelector('#track').insertAdjacentHTML('beforeend',list.map(([name,colour,key,blurb,tags,link,label],i)=>`<article class="slide card" style="--c:${colour}">
<svg class="scene" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[key]}</svg>
<span class="num">${String(i+1).padStart(2,'0')}</span><h3>${name}</h3>
<div><h4>About</h4><p>${blurb}</p></div>
<div><h4>${i<4?'Built with':'Features'}</h4><ul>${tags.map(t=>`<li>${t}</li>`).join('')}</ul></div>
${link?`<a class="btn" href="${link}" target="_blank" rel="noopener">${label||'Watch the demo'}</a>`:''}</article>`).join(''));

document.head.insertAdjacentHTML('beforeend',`<style>
.scene{position:absolute;inset:0;width:100%;height:100%;z-index:-1;opacity:.42}
.num{-webkit-text-stroke:0;color:#fff6}
.pattern{position:absolute;z-index:-1;left:calc(-1*var(--w));top:calc(-1*var(--h));width:calc(100% + var(--w));height:calc(100% + var(--h));opacity:.09;pointer-events:none;animation:drift 24s linear infinite}
@keyframes drift{to{transform:translate(var(--w),var(--h))}}
</style>`);

// section backgrounds (one distinct pattern each) and soccer ball
const line=(d,w=3)=>p(d,'currentColor',w,round);
const box=(x,y,w,h,rx)=>r(x,y,w,h,'none',`rx="${rx}" stroke="currentColor" stroke-width="2.5"`);
const tiles={
 about:[260,200,line('M16 24h70M100 24h40M40 56h110M40 88h50M104 88h90M64 120h76M40 152h130M16 184h30',9)],
 experience:[220,220,line('M0 180H70V70H180V0M180 220v-40h40',3)+c(70,180,9,'currentColor')+c(70,70,9,'currentColor')+c(180,70,9,'currentColor')],
 interests:[240,240,c(36,40,14,'currentColor')+line('M150 30l22 38h-44zM60 160l26 26M86 160l-26 26M180 150q14-18 28 0t28 0M110 100h24',6)],
 toolkit:[108,108,box(10,10,88,88,18)+box(22,18,64,62,12)],
 resume:[320,260,box(40,30,130,176,10)+line('M62 66h60M62 92h86M62 116h86M62 140h52M230 190l14 14 30-32',5)]
};
function decorate(){
  for(const [id,[w,h,inner]] of Object.entries(tiles))
    document.getElementById(id).insertAdjacentHTML('beforeend',`<svg class="pattern" aria-hidden="true" style="--w:${w}px;--h:${h}px"><pattern id="bg-${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${inner}</pattern><rect width="100%" height="100%" fill="url(#bg-${id})"/></svg>`);
  document.querySelector('.pop').innerHTML='<circle cx="16" cy="44" r="8" fill="#fff" stroke="none"/><path d="M16 40.8l3 2.2-1.15 3.55h-3.7L13 43z" fill="#157347" stroke="none"/><path d="M16 40.8V37M19 43l3.6-1.2M17.85 46.55l2.2 3M14.15 46.55l-2.2 3M13 43l-3.6-1.2" stroke="#157347" stroke-width=".9"/><path d="M14 36.3l2 1.5 2-1.5M22.6 39.5l-.4 2.4 1.7 1.6M21.5 48.8l-2.4.2-.8 2.5M10.5 48.8l2.4.2.8 2.5M9.4 39.5l.4 2.4-1.7 1.6" stroke="#157347" stroke-width="1.3"/>';
}
addEventListener('load',decorate);
