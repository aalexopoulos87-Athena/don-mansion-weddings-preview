(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var hdr=document.querySelector('header.top');function sc(){hdr.classList.toggle('solid',scrollY>innerHeight*0.6)}addEventListener('scroll',sc,{passive:true});sc();
var menu=document.getElementById('menu');document.getElementById('mopen').onclick=function(){menu.classList.add('on');menu.setAttribute('aria-hidden','false')};
function cm(){menu.classList.remove('on');menu.setAttribute('aria-hidden','true')}document.getElementById('mclose').onclick=cm;menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',cm)});
var v=document.getElementById('dv');if(v&&!RM){v.src=v.dataset.src;var p=v.play();if(p&&p.then)p.then(function(){v.classList.add('live')}).catch(function(){});v.addEventListener('playing',function(){v.classList.add('live')})}
var G=window.GAL,strip=document.getElementById('strip'),lb=document.getElementById('lb'),li=lb.querySelector('img'),lp=lb.querySelector('p'),k=0;
G.forEach(function(g,i){var f=document.createElement('figure');f.innerHTML='<img src="../img/'+g[0]+'.jpg" alt="'+window.GALT[i]+'" loading="lazy"><figcaption>'+window.GALT[i]+'</figcaption>';f.onclick=function(){k=i;show();lb.classList.add('on');lb.setAttribute('aria-hidden','false')};strip.appendChild(f)});
function show(){li.src='../img/'+G[k][0]+'.jpg';lp.textContent=G[k][1]}function lbClose(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true')}
lb.querySelector('.x').onclick=lbClose;lb.querySelector('.pv').onclick=function(){k=(k-1+G.length)%G.length;show()};lb.querySelector('.nx').onclick=function(){k=(k+1)%G.length;show()};lb.onclick=function(e){if(e.target===lb)lbClose()};
addEventListener('keydown',function(e){if(e.key==='Escape'){lbClose();cm()}if(!lb.classList.contains('on'))return;if(e.key==='ArrowRight')lb.querySelector('.nx').click();if(e.key==='ArrowLeft')lb.querySelector('.pv').click()});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
})();