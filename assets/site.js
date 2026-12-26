(function(){
var d=document,$=function(s){return d.querySelector(s)};
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!still){
  d.documentElement.classList.add('motion');
  var scene=$('.scene'),stack=$('.stack'),photo=$('.photo'),lis=d.querySelectorAll('.copies li'),due=false;
  var cl=function(n){return Math.max(0,Math.min(1,n))},ease=function(t){return t*t*(3-2*t)};
  var draw=function(){due=false;var h=innerHeight;
    if(scene){var r=scene.getBoundingClientRect(),p=cl(-r.top/Math.max(1,r.height-h));
      stack.style.setProperty('--a',ease(cl((p-.12)/.32)));stack.style.setProperty('--b',ease(cl((p-.54)/.32)));
      var n=p<.3?0:p<.72?1:2;lis.forEach(function(l,i){l.classList.toggle('on',i===n)})}
    if(photo){var q=photo.getBoundingClientRect();photo.style.setProperty('--p',ease(cl((h-q.top)/(h*.85))))}};
  var ask=function(){if(!due){due=true;requestAnimationFrame(draw)}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);draw();
  var rows=[].slice.call(d.querySelectorAll('.match tbody tr'));
  if(rows.length){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();rows.forEach(function(r,i){setTimeout(function(){r.classList.add('in')},260*i+200)})}},{threshold:.45});io.observe($('.match'))}
}
/* sample walkthrough: changes this page only */
var draft=$('#draft');
if(draft){var TEXT="Hi Karen,\n\nThanks for getting in touch. A 12-year-old tank leaking from the base usually needs replacing, so it is worth having someone look at it soon.\n\nWe do install tankless units. I can come by Thursday morning between 9 and 11 to look at the gas line and venting and give you a written quote.\n\nIf the leak gets worse before then, shut off the cold water valve above the tank and call the shop.\n\nDoes Thursday work?";
  var show=$('#show'),ok=$('#ok'),again=$('#again'),says=$('#says'),st=$('#stamp'),timer;
  var reset=function(){clearInterval(timer);draft.value='';draft.readOnly=true;show.disabled=false;ok.disabled=true;st.classList.remove('on');says.textContent='Nothing drafted yet.'};
  var ready=function(){draft.value=TEXT;draft.readOnly=false;ok.disabled=false;says.textContent='Draft ready. Change anything you like, then approve it.'};
  show.onclick=function(){show.disabled=true;if(still)return ready();var i=0;says.textContent='Filling in the sample draft.';timer=setInterval(function(){i+=7;draft.value=TEXT.slice(0,i);if(i>=TEXT.length){clearInterval(timer);ready()}},16)};
  ok.onclick=function(){ok.disabled=true;draft.readOnly=true;st.classList.add('on');says.textContent='Sample approved. In a real setup, this is the point where you would press send in your own email. This page did not send or save anything.'};
  again.onclick=reset;reset()}
/* tally sheet */
var t=$('#tally');
if(t){var calc=function(){var v=function(n){var x=parseFloat(t.elements[n].value);return isFinite(x)&&x>0?x:0};
  var now=(v('q')*v('qm')+v('f')*v('fm'))/60+v('r'),s=v('s');
  $('#share').textContent=s+'%';$('#now').textContent=now.toFixed(1);$('#back').textContent=(now*s/100).toFixed(1)+' hours a week';
  $('#sumline').textContent=now.toFixed(1)+' hours x '+s+'% = '+(now*s/100).toFixed(1)+' hours'};
  t.addEventListener('input',calc);t.addEventListener('submit',function(e){e.preventDefault()});calc()}
/* enquiry form */
var f=$('#req');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button'),er=$('#err');er.hidden=true;b.disabled=true;b.textContent='Sending';
  fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))})
  .then(function(r){return r.json().then(function(j){if(!r.ok||!j.success)throw 0})})
  .then(function(){var o=$('#done');f.hidden=true;o.hidden=false;o.focus()})
  .catch(function(){b.disabled=false;b.textContent='Send my request';er.hidden=false})});
})();
