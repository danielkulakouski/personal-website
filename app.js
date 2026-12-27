const $=s=>document.querySelector(s),root=document.documentElement;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const say=$('#say'),pages=[...document.querySelectorAll('.page')],hob=$('.hobbies'),track=$('.track');
say.innerHTML=say.textContent.split(' ').map(w=>'<span>'+w+'</span>').join(' ');
const words=[...say.children];
let aboutTop=0;
const clamp=v=>Math.min(1,Math.max(0,v));
function flowTop(el){let y=0;for(const c of el.parentNode.children){if(c===el)break;y+=c.offsetHeight}return y}
function layout(){
  if(!still)pages.forEach(p=>p.style.top=Math.min(0,innerHeight-p.offsetHeight)+'px');
  aboutTop=flowTop($('#about'));
  scroll();
}
function scroll(){
  const n=(scrollY-aboutTop+innerHeight*.6)/(innerHeight*.8)*words.length;
  words.forEach((w,i)=>w.classList.toggle('on',i<n));
  if(still)return;
  root.style.setProperty('--s',Math.min(scrollY,innerHeight));
  pages.forEach(p=>p.style.setProperty('--p',clamp((scrollY-flowTop(p)+innerHeight)/(p.offsetHeight+innerHeight))));
  const r=hob.getBoundingClientRect();
  track.style.transform=`translateX(${-clamp(-r.top/(r.height-innerHeight))*(track.scrollWidth-innerWidth)}px)`;
}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();
  scrollTo({top:flowTop($(a.getAttribute('href'))),behavior:still?'auto':'smooth'});
}));
addEventListener('scroll',scroll,{passive:true});
addEventListener('resize',layout);
const watch=new ResizeObserver(layout);pages.forEach(p=>watch.observe(p));
layout();
if(!still&&matchMedia('(pointer:fine)').matches)addEventListener('mousemove',e=>{
  root.style.setProperty('--mx',(innerWidth/2-e.clientX)/60);
  root.style.setProperty('--my',Math.max(0,(innerHeight/2-e.clientY)/60));
});
const box=$('#pages'),base='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/';
try{
  const pdf=await import(base+'pdf.min.mjs');
  pdf.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';
  const doc=await pdf.getDocument('resume.pdf').promise,out=[];
  for(let n=1;n<=doc.numPages;n++){
    const page=await doc.getPage(n),viewport=page.getViewport({scale:2.5}),c=document.createElement('canvas');
    c.width=viewport.width;c.height=viewport.height;
    await page.render({canvasContext:c.getContext('2d'),viewport}).promise;
    out.push(c);
  }
  box.replaceChildren(...out);
}catch(e){box.textContent='Preview unavailable. Tap to open the PDF.'}
