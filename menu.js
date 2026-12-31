/* 手機選單開關 */
(function(){var h=document.querySelector('header'),b=h&&h.querySelector('.mn');if(!b)return;
function set(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'關閉選單':'打開選單')}
b.addEventListener('click',function(){set(!h.classList.contains('open'))});
document.addEventListener('click',function(e){if(!b.contains(e.target)&&(!e.target.closest||!e.target.closest('header nav')||e.target.closest('header nav a')))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open')){set(false);b.focus()}});
})();
