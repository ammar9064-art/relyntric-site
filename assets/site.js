(function(){
var d=document,$=function(s){return d.querySelector(s)};
var motion=matchMedia('(prefers-reduced-motion: reduce)');
var still=motion.matches;
var top=$('.top'),menu=$('.menu');
function closeMenu(){top.classList.remove('open');menu.setAttribute('aria-expanded','false');}
if(menu){
 menu.addEventListener('click',function(){var open=top.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 top.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',closeMenu);});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&top.classList.contains('open')){closeMenu();menu.focus();}});
 d.addEventListener('click',function(e){if(!top.contains(e.target))closeMenu();});
}
if(!still&&'IntersectionObserver' in window){
 var observer=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('pending');observer.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -24px 0px'});
 d.querySelectorAll('.reveal').forEach(function(el){
   if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pending');observer.observe(el);}
 });
 motion.addEventListener('change',function(e){if(e.matches){observer.disconnect();d.querySelectorAll('.pending').forEach(function(el){el.classList.remove('pending');});}});
}
/* sample walkthrough: changes this page only */
var draft=$('#draft');
if(draft){var TEXT="Hi Karen,\n\nThanks for getting in touch. A 12-year-old tank leaking from the base usually needs replacing, so it is worth having someone look at it soon.\n\nWe do install tankless units. I can come by Thursday morning between 9 and 11 to look at the gas line and venting and give you a written quote.\n\nIf the leak gets worse before then, shut off the cold water valve above the tank and call the shop.\n\nDoes Thursday work?";
  var show=$('#show'),ok=$('#ok'),again=$('#again'),says=$('#says'),st=$('#stamp'),timer;
  var reset=function(){clearInterval(timer);draft.value='';draft.readOnly=true;show.disabled=false;show.hidden=false;ok.disabled=true;st.classList.remove('on');says.textContent='Nothing drafted yet.'};
  var ready=function(){draft.value=TEXT;draft.readOnly=false;ok.disabled=false;says.textContent='Draft ready. Change anything you like, then approve it.'};
  show.onclick=function(){show.disabled=true;show.hidden=true;if(still)return ready();var i=0;says.textContent='Filling in the sample draft.';timer=setInterval(function(){i+=7;draft.value=TEXT.slice(0,i);if(i>=TEXT.length){clearInterval(timer);ready()}},16)};
  ok.onclick=function(){ok.disabled=true;draft.readOnly=true;st.classList.add('on');says.textContent='Sample approved. In a real setup, this is the point where you would press send in your own email. This page did not send or save anything.'};
  again.onclick=reset;reset()}
/* tally sheet */
var t=$('#tally');
if(t){var calc=function(){var v=function(n){var x=parseFloat(t.elements[n].value);return isFinite(x)&&x>0?x:0};
  var now=(v('q')*v('qm')+v('f')*v('fm'))/60+v('r'),s=v('s');
  $('#share').textContent=s+'%';$('#now').textContent=now.toFixed(1);$('#back').textContent=(now*s/100).toFixed(1)+' hours a week';
  $('#sumline').textContent=now.toFixed(1)+' hours × '+s+'% = '+(now*s/100).toFixed(1)+' hours'};
  t.addEventListener('input',calc);t.addEventListener('submit',function(e){e.preventDefault()});calc()}
/* enquiry form */
var f=$('#req');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button'),er=$('#err');er.hidden=true;b.disabled=true;b.textContent='Sending';
  fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))})
  .then(function(r){return r.json().then(function(j){if(!r.ok||!j.success)throw 0})})
  .then(function(){var o=$('#done');f.hidden=true;o.hidden=false;o.focus()})
  .catch(function(){b.disabled=false;b.textContent='Send my request';er.hidden=false})});
})();
