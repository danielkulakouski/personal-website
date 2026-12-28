const $=s=>document.querySelector(s);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const say=$('#say'),pages=[...document.querySelectorAll('.page')],hob=$('.hobbies'),track=$('.track'),h1=$('.hero h1'),face=$('.hero img'),about=$('#about');
say.innerHTML=say.textContent.split(' ').map(w=>'<span>'+w+'</span>').join(' ');
const words=[...say.children];

// soccer ball
$('.pop').innerHTML='<g transform="translate(16 44) scale(.0271) translate(-735 -490)" stroke="#111" stroke-width="14" stroke-linejoin="round"><circle cx="735" cy="490" r="295" fill="#fff" stroke-width="20"/><path fill="none" d="M551 270L575 285M686 256L755 213L880 258Q905 300 915 343M712 328L842 373M627 404L648 540M540 383L472 475L480 590L586 619M977 424L1025 432M961 515L950 630L862 710L767 678M856 490L763 576M660 702L640 775"/><path fill="#111" d="M575 285L686 256L712 328L627 404L540 383ZM842 373L915 343L977 424L961 515L856 490ZM648 540L763 576L767 678L660 702L586 619ZM755 205Q830 205 885 252Q820 225 755 205ZM445 460L472 475L480 590L462 610ZM950 630L995 640Q940 730 855 762L862 710Z"/></g>';

// phone menu
const nav=$('nav'),menu=document.createElement('button');
menu.className='menu';menu.textContent='☰';menu.setAttribute('aria-label','Menu');menu.setAttribute('aria-expanded','false');
nav.append(menu);
const toggle=open=>{nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'✕':'☰'};
menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));

// a fixed viewport height, so the phone toolbar showing or hiding never moves anything
const probe=document.body.appendChild(document.createElement('div'));
probe.style.cssText='position:fixed;top:0;height:100vh;height:100lvh;width:0;visibility:hidden';
let vh=0,offsets=new Map(),travel=0,queued=false;
const clamp=v=>Math.min(1,Math.max(0,v));
function layout(){
  vh=probe.offsetHeight;
  travel=track.scrollWidth-document.documentElement.clientWidth;
  if(!still){
    hob.style.height=travel+vh+'px';
    pages.forEach(p=>p.style.top=Math.min(0,vh-p.offsetHeight)+'px');
  }
  let y=0;
  for(const el of $('main').children){offsets.set(el,y);y+=el.offsetHeight}
  update();
}
function update(){
  queued=false;
  const y=scrollY;
  const n=(y-offsets.get(about)+vh*.6)/(vh*.8)*words.length;
  words.forEach((w,i)=>w.classList.toggle('on',i<n));
  if(still)return;
  if(y<vh)h1.style.setProperty('--s',y);
  track.style.transform=`translate3d(${-clamp((y-offsets.get(hob))/travel)*travel}px,0,0)`;
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});
addEventListener('resize',layout);
const watch=new ResizeObserver(layout);pages.forEach(p=>watch.observe(p));
layout();

document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();toggle(false);
  scrollTo({top:offsets.get($(a.getAttribute('href'))),behavior:still?'auto':'smooth'});
}));
if(!still&&matchMedia('(pointer:fine)').matches)addEventListener('mousemove',e=>{
  face.style.setProperty('--mx',(innerWidth/2-e.clientX)/60);
  face.style.setProperty('--my',Math.max(0,(innerHeight/2-e.clientY)/60));
});

const box=$('#pages'),base='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/';
try{
  const pdf=await import(base+'pdf.min.mjs');
  pdf.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';
  const doc=await pdf.getDocument('resume.pdf').promise,out=[];
  for(let n=1;n<=doc.numPages;n++){
    const page=await doc.getPage(n),viewport=page.getViewport({scale:2}),c=document.createElement('canvas');
    c.width=viewport.width;c.height=viewport.height;
    await page.render({canvasContext:c.getContext('2d'),viewport}).promise;
    out.push(c);
  }
  box.replaceChildren(...out);
}catch(e){box.textContent='Preview unavailable. Tap to open the PDF.'}
