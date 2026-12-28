const list=[
['Biquadris','#3a12e0','Split-screen Tetris in C++, built with a team.',['C++','Observer pattern','Factory Method']],
['GroTrack','#2a2a2e','Scan a barcode with your webcam and keep track of what’s left, what’s in it and when it expires. Made for HackOn 2.0.',['HTML, CSS, JavaScript','PHP and SQL','AWS']],
['WalkJog','#0c5c42','An iOS app that taps or speaks to tell you when to run and when to walk, while tracking speed and distance.',['Swift','iOS','Haptics']],
['Community Toolbox','#7a3b0c','Rent tools from other people. Built with a group at StarterHacks.',['HTML and CSS','PHP','MySQL'],'https://github.com/danielkulakouski/communitytoolbox','View the code'],
['Mouse Snake','#157347','Steer a growing snake around a grass field with your mouse, chasing red squares as the score climbs and a second counter ticks down.',['Mouse controls','Levels'],'oo4ZRmV6Im0'],
['Pong','#0a5fb4','A take on the classic two-paddle game.',['Arcade'],'YlM9L3CRWuE'],
['Galaxy','#2b1055','A space-themed game demo.',['Arcade'],'l-UZeCvQ66E'],
['Pop the Balloons','#a8145a','A balloon popping game.',['Arcade'],'Bk0e96JHMtU'],
['Snake','#3d6b12','A take on the classic game where the snake grows as it eats.',['Arcade'],'pcbRR47tcm8'],
['Tetris','#6a22a8','A take on the falling-block puzzle.',['Puzzle'],'XPvklOyH-a4'],
['Tank Trouble','#4a5320','A take on the maze tank battle.',['Arcade'],'CHdsMituwx0'],
['Brick Breaker','#a8321a','Bounce the ball off your paddle and clear the wall of bricks.',['Arcade'],'SSAM_-IR9UI']
];
document.querySelector('#track').insertAdjacentHTML('beforeend',list.map(([name,colour,blurb,tags,link,label],i)=>{
  const href=link&&(link.startsWith('http')?link:'https://youtu.be/'+link);
  return `<article class="slide card" style="--c:${colour}"><i class="s1"></i><i class="s2"></i><i class="s3"></i>
  <span class="num">${String(i+1).padStart(2,'0')}</span><h3>${name}</h3>
  <div><h4>About</h4><p>${blurb}</p></div>
  <div><h4>${i<4?'Built with':'Type'}</h4><ul>${tags.map(t=>`<li>${t}</li>`).join('')}</ul></div>
  ${href?`<a class="btn" href="${href}" target="_blank" rel="noopener">${label||'Watch the demo'}</a>`:''}</article>`;
}).join(''));
