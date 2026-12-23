'use strict';
const catalog=[
 {id:1,name:'The Daybreak',type:'Medium',notes:'Chocolate · toasted pecan',description:'A comforting everyday cup.',price:11.50,position:'top left',label:'Terracotta pouch'},
 {id:2,name:'Wild Orchard',type:'Medium',notes:'Orange · blackcurrant',description:'Bright with a fruit-led finish.',price:12.50,position:'top right',label:'Olive green pouch'},
 {id:3,name:'After Hours',type:'Dark',notes:'Dark cocoa · molasses',description:'Full-bodied and richly roasted.',price:12,position:'bottom left',label:'Charcoal pouch'},
 {id:4,name:'Quiet Morning',type:'Decaf',notes:'Caramel · apple',description:'A mellow cup without the buzz.',price:13,position:'bottom right',label:'Golden ochre pouch'},
];
const $=id=>document.getElementById(id),money=n=>'£'+n.toFixed(2),key='ember-field-cart-3';
let cart={},filter='All',toastTimer,previousFocus;
try{const saved=JSON.parse(localStorage.getItem(key)||'{}'); for(const p of catalog){if(Number.isInteger(saved[p.id])&&saved[p.id]>0)cart[p.id]=Math.min(99,saved[p.id]);}}catch{}
const persist=()=>{try{localStorage.setItem(key,JSON.stringify(cart))}catch{}};
function render(next='All',focusProduct){
 filter=next;
 const visible=catalog.filter(p=>filter==='All'||p.type===filter);
 $('result-count').textContent=visible.length+' '+(visible.length===1?'coffee':'coffees');
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
 $('products').innerHTML=visible.map(p=>`<article class="product-card" id="product-${p.id}"><div class="product-photo" role="img" aria-label="${p.label} of Ember and Field coffee, photographed on a sandstone plinth" style="--photo-position:${p.position}"><span class="roast-label">${p.type} roast</span></div><div class="product-info"><div class="product-line"><h3>${p.name}</h3><b>${money(p.price)}</b></div><p class="tasting">${p.notes}</p><p class="product-desc">${p.description}</p><div class="buy-row"><span>250g · Whole bean</span><button class="btn outline add" data-add="${p.id}" aria-label="Add ${p.name} to basket"><span>Add to basket</span><b aria-hidden="true">+</b></button></div></div></article>`).join('');
 if(focusProduct){const card=$('product-'+focusProduct); if(card){card.scrollIntoView({block:'center',behavior:'smooth'});card.querySelector('button').focus({preventScroll:true});}}
}
function update(){
 let count=0,total=0;
 $('cart-items').innerHTML=catalog.filter(p=>cart[p.id]).map(p=>{const n=cart[p.id];count+=n;total+=p.price*n;return `<div class="cart-line"><div class="cart-photo" style="--photo-position:${p.position}" aria-hidden="true"></div><div class="cart-copy"><b>${p.name}</b><small>${p.type} · 250g</small><div class="qty"><button data-minus="${p.id}" aria-label="Remove one ${p.name}">−</button><span aria-label="Quantity">${n}</span><button data-plus="${p.id}" aria-label="Add one ${p.name}" ${n>=99?'disabled':''}>+</button></div></div><strong>${money(n*p.price)}</strong></div>`}).join('');
 $('count').textContent=count;
 $('total').textContent=money(total);
 $('empty').hidden=count>0;
 $('review-order').disabled=count===0;
 if(count===0&& !$('checkout-preview').hidden)setMode('basket');
 persist();
}
function setMode(mode){
 const review=mode==='checkout'&&Object.values(cart).some(n=>n>0);
 $('basket-title').textContent=review?'Checkout review':'Your basket';
 $('drawer-kicker').textContent=review?'ORDER SUMMARY':'YOUR COFFEE SELECTION';
 $('checkout-preview').hidden=!review;
 $('back-to-basket').hidden=!review;
 $('review-order').hidden=review;
}
function openBasket(mode='basket'){
 previousFocus=document.activeElement;
 setMode(mode);
 if(!$('basket').open)$('basket').showModal();
 $('close-basket').focus();
}
function closeBasket(){
 if($('basket').open)$('basket').close();
}
function notify(p){
 $('toast-title').textContent=p.name+' added';
 $('toast-detail').textContent='In your basket · '+money(p.price);
 $('toast').hidden=false;
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('toast').hidden=true;},4200);
}
function addProduct(id,button){
 const p=catalog.find(x=>x.id===id);if(!p)return;cart[id]=Math.min(99,(cart[id]||0)+1);update();
 notify(p);
 if(button){const label=button.querySelector('span');label.textContent='Added ✓';button.classList.add('added');clearTimeout(button._timer);button._timer=setTimeout(()=>{label.textContent='Add to basket';button.classList.remove('added')},1250);}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.filter)render(b.dataset.filter);
 if(b.dataset.pick)render('All',Number(b.dataset.pick));
 if(b.dataset.add)addProduct(Number(b.dataset.add),b);
 if(b.dataset.plus){const id=Number(b.dataset.plus);cart[id]=Math.min(99,(cart[id]||0)+1);update();const next=$('cart-items').querySelector('[data-plus="'+id+'"]');if(next&&!next.disabled)next.focus();}
 if(b.dataset.minus){const id=Number(b.dataset.minus);cart[id]=Math.max(0,(cart[id]||0)-1);if(!cart[id])delete cart[id];update();const next=$('cart-items').querySelector('[data-minus="'+id+'"]');if(next)next.focus();else $('close-basket').focus();}
});
$('basket-toggle').onclick=()=>openBasket();
$('checkout-toggle').onclick=()=>openBasket('checkout');
$('toast-view').onclick=()=>{$('toast').hidden=true;openBasket()};
$('close-basket').onclick=closeBasket;
$('continue-shopping').onclick=()=>{closeBasket();$('shop').scrollIntoView();};
$('review-order').onclick=()=>{setMode('checkout');$('back-to-basket').focus()};
$('back-to-basket').onclick=()=>{setMode('basket');$('review-order').focus()};
$('basket').addEventListener('close',()=>{if(previousFocus&&document.contains(previousFocus))previousFocus.focus();});
$('basket').addEventListener('click',e=>{if(e.target===$('basket')){const r=$('basket').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeBasket();}});
render();update();
