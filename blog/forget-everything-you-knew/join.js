// Joins a section to the shell (index.html). Opened on its own, a section still works by itself.
(function(){
  var q=new URLSearchParams(location.search);
  var on=window.parent!==window&&q.has('i');
  var i=+q.get('i')||1,n=+q.get('n')||1;
  window.JOIN={on:on,prev:on&&i>1,next:on&&i<n,last:on&&q.get('at')==='last',
    post:function(t){if(on)window.parent.postMessage({join:t},'*')},
    end:function(){this.post(this.next?'next':'restart')}};
  if(!on)return;
  document.documentElement.classList.add('joined');
  var s=document.createElement('style');
  // the shell's strip is the running header, so the section starts right under it
  s.textContent='.frame{padding-top:0!important}'+
    // the site's menu sits above the piece, so each part gives back the same height from its empty margins
    '@media (max-width:760px){.joined .frame{padding-bottom:8px}.joined .head{padding-top:12px}.joined .stage{'+(/\/s1/.test(location.pathname)?'':'padding-top:14px;')+'padding-bottom:6px}.joined .nav{padding-top:8px;gap:5px 8px}}'+
    '@media (min-width:761px) and (max-height:860px){.joined .frame{padding-bottom:14px}.joined .head{padding-top:22px}.joined .stage{padding-bottom:10px}.joined .nav{padding-top:12px}}';
  // on a short screen the row with Next stays at the bottom of the view, and the slide scrolls behind it
  s.textContent+='@media (max-height:740px){html{scroll-padding-bottom:96px}.joined .nav{position:sticky;bottom:0;z-index:5;background:var(--paper);padding-bottom:8px;margin-bottom:-8px;transition:border-color .7s,background-color .7s ease}}';
  document.head.appendChild(s);
  window.addEventListener('message',function(e){
    if(e.source!==window.parent||!e.data||e.data.join!=='key')return;
    document.dispatchEvent(new KeyboardEvent('keydown',{key:e.data.key}));
  });
  document.addEventListener('DOMContentLoaded',function(){JOIN.post('ready')});
})();
