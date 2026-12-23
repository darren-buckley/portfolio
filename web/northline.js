'use strict';
const $=id=>document.getElementById(id),f=$('estimate-form');
function valid(section){for(const control of section.querySelectorAll('input,select,textarea'))if(!control.checkValidity()){control.reportValidity();return false;}return true;}
function step(n){
 for(let x=1;x<4;x++){$('step'+x).hidden=x!==n;for(const control of $('step'+x).querySelectorAll('input,select,textarea'))control.disabled=x!==n;}
 $('step-count').textContent=n===3?'Your preview':'Step '+n+' of 2';
 $('bar1').classList.toggle('on',n>=1);$('bar2').classList.toggle('on',n>=2);
}
document.querySelectorAll('[data-service]').forEach(b=>b.addEventListener('click',()=>{step(1);f.service.value=b.dataset.service;$('estimate').scrollIntoView({behavior:'smooth'});f.property.focus({preventScroll:true});}));
$('next-step').onclick=()=>{if(valid($('step1'))){step(2);f.postcode.focus();}};
$('previous-step').onclick=()=>{step(1);f.service.focus();};
f.addEventListener('submit',e=>{e.preventDefault();if($('step2').hidden){if(valid($('step1'))){step(2);f.postcode.focus();}return;}if(!valid($('step2')))return;const fields=[['Service',f.service.value],['Property',f.property.value],['Timing',f.timing.value],['Postcode',f.postcode.value.trim().toUpperCase()],['Job details',f.detail.value.trim()]];$('quote-result').replaceChildren();for(const [label,value]of fields){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;$('quote-result').append(dt,dd);}step(3);$('edit-enquiry').focus();});
$('edit-enquiry').onclick=()=>{step(1);f.service.focus();};
$('new-enquiry').onclick=()=>{f.reset();step(1);f.service.focus()};
step(1);
