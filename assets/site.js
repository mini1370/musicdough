(function(){var d=document.documentElement,q=new URLSearchParams(location.search).get('lang'),s;try{s=localStorage.getItem('md-lang')}catch(e){}
var l=(q==='ko'||q==='en')?q:(s||((navigator.language||'ko').toLowerCase().indexOf('ko')===0?'ko':'en'));d.setAttribute('data-lang',l);d.lang=l;
document.addEventListener('click',function(e){var b=e.target.closest('.lang button');if(!b)return;var v=b.getAttribute('data-l');d.setAttribute('data-lang',v);d.lang=v;try{localStorage.setItem('md-lang',v)}catch(x){}})})();
