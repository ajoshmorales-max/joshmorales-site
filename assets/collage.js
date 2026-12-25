/* joshmorales.ai collage helpers, shared by the home page and assets/site.js: painted paper textures and the paper sway. */
window.collage=(()=>{
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const SZ={ledger:[600,800],punch:[740,325],blueprint:[600,450],halftone:[500,500]};
/* one texture, painted on a canvas and returned as a JPEG data URL */
const tex=(kind,w=(SZ[kind]||[700])[0],h=(SZ[kind]||[0,700])[1])=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');seed=kind.length*977+13;
  const speck=(n,col,a)=>{for(let i=0;i<n;i++){x.fillStyle=`rgba(${col},${rnd()*a})`;x.fillRect(rnd()*w,rnd()*h,rnd()*2+.5,rnd()*2+.5)}};
  if(kind==='yellow'||kind==='paper'||kind==='plain'){x.fillStyle=kind==='yellow'?'#E6B52C':'#ECE3D0';x.fillRect(0,0,w,h);speck(9000,'60,40,10',.18);speck(3000,'255,250,230',.25);
    x.strokeStyle='rgba(40,30,12,.75)';for(let i=0;i<(kind==='plain'?0:5);i++){const px=rnd()*w;x.lineWidth=rnd()*1.2+.5;x.beginPath();x.moveTo(px,0);for(let y=0;y<=h;y+=40)x.lineTo(px+(rnd()-.5)*3,y);x.stroke();
      for(let k=0;k<4;k++){const ty=rnd()*h;x.beginPath();x.moveTo(px-14-rnd()*20,ty);x.lineTo(px+14+rnd()*20,ty+(rnd()-.5)*6);x.stroke()}}}
  if(kind==='sketch'){x.fillStyle='#E8E0CF';x.fillRect(0,0,w,h);x.strokeStyle='#1B1712';x.lineCap='round';
    for(let i=0;i<150;i++){const y0=rnd()*h,amp=8+rnd()*26;x.lineWidth=rnd()*6+1.2;x.globalAlpha=.55+rnd()*.4;x.beginPath();x.moveTo(-20,y0);for(let px=0;px<=w+40;px+=40)x.quadraticCurveTo(px+20,y0+(rnd()-.5)*amp,px+40,y0+(rnd()-.5)*amp*.6);x.stroke()}x.globalAlpha=1;speck(4000,'30,24,18',.2)}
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
  return c.toDataURL('image/jpeg',.82)};
/* stop motion: paper is nudged from pose to pose about twice a second, each piece on its own beat,
   and eases into every pose instead of jumping. The nudges are bigger just after it lands, then settle. */
const SWS=new Map();const sway=(e,a,r,t)=>{let s=SWS.get(e);if(!s){const R=()=>Math.random()*2-1;s={b:430+Math.random()*190,o:Math.random()*900,p:[]};for(let i=0;i<9;i++){let q;do{q=[R(),R(),R()]}while(i&&Math.abs(q[2]-s.p[i-1][2])<.6);s.p.push(q)}SWS.set(e,s)}
  const u=(t+s.o)/s.b,n=Math.floor(u),k=Math.min(1,(u-n)*s.b/270),q=k*k*(3-2*k),A=s.p[n%9],B=s.p[(n+1)%9],m=1+1.3*Math.exp(-Math.max(0,t-1300)/700);return[0,1,2].map(i=>(A[i]+(B[i]-A[i])*q)*m*(i<2?a:r))};
return{tex,sway}
})();
