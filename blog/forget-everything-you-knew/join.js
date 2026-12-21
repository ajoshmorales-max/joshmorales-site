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
  // the shell's strip is the only running header, so the section's own one folds away
  s.textContent='.frame{padding-top:0!important}.top{height:0!important;padding:0!important;border:0!important;overflow:hidden;visibility:hidden}';
  document.head.appendChild(s);
  window.addEventListener('message',function(e){
    if(e.source!==window.parent||!e.data||e.data.join!=='key')return;
    document.dispatchEvent(new KeyboardEvent('keydown',{key:e.data.key}));
  });
  document.addEventListener('DOMContentLoaded',function(){JOIN.post('ready')});
})();
