/* iPhone／Safari 影片：先整支下載再播（主機不支援分段傳輸時也能播）；系統不准自動播放時改用會動的圖片，或在第一次觸碰時播放 */
(function(){
var d=document;if(matchMedia('(prefers-reduced-motion:reduce)').matches||!/Apple/.test(navigator.vendor||''))return;
var vs=[].slice.call(d.querySelectorAll('video[autoplay]')),wait=[];
function img(v){if(v._i)return;var s=v.getAttribute('data-anim');if(!s)return;var i=v._i=new Image();i.alt='';i.setAttribute('aria-hidden','true');i.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';i.onload=function(){if(v.paused)v.after(i)};i.src=s}
function play(v){v.muted=true;var p=v.play();if(p)p.then(function(){if(v._i)v._i.remove();wait=wait.filter(function(x){return x!==v})},function(e){if(e.name==='AbortError')return;if(wait.indexOf(v)<0)wait.push(v);img(v)})}
function load(v){if(v._l)return play(v);v._l=1;
 var u=v.getAttribute('src');
 if(!u)[].some.call(v.querySelectorAll('source'),function(s){if(!s.media||matchMedia(s.media).matches){u=s.getAttribute('src');return true}});
 fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){
  [].forEach.call(v.querySelectorAll('source'),function(s){s.remove()});
  v.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));play(v)}).catch(function(){v._l=0;img(v)})}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)load(e.target)})},{rootMargin:'300px'});
vs.forEach(function(v){io.observe(v)});
['touchend','click'].forEach(function(t){d.addEventListener(t,function(){wait.slice().forEach(play)},{passive:true})});
d.addEventListener('visibilitychange',function(){if(!d.hidden)vs.forEach(function(v){if(v._l&&v.paused)play(v)})});
})();
