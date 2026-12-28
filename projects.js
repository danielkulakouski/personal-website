const r=(x,y,w,h,f,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
const c=(x,y,s,f)=>`<circle cx="${x}" cy="${y}" r="${s}" fill="${f}"/>`;
const p=(d,s,w,extra='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${extra}/>`;
const blocks=(list,f,o=1,s=34)=>list.map(([x,y])=>r(x*s,y*s,s-3,s-3,f,`opacity="${o}" rx="4"`)).join('');
const rock=(x,y,s)=>c(x,y,s,'#b59a7a')+c(x-s*.3,y-s*.2,s*.25,'#7d6650')+c(x+s*.35,y+s*.3,s*.18,'#7d6650');

const art={
 biquadris:blocks([[0,0],[1,0],[2,0],[1,1]],'#ffd60a')+blocks([[10,1],[10,2],[10,3],[10,4]],'#64d2ff')+blocks([[0,18],[1,18],[1,19],[2,19]],'#ff375f')+blocks([[8,19],[9,19],[10,19],[10,18]],'#30d158')+p('M200 0V110M200 590V700','#fff',4),
 grotrack:[0,14,22,44,52,70,92,100,118,130,152,160,184,204,212,234].map((x,i)=>r(80+x,560,i%3?5:11,100,'#fff')).join('')+p('M50 610H350','#ff453a',5)+c(312,120,46,'#ff453a')+c(348,120,46,'#ff453a')+p('M330 80q0-26 24-36','#30d158',9),
 walkjog:[0,26,52,78].map(i=>`<rect x="${-60+i}" y="${450+i}" width="${520-2*i}" height="${300-2*i}" rx="${150-i}" fill="none" stroke="#fff" stroke-width="3"/>`).join('')+[0,1,2,3,4].map(i=>`<ellipse cx="${260+i*26+(i%2)*20}" cy="${200-i*40}" rx="9" ry="16" fill="#fff" transform="rotate(35 ${260+i*26+(i%2)*20} ${200-i*40})"/>`).join(''),
 toolbox:p('M290 70l60 60M270 90l40-40 24 24-40 40z','#fff',14)+p('M60 640l90-90a40 40 0 1 0-20-20l-90 90z','#fff',8)+p('M230 620h130l-20 40-12-12-14 14-14-14-14 14-14-14-14 14z','#fff',6),
 pong:Array.from({length:14},(_,i)=>p(`M0 ${i*52}H400M${(i*137)%360} ${i*52}v52`,'#fff',1)).join('')+p('M200 0V700M4 0V700M396 0V700','#1f3bff',8)+r(16,110,16,110,'#fff')+r(368,520,16,110,'#fff')+c(80,590,13,'#ff3b30')+c(300,110,34,'#2b2fa8')+p('M300 92l18 7q-1 24-18 34-17-10-18-34z','#7fe0d0',6),
 galaxy:Array.from({length:70},(_,i)=>c((i*97)%400,(i*211)%700,i%5?1.3:2.4,'#fff')).join('')+rock(330,90,42)+rock(70,150,22)+rock(360,330,26)+rock(40,520,34)+rock(250,40,14)+'<path d="M300 540l16 52 26 26v14l-30-8h-24l-30 8v-14l26-26z" fill="#c9ced6"/><path d="M290 634h20l-10 56z" fill="#ff9f0a"/>'+p('M300 500v-24M300 430v-24','#f5f56b',6),
 snake:Array.from({length:160},(_,i)=>p(`M${(i*83)%400} ${(i*149)%700}l4-12 3 12`,'#9be15d',2)).join('')+p('M-20 600H170V650H330','#2fbf4a',30,'stroke-linejoin="round" stroke-linecap="round"')+p('M-20 600H170V650H318','#14632a',12,'stroke-dasharray="10 14"')+c(330,640,7,'#fff')+c(330,660,7,'#fff')+c(332,640,3,'#000')+c(332,660,3,'#000')+c(320,120,26,'#e02424')+p('M320 96q2-14 14-18','#7a4a1f',6)+c(70,140,26,'#b6e34a')+c(60,134,6,'#7a1010')+c(80,134,6,'#7a1010')+p('M58 154l8-5 8 5 8-5','#7a1010',4),
 tetris:Array.from({length:21},(_,i)=>r(0,i*34,24,31,'#5b7088')+r(376,i*34,24,31,'#5b7088')).join('')+[[0,.12],[2,.25],[4,.5],[6,1]].map(([dy,o])=>blocks([[7,dy],[8,dy],[9,dy],[8,dy-1]],'#a020f0',o*.9)).join('')+blocks([[1,19],[2,19],[2,18],[3,18]],'#7ee83a')+blocks([[5,19],[6,19],[7,19],[6,18]],'#d6d6d6'),
 tank:p('M0 80H150V180M260 0V130H340M60 300H0M400 260H320V360M0 520H90V610M180 700V600H290M400 560H340','#fff',9)+p('M255 560h110l26 34-14 36H262l-30-34z','#d8d42a',6)+[262,292,322,352].map(x=>c(x,612,11,'#d8d42a')).join('')+'<ellipse cx="290" cy="548" rx="46" ry="24" fill="#8ed62f"/>'+p('M310 540l70-30','#8ed62f',18)+p('M30 190q90-90 150 0t150 10','#fff',3,'stroke-dasharray="8 10"')+'<path d="M330 188l28 12-28 14z" fill="#ff453a"/>'
};

const youtube=id=>'https://youtu.be/'+id;
const list=[
['Biquadris','#3a12e0','biquadris','Split-screen Tetris in C++, built with a team.',['C++','Observer pattern','Factory Method']],
['GroTrack','#2a2a2e','grotrack','Scan a barcode with your webcam and keep track of what’s left, what’s in it and when it expires. Made for HackOn 2.0.',['HTML, CSS, JavaScript','PHP and SQL','AWS']],
['WalkJog','#0c5c42','walkjog','An iOS app that taps or speaks to tell you when to run and when to walk, while tracking speed and distance.',['Swift','iOS','Haptics']],
['Community Toolbox','#7a3b0c','toolbox','Rent tools from other people. Built with a group at StarterHacks.',['HTML and CSS','PHP','MySQL'],'https://github.com/danielkulakouski/communitytoolbox','View the code'],
['Pong','#161618','pong','The classic, played solo against the computer or head to head. Grab a shield, or set off the chaos power-up, which floods the screen with colour and throws in decoy balls so nobody knows which one is real. There’s a secret cheat code too.',['Single player','Two players','Power-ups'],youtube('YlM9L3CRWuE')],
['Galaxy','#07070f','galaxy','Pilot a spaceship through an asteroid belt and blast the rocks before they hit you. Power-ups include a shield, asteroid slow motion and a super beam that wipes out everything ahead. You can change the speed too.',['Space shooter','Power-ups','Adjustable speed'],youtube('l-UZeCvQ66E')],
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
.scene{position:absolute;inset:0;width:100%;height:100%;z-index:-1;opacity:.34}
.num{-webkit-text-stroke:0;color:#fff6}
.deco{position:absolute;z-index:-1;font-weight:800;line-height:1;opacity:.09;white-space:nowrap;pointer-events:none;animation:float 7s ease-in-out infinite alternate}
@keyframes float{to{transform:translateY(-34px) rotate(8deg)}}
</style>`);

// section backgrounds, soccer ball and toolkit heading
const themes={about:['{ }','</>','=>','( );','[ ]'],experience:['>_','git','{ }','SQL','λ'],interests:['○','△','♪','□','✕'],toolkit:['TS','Py','C++','JS','Kt'],resume:['¶','✓','§','✓','¶'],contact:['@','↗','@','✦','↗']};
const spots=[[6,12,110],[72,7,80],[84,42,140],[3,58,90],[62,80,120],[28,90,70],[46,30,54],[90,72,64]];
function decorate(){
  const toolkit=document.querySelector('.skills');
  toolkit.id='toolkit';toolkit.querySelector('h2').textContent='My toolkit.';
  for(const [id,set] of Object.entries(themes))
    document.getElementById(id).insertAdjacentHTML('beforeend',spots.map(([x,y,s],i)=>`<span class="deco" aria-hidden="true" style="left:${x}%;top:${y}%;font-size:${s}px;animation-delay:-${i}s">${set[i%set.length].replace('<','&lt;')}</span>`).join(''));
  document.querySelector('.pop').innerHTML='<circle cx="16" cy="44" r="8" fill="#fff" stroke="none"/><path d="M16 40.8l3 2.2-1.15 3.55h-3.7L13 43z" fill="#157347" stroke="none"/><path d="M16 40.8V37M19 43l3.6-1.2M17.85 46.55l2.2 3M14.15 46.55l-2.2 3M13 43l-3.6-1.2" stroke="#157347" stroke-width=".9"/><path d="M14 36.3l2 1.5 2-1.5M22.6 39.5l-.4 2.4 1.7 1.6M21.5 48.8l-2.4.2-.8 2.5M10.5 48.8l2.4.2.8 2.5M9.4 39.5l.4 2.4-1.7 1.6" stroke="#157347" stroke-width="1.3"/>';
}
addEventListener('load',decorate);
