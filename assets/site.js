/* joshmorales.ai shared motion for inner pages: collage header, entrance, smooth scroll, scroll reveals. Needs collage.js first. */
(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const {tex,sway}=window.collage;
const cache={};const T=k=>cache[k]=cache[k]||tex(k);

/* 1. collage header: dark desk, scraps, title on a torn strip */
const main=document.querySelector('main'),first=main&&main.querySelector('section'),h1=first&&first.querySelector('h1'),head=document.querySelector('header.nav');
if(first&&h1){
  const kinds=(document.body.dataset.scraps||'ledger,blueprint').split(',');
  const desk=document.createElement('div');desk.className='desk';
  const spots=['sc-a','sc-b','sc-c'];
  kinds.slice(0,3).forEach((k,i)=>{const s=document.createElement('div');s.className='pscrap2 '+spots[i]+' k-'+k;s.setAttribute('aria-hidden','true');s.style.backgroundImage=`url(${T(k)})`;s.innerHTML='<i class="tape2"></i>';desk.appendChild(s)});
  const tear=document.createElement('div');tear.className='tear2';const strip=document.createElement('div');strip.className='strip2';strip.style.backgroundImage=`url(${T('plain')})`;
  const crumb=h1.previousElementSibling&&h1.previousElementSibling.matches('p.small')?h1.previousElementSibling:null;
  if(crumb)strip.appendChild(crumb);strip.appendChild(h1);tear.appendChild(strip);desk.appendChild(tear);
  seed=21;const pts=[];for(let x=0;x<=100;x+=2.5)pts.push(`${x}% ${rnd()*3}%`);for(let x=100;x>=0;x-=2.5)pts.push(`${x}% ${100-rnd()*3}%`);strip.style.clipPath=`polygon(${pts.join(',')})`;
  if(head)desk.insertBefore(head,desk.firstChild);
  document.body.insertBefore(desk,document.body.firstChild);
  first.style.paddingTop='2.75rem';if(!first.children.length)first.remove();
}

/* 2. scroll reveals (content is visible without JS; only hidden once this runs) */
if(!still){
  const els=[...document.querySelectorAll('main h2, main .lede, main .spec, main .exhibit, main .rows > li, main .steps > li, main .tiles, main .prose > *, main figure, main table')];
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(el.matches('.rows > li, .steps > li')?(i%4)*0.08:0)+'s';io.observe(el)});
}

/* 3. smooth scroll + scrap drift */
const scraps=[...document.querySelectorAll('.pscrap2')];
let DY=-1;const drift=()=>{const y=scrollY;if(y===DY)return;DY=y;const v=[[-1,-.5],[1,-.4],[.6,.6]];scraps.forEach((s,i)=>{s.style.translate=`${v[i][0]*y*.08}px ${v[i][1]*y*.12}px`})};
if(!still){
  document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="boil0" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter><filter id="boil1" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="10"/><feDisplacementMap in="SourceGraphic" scale="2.5"/></filter><filter id="boil2" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="17"/><feDisplacementMap in="SourceGraphic" scale="2.8000000000000003"/></filter></defs></svg>');
  const t2=document.querySelector('.tear2'),tapes=[...document.querySelectorAll('.tape2')];let bn=0;setInterval(()=>{if(document.hidden)return;bn=(bn+1)%3;for(const e of tapes)e.dataset.b=bn},190);
  const poses=t=>{if(scrollY>innerHeight)return;scraps.forEach(e=>{e.style.rotate=sway(e,0,.75,t)[2].toFixed(3)+'deg'});if(t2)t2.style.rotate=sway(t2,0,.14,t)[2].toFixed(3)+'deg'};
  let lenis=null;const f=t=>{if(lenis)lenis.raf(t);drift();poses(t);requestAnimationFrame(f)};requestAnimationFrame(f);
  /* smooth scroll starts when the library arrives; nothing waits for it */
  const sc=document.createElement('script');sc.src='https://unpkg.com/lenis@1.1.13/dist/lenis.min.js';sc.onload=()=>{if(window.Lenis)lenis=new Lenis({lerp:.09})};document.head.appendChild(sc);
}
})();

/* headshot grows out of the name on hover */
(function(){var n=document.querySelector('.nav .name');if(!n)return;var i=document.createElement('img');i.className='pop';i.src='/assets/josh.jpg';i.width=200;i.height=200;i.alt='';i.setAttribute('aria-hidden','true');n.appendChild(i)})();
