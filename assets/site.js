/* joshmorales.ai shared motion for inner pages: collage header, entrance, smooth scroll, scroll reveals. */
(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const SZ={ledger:[600,800],punch:[740,325],blueprint:[600,450],halftone:[500,500]};
const tex=(kind,w=(SZ[kind]||[700])[0],h=(SZ[kind]||[0,700])[1])=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');seed=kind.length*977+13;
  const speck=(n,col,a)=>{for(let i=0;i<n;i++){x.fillStyle=`rgba(${col},${rnd()*a})`;x.fillRect(rnd()*w,rnd()*h,rnd()*2+.5,rnd()*2+.5)}};
  if(kind==='yellow'||kind==='paper'||kind==='plain'){x.fillStyle=kind==='yellow'?'#E6B52C':'#ECE3D0';x.fillRect(0,0,w,h);speck(9000,'60,40,10',.18);speck(3000,'255,250,230',.25);
    x.strokeStyle='rgba(40,30,12,.75)';for(let i=0;i<(kind==='plain'?0:5);i++){const px=rnd()*w;x.lineWidth=rnd()*1.2+.5;x.beginPath();x.moveTo(px,0);for(let y=0;y<=h;y+=40)x.lineTo(px+(rnd()-.5)*3,y);x.stroke();
      for(let k=0;k<4;k++){const ty=rnd()*h;x.beginPath();x.moveTo(px-14-rnd()*20,ty);x.lineTo(px+14+rnd()*20,ty+(rnd()-.5)*6);x.stroke()}}}
  if(kind==='sketch'){x.fillStyle='#E8E0CF';x.fillRect(0,0,w,h);x.strokeStyle='#1B1712';x.lineCap='round';
    for(let i=0;i<150;i++){const y0=rnd()*h,amp=8+rnd()*26;x.lineWidth=rnd()*6+1.2;x.globalAlpha=.55+rnd()*.4;x.beginPath();x.moveTo(-20,y0);for(let px=0;px<=w+40;px+=40)x.quadraticCurveTo(px+20,y0+(rnd()-.5)*amp,px+40,y0+(rnd()-.5)*amp*.6);x.stroke()}x.globalAlpha=1;speck(4000,'30,24,18',.2)}
  if(kind==='rock'){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5E2312');g.addColorStop(1,'#2A110A');x.fillStyle=g;x.fillRect(0,0,w,h);
    for(let i=0;i<700;i++){const px=rnd()*w,py=rnd()*h,r=rnd()*34+4,rg=x.createRadialGradient(px,py-r*.3,0,px,py,r);rg.addColorStop(0,`rgba(${210+rnd()*40|0},${90+rnd()*50|0},${40+rnd()*30|0},.9)`);rg.addColorStop(1,'rgba(60,20,10,0)');x.fillStyle=rg;x.beginPath();x.arc(px,py,r,0,7);x.fill()}speck(5000,'255,230,190',.5)}
  if(kind==='ledger'){x.fillStyle='#EEE5CF';x.fillRect(0,0,w,h);speck(7000,'70,55,30',.16);
    x.strokeStyle='rgba(70,95,115,.38)';x.lineWidth=1;for(let y=70;y<h;y+=34){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
    x.strokeStyle='rgba(190,60,48,.65)';x.beginPath();x.moveTo(92,0);x.lineTo(92,h);x.stroke();
    x.fillStyle='rgba(40,34,28,.85)';x.font='italic 22px Georgia,serif';x.fillText('Charts reviewed',110,50);
    const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];x.font='italic 18px Georgia,serif';
    x.strokeStyle='rgba(35,30,25,.85)';x.lineCap='round';
    days.forEach((d,i)=>{const y=70+34*(i*2+1);x.fillText(d,22,y-8);const n=2+Math.floor(rnd()*4);for(let gI=0;gI<n;gI++){const gx=112+gI*64;for(let k=0;k<4;k++){x.lineWidth=1.6+rnd();x.beginPath();x.moveTo(gx+k*11+(rnd()-.5)*3,y-26);x.lineTo(gx+k*11+(rnd()-.5)*4,y-4);x.stroke()}x.beginPath();x.moveTo(gx-6,y-8);x.lineTo(gx+42,y-22);x.stroke()}});
    speck(2500,'255,250,235',.3)}
  if(kind==='punch'){x.fillStyle='#D9C79D';x.beginPath();x.moveTo(34,0);x.lineTo(w,0);x.lineTo(w,h);x.lineTo(0,h);x.lineTo(0,46);x.closePath();x.fill();speck(6000,'90,65,30',.18);
    const cols=60,cw=(w-40)/cols,rh=(h-40)/12;x.font='9px monospace';x.textAlign='center';
    for(let c=0;c<cols;c++)for(let r=2;r<12;r++){const cx0=20+c*cw+cw/2,cy0=20+r*rh+rh*.7;x.fillStyle='rgba(70,50,25,.55)';x.fillText(String(r-2),cx0,cy0)}
    x.fillStyle='#0E1220';for(let c=0;c<cols;c++){const k=1+Math.floor(rnd()*3);for(let t=0;t<k;t++){const r=Math.floor(rnd()*12);x.fillRect(20+c*cw+cw*.25,20+r*rh+rh*.12,cw*.5,rh*.7)}}
    x.strokeStyle='rgba(150,60,40,.5)';x.lineWidth=1;x.beginPath();x.moveTo(20,20+rh*2);x.lineTo(w-20,20+rh*2);x.stroke()}
  if(kind==='blueprint'){x.fillStyle='#22423D';x.fillRect(0,0,w,h);speck(5000,'220,235,225',.14);
    x.strokeStyle='rgba(225,238,228,.12)';x.lineWidth=1;for(let i=0;i<w;i+=22){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let i=0;i<h;i+=22){x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}
    x.strokeStyle='rgba(240,232,214,.85)';x.fillStyle='rgba(240,232,214,.85)';x.lineWidth=2;x.font='16px Georgia,serif';x.textAlign='center';
    const box=(bx,by,t)=>{x.strokeRect(bx-60,by-24,120,48);x.fillText(t,bx,by+5)};
    box(110,110,'intake');box(110,300,'review');
    x.beginPath();x.moveTo(330,180);x.lineTo(400,240);x.lineTo(330,300);x.lineTo(260,240);x.closePath();x.stroke();x.fillText('rule?',330,245);
    box(500,240,'agent');
    const arr=(x1,y1,x2,y2)=>{x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();const a=Math.atan2(y2-y1,x2-x1);x.beginPath();x.moveTo(x2,y2);x.lineTo(x2-10*Math.cos(a-.4),y2-10*Math.sin(a-.4));x.lineTo(x2-10*Math.cos(a+.4),y2-10*Math.sin(a+.4));x.closePath();x.fill()};
    arr(110,134,110,276);arr(170,300,262,252);arr(170,110,290,205);arr(400,240,440,240);
    x.font='italic 14px Georgia,serif';x.textAlign='left';x.fillText('fig. 1 — every chart, every day',24,h-24)}
  if(kind==='halftone'){x.fillStyle='#EEE5CF';x.fillRect(0,0,w,h);const st=16;
    for(let yy=st/2;yy<h;yy+=st)for(let xx=st/2;xx<w;xx+=st){const d=Math.hypot(xx-w*.62,yy-h*.4)/(w*.75),r=Math.max(0,(1-d))*st*.55;if(r>.4){x.fillStyle='#2F4BDB';x.beginPath();x.arc(xx,yy,r,0,7);x.fill()}}
    speck(3000,'60,40,20',.2)}
  if(kind==='night'){x.fillStyle='#0E0C0A';x.fillRect(0,0,w,h);speck(2600,'240,230,210',.5)}
  return c.toDataURL('image/jpeg',.82)};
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
  document.documentElement.classList.add('has-desk');
}

/* 2. scroll reveals (content is visible without JS; only hidden once this runs) */
if(!still&&'IntersectionObserver' in window){
  const els=[...document.querySelectorAll('main h2, main .lede, main .spec, main .exhibit, main .rows > li, main .steps > li, main .tiles, main .prose > *, main figure, main table')];
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(el.matches('.rows > li, .steps > li')?(i%4)*0.08:0)+'s';io.observe(el)});
}

/* 3. smooth scroll + scrap drift */
const scraps=[...document.querySelectorAll('.pscrap2')];
let DY=-1;const drift=()=>{const y=scrollY;if(y===DY)return;DY=y;const v=[[-1,-.5],[1,-.4],[.6,.6]];scraps.forEach((s,i)=>{s.style.translate=`${v[i][0]*y*.08}px ${v[i][1]*y*.12}px`})};
if(!still){
  document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="boil0" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter><filter id="boil1" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="10"/><feDisplacementMap in="SourceGraphic" scale="2.5"/></filter><filter id="boil2" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="17"/><feDisplacementMap in="SourceGraphic" scale="2.8000000000000003"/></filter><filter id="boil3" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="24"/><feDisplacementMap in="SourceGraphic" scale="3.1"/></filter></defs></svg>');
  const t2=document.querySelector('.tear2');
  let FR=0;const RP=new Map();const rp=(e,a)=>{let p=RP.get(e);if(!p){p=[0,1,2].map(()=>((Math.random()-.5)*a).toFixed(2)+'deg');RP.set(e,p)}return p[FR%3]};
  let SCR=0;addEventListener('scroll',()=>{SCR=performance.now()},{passive:true});setInterval(()=>{if(performance.now()-SCR<220)return;FR++;document.querySelectorAll('.tape2').forEach(e=>{if(!e.closest(':hover'))e.dataset.b=FR%3});scraps.forEach(s=>{if(!s.matches(':hover'))s.style.rotate=rp(s,.6)});if(t2)t2.style.rotate=rp(t2,.25)},125);
  const go=()=>{let lenis=null;if(window.Lenis){lenis=new Lenis({lerp:.09})}const f=t=>{if(lenis)lenis.raf(t);drift();requestAnimationFrame(f)};requestAnimationFrame(f)};
  const sc=document.createElement('script');sc.src='https://unpkg.com/lenis@1.1.13/dist/lenis.min.js';sc.onload=go;sc.onerror=go;document.head.appendChild(sc);
}
})();
/* stop motion: paper moves at 12 poses a second, text stays smooth */(function(){if(matchMedia("(prefers-reduced-motion: reduce)").matches||!document.getAnimations)return;var SEL=".sc-a,.sc-b,.sc-c,.tear2,.tape2,.pscrap2",F=1000/12;function q(a){if(a.__q||!a.effect||!a.effect.getTiming)return;var t=a.effect.getTiming(),d=+t.duration;if(!(d>0))return;var el=a.effect.target;if(!el||!el.matches||!el.matches(SEL))return;a.__q=1;a.effect.updateTiming({easing:"steps("+Math.max(2,Math.round(d/F))+",end)"})}function scan(){document.getAnimations().forEach(q)}scan();addEventListener("DOMContentLoaded",scan);addEventListener("load",scan);addEventListener("animationstart",function(e){e.target.getAnimations().forEach(q)},true);addEventListener("transitionrun",function(e){e.target.getAnimations().forEach(q)},true);})();

/* headshot grows out of the name on hover */
(function(){var n=document.querySelector('.nav .name');if(!n)return;var i=document.createElement('img');i.className='pop';i.src='/assets/josh.jpg';i.width=200;i.height=200;i.alt='';i.setAttribute('aria-hidden','true');n.appendChild(i)})();
