// Scene engine for the opening, s5 and s6. Same behaviour as s1 to s4:
// Next / Back / Replay, dots, arrow keys, and a hand-off to the shell at either end.
window.Scenes=function(SC){
  var N=SC.length;
  // a part may show only some of these scenes (?lo=&hi=), so one file can sit in two places in the story
  var qs=new URLSearchParams(location.search),LO=Math.max(1,+qs.get('lo')||1),HI=Math.min(N,+qs.get('hi')||N);
  var $=function(id){return document.getElementById(id)};
  var root=$('root'),h1=$('h1'),deck=$('deck'),note=$('note');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scene=0,run=0;

  for(var i=LO-1;i<HI;i++){(function(i){var d=document.createElement('button');d.setAttribute('aria-label','Scene '+(i+1));d.onclick=function(){go(i+1)};$('dots').appendChild(d)})(i)}

  function ctx(my,skip){return{skip:skip,alive:function(){return my===run},
    wait:function(ms){return new Promise(function(res,rej){if(skip)return res();setTimeout(function(){my===run?res():rej(0)},ms)})},
    settle:function(){void root.offsetWidth;root.classList.remove('instant')},
    show:function(){for(var k=0;k<arguments.length;k++)$(arguments[k]).classList.remove('pre')}}}
  function chrome(i){
    $('pos').textContent=(i-LO+1)+' of '+(HI-LO+1);
    [].forEach.call($('dots').children,function(d,k){d.setAttribute('aria-current',k===i-LO?'true':'false')});
    $('back').disabled=i===LO&&!JOIN.prev;$('next').textContent=i===HI&&!JOIN.next?'Start over':'Next';
  }
  function go(i,opts){
    opts=opts||{};var skip=!!opts.skip||reduce;var changed=i!==scene;
    scene=i;run++;var my=run;window.__done=false;chrome(i);
    var s=SC[i-1],c=ctx(my,skip);
    function body(){
      if(my!==run)return;
      root.classList.add('instant');root.dataset.scene=i;
      document.documentElement.classList.toggle('night',!!s.night);JOIN.post(s.night?'night':'day');
      h1.textContent=s.h;deck.innerHTML=s.d||'';note.textContent=s.note||'';
      h1.classList.remove('out');deck.classList.remove('out');
      [].forEach.call(root.querySelectorAll('.sc[data-s="'+i+'"] [data-a]'),function(el){el.classList.add('pre')});
      s.play(c).then(function(){if(my!==run)return;
        if(skip){void root.offsetWidth;requestAnimationFrame(function(){root.classList.remove('instant')})}
        window.__done=true}).catch(function(){});
    }
    if(changed&&!skip&&h1.textContent){h1.classList.add('out');deck.classList.add('out');setTimeout(body,300)}
    else body();
  }
  $('next').onclick=function(){if(scene===HI&&JOIN.on)return JOIN.end();go(scene===HI?LO:scene+1)};
  $('back').onclick=function(){if(scene>LO)go(scene-1);else if(JOIN.prev)JOIN.post('prev')};
  $('replay').onclick=function(){go(scene)};
  document.addEventListener('keydown',function(e){
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();if(scene<HI)go(scene+1);else if(JOIN.next)JOIN.post('next')}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();if(scene>LO)go(scene-1);else if(JOIN.prev)JOIN.post('prev')}
    else if(e.key==='r'||e.key==='R'){go(scene)}
  });
  var lastW=window.innerWidth,rz;
  window.addEventListener('resize',function(){if(window.innerWidth===lastW)return;lastW=window.innerWidth;clearTimeout(rz);rz=setTimeout(function(){go(scene,{skip:true})},150)});
  window.__go=go;
  if(JOIN.last)go(HI,{skip:true});else go(LO);
};
