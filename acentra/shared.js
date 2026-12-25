/* Shared by /acentra/ and /acentra/evals/. Loaded before each page's own script, which uses these names. */
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis=null;if(!still&&window.Lenis){lenis=new Lenis({lerp:.085})}
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
const GEO=new Map();const geo=el=>{let g=GEO.get(el);if(!g){const r=el.getBoundingClientRect();g=[r.top+scrollY,r.height];GEO.set(el,g)}return g};addEventListener('resize',()=>GEO.clear());new ResizeObserver(()=>GEO.clear()).observe(document.body);setInterval(()=>GEO.clear(),1500);
const vis=el=>{const g=geo(el);return g[0]-scrollY<innerHeight*1.1&&g[0]+g[1]-scrollY>-innerHeight*.1};
const prog=el=>{const g=geo(el),run=g[1]-innerHeight;return run<=0?0:clamp((scrollY-g[0])/run,0,1)};const SETS=new WeakMap();const setT=(e,v)=>{if(SETS.get(e)!==v){SETS.set(e,v);e.style.transform=v}};
/* procedurally painted sheets */
const sheet=kind=>{const w=620,h=800,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');seed=kind.length*911+29;
  x.fillStyle=kind==='fax'?'#E9E0CB':'#F1EADB';x.fillRect(0,0,w,h);
  for(let i=0;i<8000;i++){x.fillStyle=`rgba(70,55,30,${rnd()*.15})`;x.fillRect(rnd()*w,rnd()*h,rnd()*2+.5,rnd()*2+.5)}
  const ink='rgba(28,26,34,.9)',soft='rgba(28,26,34,.5)';
  const line=(y,x0=40,x1=w-40,a=.35)=>{x.strokeStyle=`rgba(28,26,34,${a})`;x.lineWidth=1;x.beginPath();x.moveTo(x0,y);x.lineTo(x1,y);x.stroke()};
  const bars=(y0,y1,step)=>{for(let y=y0;y<y1;y+=step){let px=40;while(px<w-60){const bw=30+rnd()*90;if(px+bw>w-40)break;x.fillStyle=`rgba(28,26,34,${.16+rnd()*.14})`;x.fillRect(px,y,bw,7);px+=bw+10}if(rnd()<.25)y+=step*.6}};
  if(kind==='form'){x.fillStyle='#1B2A55';x.fillRect(0,0,w,14);
    x.fillStyle=ink;x.font='italic 30px Georgia,serif';x.fillText('Prior Authorization Request',40,66);
    x.font='13px Helvetica,Arial,sans-serif';x.fillStyle=soft;x.fillText('Utah Medicaid · synthetic record',40,90);line(104,40,w-40,.8);
    [['Member','J. D. · synthetic'],['Service','Hospice · first-time request'],['Provider NPI','1 4 7 7 0 0 0 0 0 0 · organization'],['Dates of service','12/02/2026 to 03/01/2027']].forEach((f,i)=>{const y=156+i*50;x.fillStyle=soft;x.font='12px Helvetica,Arial,sans-serif';x.fillText(f[0],40,y-18);x.fillStyle=ink;x.font='17px Georgia,serif';x.fillText(f[1],40,y+2);line(y+10)});
    x.fillStyle=ink;x.font='italic 20px Georgia,serif';x.fillText('Documents attached',40,372);
    ['Election statement','Physician order · dated 08/14/2026','Plan of care','Certification of terminal illness'].forEach((t,i)=>{const y=412+i*42;x.strokeStyle=ink;x.lineWidth=1.5;x.strokeRect(40,y-14,16,16);x.beginPath();x.moveTo(43,y-6);x.lineTo(47,y-1);x.lineTo(54,y-12);x.stroke();x.fillStyle=ink;x.font='16px Georgia,serif';x.fillText(t,68,y)});
    x.fillStyle=soft;x.font='12px Helvetica,Arial,sans-serif';x.fillText('Physician signature',40,622);line(660,40,360,.8);x.fillText('Date',400,622);line(660,400,w-40,.8);
    x.fillStyle=ink;x.font='16px Georgia,serif';x.fillText('12/02/2026',404,652);
    bars(700,760,18);x.fillStyle=soft;x.font='11px Helvetica,Arial,sans-serif';x.fillText('Synthetic record. No real member data.',40,784)}
  if(kind==='notes'){x.fillStyle=ink;x.font='italic 26px Georgia,serif';x.fillText('Clinical notes',40,62);line(78,40,w-40,.8);for(let y=110;y<h-30;y+=30)line(y,40,w-40,.18);bars(98,h-60,30)}
  if(kind==='fax'){for(let j=0;j<9;j++)for(let i=0;i<52;i++){const r=1+3.2*Math.max(0,1-Math.hypot(i-26,j-4)/26);x.fillStyle='rgba(47,75,219,.85)';x.beginPath();x.arc(20+i*11.4,22+j*11.4,r,0,7);x.fill()}
    x.fillStyle=ink;x.font='italic 54px Georgia,serif';x.fillText('Fax',40,190);x.font='13px Helvetica,Arial,sans-serif';x.fillStyle=soft;x.fillText('Pages: 14 · To: PA review',40,214);line(232,40,w-40,.8);bars(262,h-60,24)}
  if(kind==='report'){x.fillStyle='#22423D';x.fillRect(0,0,w,14);x.fillStyle=ink;x.font='italic 30px Georgia,serif';x.fillText('Test report · after one fix',40,66);
    x.font='13px Helvetica,Arial,sans-serif';x.fillStyle=soft;x.fillText('20 synthetic requests · pass lines set before the run',40,90);line(104,40,w-40,.8);
    [['Outcomes right','20 / 20'],['Planted problems found','20 / 20'],['Findings without a rule','0'],['Citations verified','491 / 491'],['Time per request','10–20 s'],['Unsafe denials','0']].forEach((r,i)=>{const y=170+i*74;x.fillStyle='#2F4BDB';x.fillRect(40,y-22,24,24);x.strokeStyle='#F4EEE2';x.lineWidth=3;x.beginPath();x.moveTo(45,y-10);x.lineTo(50,y-4);x.lineTo(59,y-17);x.stroke();
      x.fillStyle=ink;x.font='19px Georgia,serif';x.fillText(r[0],78,y-3);x.font='italic 26px Georgia,serif';const tw=x.measureText(r[1]).width;x.fillText(r[1],w-40-tw,y-2);line(y+22,40,w-40,.3)});
    bars(640,760,20)}
  return c.toDataURL('image/jpeg',.9)};
const rvs=[...document.querySelectorAll('.rv')];
if(!still&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});rvs.forEach(el=>io.observe(el))}else rvs.forEach(el=>el.classList.add('in'));
/* stop motion, cleaned up: paper is nudged from pose to pose about twice a second, each piece on its own beat,
   and eases into every pose instead of jumping. The nudges are bigger just after it lands, then settle. */
const SWS=new Map();const sway=(e,a,r,t)=>{let s=SWS.get(e);if(!s){const R=()=>Math.random()*2-1;s={b:430+Math.random()*190,o:Math.random()*900,p:[]};for(let i=0;i<9;i++){let q;do{q=[R(),R(),R()]}while(i&&Math.abs(q[2]-s.p[i-1][2])<.6);s.p.push(q)}SWS.set(e,s)}
  const u=(t+s.o)/s.b,n=Math.floor(u),k=Math.min(1,(u-n)*s.b/270),q=k*k*(3-2*k),A=s.p[n%9],B=s.p[(n+1)%9],m=1+1.3*Math.exp(-Math.max(0,t-1300)/700);return[0,1,2].map(i=>(A[i]+(B[i]-A[i])*q)*m*(i<2?a:r))};
/* the tape's edge wobbles, a touch slower than before */
if(!still){let bn=0;const BT=[...document.querySelectorAll('.boil')];setInterval(()=>{if(document.hidden)return;bn=(bn+1)%3;for(const e of BT)e.dataset.b=bn},190)}
