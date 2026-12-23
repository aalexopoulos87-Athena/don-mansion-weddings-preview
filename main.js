(function(){
var D=document,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,detail=D.body.classList.contains('detail'),root=detail?'../':'';
D.documentElement.classList.add('js');
function $(s,c){return (c||D).querySelector(s)}function $$(s,c){return [].slice.call((c||D).querySelectorAll(s))}
var hdr=$('header.top');function sc(){hdr.classList.toggle('solid',scrollY>60)}addEventListener('scroll',sc,{passive:true});sc();
/* menu */
var menu=$('#menu'),mo=$('#mopen');function setMenu(on){menu.classList.toggle('on',on);menu.inert=!on;menu.setAttribute('aria-hidden',!on);mo.setAttribute('aria-expanded',on);D.body.classList.toggle('lock',on)}
mo.onclick=function(){setMenu(true)};$('#mclose').onclick=function(){setMenu(false)};$$('a',menu).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
/* films */
var hv=$('#herov');if(hv){if(Math.min(innerWidth,screen.width)<=700)hv.dataset.src=hv.dataset.srcMobile;if(!RM){hv.src=hv.dataset.src;hv.play().catch(function(){})}}
var userPaused=false;
var vio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&!RM){if(!v.src){v.src=v.dataset.src;v.addEventListener('playing',function(){v.classList.add('live')})}if(!(userPaused&&v.closest('.hero')))v.play().catch(function(){})}else if(v.src)v.pause()})},{rootMargin:'150px'});
$$('video[data-lazy]').forEach(function(v){vio.observe(v)});
var pb=$('#pause');if(pb){if(RM)pb.hidden=true;pb.onclick=function(){var v=$('.hero video');userPaused=!userPaused;userPaused?v.pause():v.play().catch(function(){});pb.textContent=userPaused?'Play film':'Pause film';pb.setAttribute('aria-pressed',userPaused)}}
/* invitation cards */
if(!RM){if(matchMedia('(hover:hover)').matches){$$('.gift').forEach(function(g){var v=$('video',g);function on(){if(!v.src)v.src=v.dataset.src;v.play().then(function(){v.classList.add('live')}).catch(function(){})}function off(){v.classList.remove('live');v.pause()}g.addEventListener('mouseenter',on);g.addEventListener('focus',on);g.addEventListener('mouseleave',off);g.addEventListener('blur',off)})}else{var gio=new IntersectionObserver(function(es){es.forEach(function(e){var v=$('video',e.target);if(!v)return;if(e.isIntersecting){if(!v.src){v.src=v.dataset.src;v.addEventListener('playing',function(){v.classList.add('live')})}v.play().then(function(){v.classList.add('live')}).catch(function(){})}else if(v.src){v.pause()}})},{threshold:.45});$$('.gift').forEach(function(g){gio.observe(g)})}}
/* reveals */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.05});$$('.rv').forEach(function(el){io.observe(el)});
/* sub nav state */
var subs=$$('.sub a');if(subs.length){addEventListener('scroll',function(){var cur='';subs.forEach(function(a){var s=$(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<200)cur=a.getAttribute('href')});subs.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')===cur)})},{passive:true})}
/* lightbox */
var lb=$('#lb'),li=$('img',lb),lp=$('p',lb),L=[],k=0,lbBack;
function show(){li.src=L[k][0];li.alt=L[k][1];lp.textContent=L[k][1]}
function lbOpen(list,i){lbBack=D.activeElement;L=list;k=i;show();lb.inert=false;lb.classList.add('on');lb.setAttribute('aria-hidden','false');D.body.classList.add('lock');setTimeout(function(){$('.x',lb).focus()},50)}
function lbClose(){if(!lb.classList.contains('on'))return;lb.classList.remove('on');lb.inert=true;lb.setAttribute('aria-hidden','true');D.body.classList.remove('lock');lbBack&&lbBack.focus()}
function step(d){k=(k+d+L.length)%L.length;show()}
$('.x',lb).onclick=lbClose;$('.pv',lb).onclick=function(){step(-1)};$('.nx',lb).onclick=function(){step(1)};lb.onclick=function(e){if(e.target===lb)lbClose()};
$$('[data-lb]').forEach(function(f,i,all){function o(){lbOpen(all.map(function(x){return [x.dataset.lb,x.dataset.cap]}),i)}f.onclick=o;f.onkeydown=function(e){if(e.key==='Enter')o()}});
/* gallery */
var grid=$('#grid');if(grid){var filt='All',all=false,more=$('#moreg');
function draw(){var items=window.GALLERY.filter(function(g){return filt==='All'||g[3]===filt}),n=all?items.length:(innerWidth<=700?8:16);grid.innerHTML='';items.slice(0,n).forEach(function(g,i){var b=D.createElement('button');b.type='button';var im=new Image();im.loading='lazy';im.src=g[0];im.alt=g[1];b.appendChild(im);b.onclick=function(){lbOpen(items.map(function(x){return [x[0],x[1]+' · Photo: '+x[2]]}),i)};grid.appendChild(b)});more.hidden=items.length<=n;more.textContent='View all '+items.length+' photographs'}
$$('.filters button').forEach(function(b){b.onclick=function(){filt=b.dataset.f;$$('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw()}});more.onclick=function(){all=true;draw()};draw()}
/* inquiry drawer */
var P={venue:5000,planner:2000,design:1500,photo:3000,hair:300,dress:1000,suite:300,shoot:200},N={planner:'Wedding planner',design:'Event design + 3D',photo:'Photo / Video',hair:'Bride make-up and hairstyle',dress:'Wedding dress rental',suite:'Honeymoon suite B&B',shoot:'Interior photoshoot'};
var PK={'Venue only':[],'Venue and planner':['planner'],'Venue, planner and design':['planner','design'],'Not sure yet':[]};
function eur(n){return '€'+n.toLocaleString('en-US')}
function chips(name,list,type,checked){return '<div class="chips">'+list.map(function(o){return '<label><input type="'+type+'" name="'+name+'" value="'+o[0]+'"'+(o[0]===checked?' checked':'')+'><span>'+o[1]+'</span></label>'}).join('')+'</div>'}
var scrim=D.createElement('div');scrim.className='scrim';var dr=D.createElement('aside');dr.className='drawer';dr.setAttribute('role','dialog');dr.setAttribute('aria-modal','true');dr.setAttribute('aria-label','Private inquiry');dr.inert=true;
dr.innerHTML='<div class="dtop"><div><span class="eyebrow">Don Mansion · Ialysos, Rhodes</span><h2>Private inquiry</h2></div><button class="dclose" type="button" aria-label="Close inquiry">✕</button></div><div class="dbody"><form id="inq" novalidate>'+
'<fieldset><legend>Your request</legend>'+chips('type',[['date','Wedding date inquiry'],['viewing','Private viewing']],'radio','date')+'</fieldset>'+
'<fieldset><legend>Your date</legend><div class="cal"><div class="calnav"><button type="button" data-m="-1" aria-label="Previous month">‹</button><span id="cm" aria-live="polite"></span><button type="button" data-m="1" aria-label="Next month">›</button></div><div class="days" id="days"></div></div><label class="check"><input type="checkbox" name="flex"> Our date is flexible</label></fieldset>'+
'<fieldset><legend>Guests</legend><div class="range"><input type="range" name="grange" min="2" max="300" value="100" aria-label="Guest count slider"><input type="number" name="guests" min="1" max="300" value="100" aria-label="Guest count"></div></fieldset>'+
'<fieldset><legend>Celebration style</legend>'+chips('style',[['Garden','Garden'],['Classic','Classic'],['Modern','Modern'],['Rustic','Rustic'],['Ballroom','Ballroom'],['Undecided','Undecided']],'radio','Undecided')+'</fieldset>'+
'<fieldset><legend>Package interest</legend>'+chips('pkg',Object.keys(PK).map(function(x){return [x,x]}),'radio','Venue only')+'</fieldset>'+
'<fieldset><legend>Services</legend>'+chips('add',Object.keys(N).map(function(x){return [x,N[x].replace('&','&amp;')+' '+eur(P[x])]}),'checkbox')+'<label class="field" style="margin-top:14px"><span>Chef catering, per person</span><select name="cater"><option value="0">Not included</option><option value="70">€70 per person</option><option value="150">€150 per person</option></select></label></fieldset>'+
'<fieldset><legend>About you</legend><label class="field"><span>Your names</span><input name="names" autocomplete="name" required></label><div class="two"><label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required></label><label class="field"><span>Phone (optional)</span><input name="phone" type="tel" autocomplete="tel"></label></div><label class="field"><span>Anything we should know</span><textarea name="msg" rows="3"></textarea></label></fieldset>'+
'<div class="summary" aria-live="polite"><h3>Your summary</h3><ul class="leaders" id="sum"></ul><div class="total"><span>Indicative list total</span><b id="tot"></b></div><p>From the estate price list, before VAT and taxes. Cleaning (€300), security (€200 per person), parking attendant (€200) and quoted services are not included. The €3,000 reservation deposit is paid on signing; the €2,000 security deposit is due 10 days before the wedding.</p></div>'+
'<p class="err" role="alert" hidden></p><button class="btn" type="submit">Review inquiry</button></form><div class="done" hidden tabindex="-1"></div></div>';
D.body.appendChild(scrim);D.body.appendChild(dr);
var f=$('#inq',dr),done=$('.done',dr),sel=null,view=new Date(2027,5,1),back;
var MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function nice(s){var a=s.split('-');return +a[2]+' '+MN[a[1]-1]+' '+a[0]}
function cal(){var y=view.getFullYear(),m=view.getMonth(),h=['Mo','Tu','We','Th','Fr','Sa','Su'].map(function(x){return '<small>'+x+'</small>'}).join(''),lead=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate(),i;for(i=0;i<lead;i++)h+='<span></span>';for(i=1;i<=n;i++){var s=iso(new Date(y,m,i));h+='<button type="button" data-d="'+s+'" aria-label="'+nice(s)+'" aria-pressed="'+(s===sel)+'">'+i+'</button>'}$('#days',dr).innerHTML=h;$('#cm',dr).textContent=MN[m]+' '+y;var b=$$('[data-m]',dr);b[0].disabled=y===2027&&m===5;b[1].disabled=y===2028&&m===9}
$$('[data-m]',dr).forEach(function(b){b.onclick=function(){var d=+b.dataset.m;do{view=new Date(view.getFullYear(),view.getMonth()+d,1)}while(view.getMonth()<5||view.getMonth()>9);cal()}});
$('#days',dr).onclick=function(e){var b=e.target.closest('[data-d]');if(!b)return;sel=b.dataset.d;f.flex.checked=false;cal();sum();$('[data-d="'+sel+'"]',dr).focus()};
function val(n){return f.elements[n].value}
function lines(){var g=Math.max(0,Math.min(300,+val('guests')||0)),r=[['The Estate Wedding',P.venue]];$$('input[name=add]:checked',f).forEach(function(c){r.push([N[c.value],P[c.value]])});var c=+val('cater');if(c&&g)r.push(['Chef catering, '+g+' × '+eur(c),c*g]);return r}
function facts(){return [['Request',val('type')==='viewing'?'Private viewing':'Wedding date inquiry'],['Date',sel?nice(sel)+(f.flex.checked?' (flexible)':''):(f.flex.checked?'Flexible':'Not chosen yet')],['Guests',val('guests')||'Not set'],['Style',val('style')],['Package',val('pkg')]]}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function sum(){var r=lines();$('#sum',dr).innerHTML=facts().slice(1,4).concat(r.map(function(x){return [x[0],eur(x[1])]})).map(function(x){return '<li><span>'+esc(x[0])+'</span><i></i><b>'+esc(x[1])+'</b></li>'}).join('');$('#tot',dr).textContent=eur(r.reduce(function(a,x){return a+x[1]},0))}
f.addEventListener('input',function(e){var n=e.target.name;if(n==='grange')f.guests.value=e.target.value;if(n==='guests')f.grange.value=e.target.value||2;if(n==='pkg'){var w=PK[e.target.value];$$('input[name=add]',f).forEach(function(c){if(c.value==='planner'||c.value==='design')c.checked=w.indexOf(c.value)>-1})}$('.err',dr).hidden=true;sum()});
f.onsubmit=function(e){e.preventDefault();var bad=[],g=+val('guests');if(!sel&&!f.flex.checked)bad.push('choose a date or tick flexible');if(!(g>=1&&g<=300))bad.push('enter 1 to 300 guests');if(!val('names').trim())bad.push('add your names');if(!val('email').trim()||!f.email.checkValidity())bad.push('add a valid email');var er=$('.err',dr);if(bad.length){er.textContent='Please '+bad.join(', ')+'.';er.hidden=false;return}
var r=lines(),text=facts().map(function(x){return x[0]+': '+x[1]}).concat(['Names: '+val('names'),'Email: '+val('email'),'Phone: '+(val('phone')||'not given'),'']).concat(r.map(function(x){return x[0]+': '+eur(x[1])})).concat(['Indicative list total (before VAT and taxes): '+eur(r.reduce(function(a,x){return a+x[1]},0)),val('msg')?'Note: '+val('msg'):'']).join('\n').trim();
done.innerHTML='<span class="eyebrow">Summary ready</span><h3>Thank you. Here is your inquiry.</h3><div class="note"><b>Preview only: nothing has been sent.</b> Online sending is not connected yet. To check your date now, call <a href="tel:+306943060090">+30 694 306 0090</a>.</div><pre></pre><button type="button" class="btn" data-copy>Copy summary</button><button type="button" class="btn line" data-edit>Edit details</button><ol><li>The estate confirms availability for your date.</li><li>A private viewing, in person or arranged with you.</li><li>Reservation agreement and €3,000 deposit.</li></ol>';
$('pre',done).textContent=text;f.hidden=true;done.hidden=false;$('.dbody',dr).scrollTop=0;done.focus();
$('[data-edit]',done).onclick=function(){done.hidden=true;f.hidden=false};$('[data-copy]',done).onclick=function(){var b=this;(navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject()).then(function(){b.textContent='Copied'},function(){b.textContent='Select the text above to copy'})}};
function pick(n,v){var el=$$('input[name='+n+']',f).filter(function(x){return x.value===v})[0];if(el)el.checked=true}
function open(o){back=D.activeElement;setMenu(false);done.hidden=true;f.hidden=false;pick('type',o.type||'date');if(o.style)pick('style',o.style);if(o.guests){f.guests.value=o.guests;f.grange.value=o.guests}if(o.date){var d=new Date(o.date+'T12:00');if(o.date>='2027-06-01'&&o.date<='2028-10-31'&&d.getMonth()>=5&&d.getMonth()<=9){sel=o.date;view=new Date(d.getFullYear(),d.getMonth(),1)}}cal();sum();dr.inert=false;dr.classList.add('on');scrim.classList.add('on');D.body.classList.add('lock');$('.dbody',dr).scrollTop=0;setTimeout(function(){$('.dclose',dr).focus()},80)}
function close(){if(!dr.classList.contains('on'))return;dr.classList.remove('on');scrim.classList.remove('on');dr.inert=true;D.body.classList.remove('lock');back&&back.focus&&back.focus()}
scrim.onclick=close;$('.dclose',dr).onclick=close;
D.addEventListener('click',function(e){var b=e.target.closest('[data-inquire]');if(b){e.preventDefault();open({type:b.dataset.type,style:b.dataset.style})}});
var bar=$('#datebar');if(bar)bar.onsubmit=function(e){e.preventDefault();open({date:bar.elements.date.value,guests:bar.elements.guests.value,style:bar.elements.style.value})};
addEventListener('keydown',function(e){if(e.key==='Escape'){lbClose();close();setMenu(false)}if(lb.classList.contains('on')){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
if(e.key==='Tab'&&dr.classList.contains('on')){var q=$$('button:not(:disabled),input,select,textarea,a[href]',dr).filter(function(x){return x.offsetParent});if(!q.length)return;if(e.shiftKey&&D.activeElement===q[0]){e.preventDefault();q[q.length-1].focus()}else if(!e.shiftKey&&D.activeElement===q[q.length-1]){e.preventDefault();q[0].focus()}}});
var qs=new URLSearchParams(location.search).get('setting');if(qs)open({style:qs.charAt(0).toUpperCase()+qs.slice(1)});
})();
