const list=[
['Biquadris','#3a12e0','Split-screen Tetris in C++, built with a team.',['C++','Observer pattern','Factory Method']],
['GroTrack','#2a2a2e','Scan a barcode with your webcam and keep track of what’s left, what’s in it and when it expires. Made for HackOn 2.0.',['HTML, CSS, JavaScript','PHP and SQL','AWS']],
['WalkJog','#0c5c42','An iOS app that taps or speaks to tell you when to run and when to walk, while tracking speed and distance.',['Swift','iOS','Haptics']],
['Community Toolbox','#7a3b0c','Rent tools from other people. Built with a group at StarterHacks.',['HTML and CSS','PHP','MySQL'],'https://github.com/danielkulakouski/communitytoolbox','View the code'],
['Pong','#0a5fb4','The classic, played solo against the computer or head to head. Grab a shield, or set off the chaos power-up, which floods the screen with colour and throws in decoy balls so nobody knows which one is real. There’s a secret cheat code too.',['Single player','Two players','Power-ups'],'YlM9L3CRWuE'],
['Galaxy','#2b1055','Pilot a spaceship through an asteroid belt and blast the rocks before they hit you. Power-ups include a shield, asteroid slow motion and a super beam that wipes out everything ahead. You can change the speed too.',['Space shooter','Power-ups','Adjustable speed'],'l-UZeCvQ66E'],
['Snake','#3d6b12','Eat apples to grow, steer clear of the poisoned ones that damage you, and don’t bite your own tail.',['Classic arcade','Poison apples'],'pcbRR47tcm8'],
['Tetris','#6a22a8','The classic falling-block puzzle, finished with fading animations.',['Puzzle','Animations'],'XPvklOyH-a4'],
['Tank Trouble','#4a5320','Two players hunt each other through a maze until one tank is left standing. Pick your own base and turret colours, and watch out for the remote-controlled missile.',['Two players','Custom tanks','Power-ups'],'CHdsMituwx0']
];
document.querySelector('#track').insertAdjacentHTML('beforeend',list.map(([name,colour,blurb,tags,link,label],i)=>{
  const href=link&&(link.startsWith('http')?link:'https://youtu.be/'+link);
  return `<article class="slide card" style="--c:${colour}"><i class="s1"></i><i class="s2"></i><i class="s3"></i>
  <span class="num">${String(i+1).padStart(2,'0')}</span><h3>${name}</h3>
  <div><h4>About</h4><p>${blurb}</p></div>
  <div><h4>${i<4?'Built with':'Features'}</h4><ul>${tags.map(t=>`<li>${t}</li>`).join('')}</ul></div>
  ${href?`<a class="btn" href="${href}" target="_blank" rel="noopener">${label||'Watch the demo'}</a>`:''}</article>`;
}).join(''));
