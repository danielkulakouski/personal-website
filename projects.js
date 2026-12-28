const r=(x,y,w,h,f,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
const c=(x,y,s,f)=>`<circle cx="${x}" cy="${y}" r="${s}" fill="${f}"/>`;
const p=(d,s,w,extra='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${extra}/>`;
const blocks=(list,f,o=1,s=34)=>list.map(([x,y])=>r(x*s,y*s,s-3,s-3,f,`opacity="${o}" rx="4"`)).join('');
const rock=(x,y,s)=>c(x,y,s,'#b59a7a')+c(x-s*.3,y-s*.2,s*.25,'#7d6650')+c(x+s*.35,y+s*.3,s*.18,'#7d6650');

const art={
 grotrack:[0,14,22,44,52,70,92,100,118,130,152,160,184,204,212,234].map((x,i)=>r(80+x,560,i%3?5:11,100,'#fff')).join('')+p('M50 610H350','#ff453a',5)+c(312,120,46,'#ff453a')+c(348,120,46,'#ff453a')+p('M330 80q0-26 24-36','#30d158',9),
 walkjog:p('M-10 610C70 520 130 660 215 585S320 540 345 575','#fff',7,'stroke-dasharray="2 18" stroke-linecap="round"')+c(30,586,13,'#fff')+'<path d="M345 578c-30-34-26-62 0-62s30 28 0 62z" fill="#ff9f0a"/>'+c(345,540,9,'#0c5c42')+c(322,52,14,'#fff')+p('M316 72l-14 38 24 18-8 34M302 110l-22 24-26-4M313 80l-30 8-8 22M314 84l20 20 24-4','#fff',9,'stroke-linecap="round" stroke-linejoin="round"')+p('M214 90h42M196 112h54M222 134h34','#fff',5,'stroke-linecap="round"'),
 toolbox:p('M290 70l60 60M270 90l40-40 24 24-40 40z','#fff',14)+p('M60 640l90-90a40 40 0 1 0-20-20l-90 90z','#fff',8)+p('M230 620h130l-20 40-12-12-14 14-14-14-14 14-14-14-14 14z','#fff',6),
 pong:p('M200 0V112M200 540V700','#fff',7,'stroke-dasharray="18 16"')+r(30,26,18,96,'#fff','rx="9"')+r(352,528,18,96,'#fff','rx="9"')+c(96,590,7,'#ff5a4f')+c(120,576,10,'#ff5a4f')+c(150,560,15,'#ff3b30')+c(300,74,36,'#fff')+p('M300 52l20 8q-2 26-20 38-18-12-20-38z','#12206b',7)+c(236,620,13,'#ffd60a')+c(56,540,13,'#30d158')+c(130,70,13,'#ff375f'),
 galaxy:Array.from({length:70},(_,i)=>c((i*97)%400,(i*211)%700,i%5?1.3:2.4,'#fff')).join('')+rock(330,90,42)+rock(70,150,22)+rock(360,330,26)+rock(40,520,34)+rock(250,40,14)+'<path d="M300 540l16 52 26 26v14l-30-8h-24l-30 8v-14l26-26z" fill="#c9ced6"/><path d="M290 634h20l-10 56z" fill="#ff9f0a"/>'+p('M300 500v-24M300 430v-24','#f5f56b',6),
 snake:Array.from({length:160},(_,i)=>p(`M${(i*83)%400} ${(i*149)%700}l4-12 3 12`,'#9be15d',2)).join('')+p('M-20 600H170V650H330','#2fbf4a',30,'stroke-linejoin="round" stroke-linecap="round"')+p('M-20 600H170V650H318','#14632a',12,'stroke-dasharray="10 14"')+c(330,640,7,'#fff')+c(330,660,7,'#fff')+c(332,640,3,'#000')+c(332,660,3,'#000')+c(320,120,26,'#e02424')+p('M320 96q2-14 14-18','#7a4a1f',6)+c(70,140,26,'#b6e34a')+c(60,134,6,'#7a1010')+c(80,134,6,'#7a1010')+p('M58 154l8-5 8 5 8-5','#7a1010',4),
 tetris:Array.from({length:21},(_,i)=>r(0,i*34,24,31,'#5b7088')+r(376,i*34,24,31,'#5b7088')).join('')+[[0,.12],[2,.25],[4,.5],[6,1]].map(([dy,o])=>blocks([[7,dy],[8,dy],[9,dy],[8,dy-1]],'#a020f0',o*.9)).join('')+blocks([[1,19],[2,19],[2,18],[3,18]],'#7ee83a')+blocks([[5,19],[6,19],[7,19],[6,18]],'#d6d6d6'),
 tank:p('M0 96H92V30M400 130H316M0 530H74M180 700V624H250','#fff',12,'stroke-linecap="round" stroke-linejoin="round"')+p('M150 92q40-60 90-30t76-14','#fff',5,'stroke-dasharray="3 14" stroke-linecap="round"')+'<path d="M312 34l44-4-20 38z" fill="#ff6b4a"/>'+r(216,590,160,44,'#d8d42a','rx="22"')+[240,276,316,352].map(x=>c(x,612,12,'#3f4718')).join('')+'<path d="M232 590l16-28h96l22 28z" fill="#d8d42a"/><path d="M262 562a34 30 0 0 1 68 0z" fill="#8ed62f"/>'+p('M270 546l-92-28','#8ed62f',15,'stroke-linecap="round"')+c(178,518,12,'#8ed62f')+c(178,518,5,'#3f4718')
};

const youtube=id=>'https://youtu.be/'+id;
const list=[
['GroTrack','#2a2a2e','grotrack','Scan a barcode with your webcam and keep track of what’s left, what’s in it and when it expires. Made for HackOn 2.0.',['HTML, CSS, JavaScript','PHP and SQL','AWS']],
['WalkJog','#0c5c42','walkjog','An iOS app that taps or speaks to tell you when to run and when to walk, while tracking speed and distance.',['Swift','iOS','Haptics']],
['Community Toolbox','#7a3b0c','toolbox','Rent tools from other people. Built with a group at StarterHacks.',['HTML and CSS','PHP','MySQL'],'https://github.com/danielkulakouski/communitytoolbox','View the code'],
['Pong','#12206b','pong','The classic, played solo against the computer or head to head. Grab a shield, or set off the chaos power-up, which floods the screen with colour and throws in decoy balls so nobody knows which one is real. There’s a secret cheat code too.',['Single player','Two players','Power-ups'],youtube('YlM9L3CRWuE')],
['Galaxy','#07070f','galaxy','Pilot a spaceship through an asteroid belt and blast the rocks before they hit you. Power-ups include a shield, asteroid slow motion and a super beam that wipes out everything ahead. You can change the speed too.',['Space shooter','Power-ups','Adjustable speed'],youtube('l-UZeCvQ66E')],
['Snake','#2f5d14','snake','Eat apples to grow, steer clear of the poisoned ones that damage you, and don’t bite your own tail.',['Classic arcade','Poison apples'],youtube('pcbRR47tcm8')],
['Tetris','#0d0d12','tetris','The classic falling-block puzzle, finished with fading animations.',['Puzzle','Animations'],youtube('XPvklOyH-a4')],
['Tank Trouble','#3f4718','tank','Two players hunt each other through a maze until one tank is left standing. Pick your own base and turret colours, and watch out for the remote-controlled missile.',['Two players','Custom tanks','Power-ups'],youtube('CHdsMituwx0')]
];
document.querySelector('#track').insertAdjacentHTML('beforeend',list.map(([name,colour,key,blurb,tags,link,label],i)=>`<article class="slide card" style="--c:${colour}">
<svg class="scene" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[key]}</svg>
<span class="num">${String(i+1).padStart(2,'0')}</span><h3>${name}</h3>
<div><h4>About</h4><p>${blurb}</p></div>
<div><h4>${i<3?'Built with':'Features'}</h4><ul>${tags.map(t=>`<li>${t}</li>`).join('')}</ul></div>
${link?`<a class="btn" href="${link}" target="_blank" rel="noopener">${label||'Watch the demo'}</a>`:''}</article>`).join(''));

document.head.insertAdjacentHTML('beforeend',`<style>
.scene{position:absolute;inset:0;width:100%;height:100%;z-index:-1;opacity:.42}
.num{-webkit-text-stroke:0;color:#fff6}
.pattern{position:absolute;z-index:-1;left:calc(-1*var(--w));top:calc(-1*var(--h));width:calc(100% + var(--w));height:calc(100% + var(--h));opacity:.09;pointer-events:none;animation:drift 24s linear infinite}
@keyframes drift{to{transform:translate(var(--w),var(--h))}}
</style>`);

// section backgrounds (one distinct pattern each), soccer ball and toolkit heading
const line=(d,w=3)=>p(d,'currentColor',w,'stroke-linecap="round" stroke-linejoin="round"');
const box=(x,y,w,h,rx)=>r(x,y,w,h,'none',`rx="${rx}" stroke="currentColor" stroke-width="2.5"`);
const tiles={
 about:[260,200,line('M16 24h70M100 24h40M40 56h110M40 88h50M104 88h90M64 120h76M40 152h130M16 184h30',9)],
 experience:[220,220,line('M0 180H70V70H180V0M180 220v-40h40',3)+c(70,180,9,'currentColor')+c(70,70,9,'currentColor')+c(180,70,9,'currentColor')],
 interests:[240,240,c(36,40,14,'currentColor')+line('M150 30l22 38h-44zM60 160l26 26M86 160l-26 26M180 150q14-18 28 0t28 0M110 100h24',6)],
 toolkit:[108,108,box(10,10,88,88,18)+box(22,18,64,62,12)],
 resume:[320,260,box(40,30,130,176,10)+line('M62 66h60M62 92h86M62 116h86M62 140h52M230 190l14 14 30-32',5)]
};
function decorate(){
  const toolkit=document.querySelector('.skills');
  toolkit.id='toolkit';toolkit.querySelector('h2').textContent='My toolkit.';
  for(const [id,[w,h,shape]] of Object.entries(tiles))
    document.getElementById(id).insertAdjacentHTML('beforeend',`<svg class="pattern" aria-hidden="true" style="--w:${w}px;--h:${h}px"><pattern id="bg-${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${shape}</pattern><rect width="100%" height="100%" fill="url(#bg-${id})"/></svg>`);
  document.getElementById('contact').insertAdjacentHTML('beforeend',`<svg class="pattern" aria-hidden="true" style="--w:0px;--h:0px">${[70,150,230,310,390,470,550].map(n=>`<circle cx="50%" cy="50%" r="${n}" fill="none" stroke="currentColor" stroke-width="3"/>`).join('')}</svg>`);
  document.querySelector('.pop').innerHTML='<circle cx="16" cy="44" r="8" fill="#fff" stroke="none"/><path d="M16 40.8l3 2.2-1.15 3.55h-3.7L13 43z" fill="#157347" stroke="none"/><path d="M16 40.8V37M19 43l3.6-1.2M17.85 46.55l2.2 3M14.15 46.55l-2.2 3M13 43l-3.6-1.2" stroke="#157347" stroke-width=".9"/><path d="M14 36.3l2 1.5 2-1.5M22.6 39.5l-.4 2.4 1.7 1.6M21.5 48.8l-2.4.2-.8 2.5M10.5 48.8l2.4.2.8 2.5M9.4 39.5l.4 2.4-1.7 1.6" stroke="#157347" stroke-width="1.3"/>';
}
addEventListener('load',decorate);
