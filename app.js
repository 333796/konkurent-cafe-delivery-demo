"use strict";
const $ = selector => document.querySelector(selector);
const paths = {
 mark:'<path d="M2 9h8m-9 5h7m3 0h17l-2 6H13zm1-3c.6-5 4-7.5 8-7.5s7.3 2.5 8 7.5zm5-4 .8-.5m5.5-.3 .8.4M11 16h17"/>',
 bag:'<path d="M5 8h14l1 12H4L5 8Zm4 2V7a3 3 0 1 1 6 0v3"/>',
 burger:'<path d="M3 10c.5-5 4.5-7 9-7s8.5 2 9 7H3Zm0 4c2-2 4 2 6 0s4 2 6 0 4 2 6 0M4 18h16l-1 3H5l-1-3Z"/>',
 fries:'<path d="m4 10 2 11h12l2-11c-4 3-12 3-16 0Zm2 1V4h3v7m2 1V2h3v10m2 0V5h3v6"/>',
 toast:'<path d="M5 11C1 9 3 4 7 4h10c4 0 6 5 2 7v9H5v-9Zm3 4 4-5m1 6 3-4"/>',
 street:'<path d="m4 20 4-4m-1-1a4 4 0 0 1 0-6l5-5a4.5 4.5 0 0 1 6.5 6.5l-5 5a4 4 0 0 1-6-.5Zm3-2 1-2 2 1 1-3 2 1"/>',
 coffee:'<path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zm13 1h2a2 2 0 1 1 0 4h-2M3 21h17M8 5V3m5 2V3"/>',
 tea:'<path d="M5 10h12v4a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zm12 1h2a2 2 0 1 1 0 4h-2M3 21h17M11 10c1-5 4-7 8-7-1 4-4 7-8 7"/>',
 drink:'<path d="M6 8h12l-2 13H8L6 8Zm-1 0h14m-7 0 2-6h4M10 13h.1m3 3h.1"/>',
 dog:'<path d="M4 19c-3-3-1-6 1-8l6-6c3-3 6-3 8-1s2 5-1 8l-6 6c-3 3-6 3-8 1Zm2-4 3-3 2 0 1-3 3-1 2-2"/>'
};
function icon(name){return '<svg class="ico" aria-hidden="true" viewBox="'+(name==="mark"?"0 0 32 24":"0 0 24 24")+'">'+paths[name]+'</svg>'}
for(const el of document.querySelectorAll("[data-icon]")) el.innerHTML=icon(el.dataset.icon);
const money = amount => new Intl.NumberFormat("ru-RU").format(amount)+" ₽";
const byId = new Map(products.map(p=>[p.id,p]));
const storageKey="konkurent-cafe-pages-demo-cart-v1";
const categoryById=new Map(categories.map(category=>[category.id,category]));
const sheet=$("#sheet"),body=$("#sheet-body");
let cart=[], current=null, view="", focusOrigin=null;
let orderComment="";
let payment="Наличными при получении";
let receiving="Доставка";
const configKey=(id,v,removed)=>[id,v,...removed].join("|");
function validRow(r){
 const p=byId.get(r?.id);
 return p && Number.isInteger(r.v) && p.variants[r.v] && Number.isInteger(r.qty) && r.qty>0 && r.qty<=99 && Array.isArray(r.removed) && r.removed.every(s=>(details[p.id]?.extras||[]).includes(s));
}
try {const data=JSON.parse(localStorage.getItem(storageKey));if(Array.isArray(data))cart=data.filter(validRow)}catch{}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(cart))}catch{} cartUI()}
const unitPrice=row=>byId.get(row.id).variants[row.v][1];
const sum=()=>cart.reduce((a,r)=>a+unitPrice(r)*r.qty,0);
const count=()=>cart.reduce((a,r)=>a+r.qty,0);
function spec(product){
 const labels=product.variants.map(variant=>variant[0]);
 if(labels.length===0)return "";
 const sized=labels.every(label=>/^\d+ (шт\.|мл|г)$/.test(label));
 const unit=labels[0].split(" ")[1];
 if(labels.length>1 && sized && labels.every(label=>label.endsWith(" "+unit))){
  return labels.map(label=>label.split(" ")[0]).join(" / ")+" "+unit;
 }
 return labels.join(" / ");
}
function canAddDirectly(product){
 return product.variants.length===1 && !details[product.id]?.extras?.length;
}
const illustrations = {
 "chocolate-shake": "glass/chocolate-shake",
 "banana-shake": "glass/banana-shake",
 "sea-buckthorn-tea": "glass/sea-buckthorn-tea",
 "sausage-street": "glass/sausage-street",
 "ham-street": "glass/ham-street",
 "corn-street": "glass/corn-street",
 corndogs: "glass/corndogs",
 signature: "burger",
 "egg-burger": "eggburger",
 strips: "strips",
 fries: "fries",
 wedges: "wedges",
 "egg-toast": "eggtoast",
 "americano": "glass/americano",
 "bacon-dog": "illustrations/bacon-dog",
 "banana-raf": "glass/banana-raf",
 "cappuccino": "glass/cappuccino",
 "chicken-toast": "illustrations/chicken-toast",
 "citrus-joy": "glass/citrus-joy",
 "classic-shake": "glass/classic-shake",
 "classic-tea-bag": "glass/classic-tea-bag",
 "corn-dog": "illustrations/corn-dog",
 "danish": "illustrations/danish",
 "espresso": "glass/espresso",
 "flat": "glass/flat",
 "fruit-tea-bag": "glass/fruit-tea-bag",
 "ham-toast": "illustrations/ham-toast",
 "honeymoon": "glass/honeymoon",
 "irish-latte": "glass/irish-latte",
 "irish-tea": "glass/irish-tea",
 "latte": "glass/latte",
 "lavender-raf": "glass/lavender-raf",
 "lemon-burst": "glass/lemon-burst",
 "melon-tea": "glass/melon-tea",
 "mojito-boy": "glass/mojito-boy",
 "mulled-tea": "glass/mulled-tea",
 "omelet-toast": "illustrations/omelet-toast",
 "peanut-toast": "illustrations/peanut-toast",
 "pomegranate-flat": "glass/pomegranate-flat",
 "raf": "glass/raf",
 "raspberry-cappuccino": "glass/raspberry-cappuccino",
 "raspberry-ginger-tea": "glass/raspberry-ginger-tea",
 "strawberry-delight": "glass/strawberry-delight",
 "strawberry-shake": "glass/strawberry-shake",
 "strawberry-tea": "glass/strawberry-tea",
 "sunny-shirley": "glass/sunny-shirley",
 "tropical-cocktail": "glass/tropical-cocktail",
 "watermelon-burst": "glass/watermelon-burst"
};
function productVisual(product, className){
 const illustration = illustrations[product.id];
 const file = product.image ? "menu/"+product.image : illustration;
 if(!file){
  return '<span class="'+className+' product-placeholder">'+icon(product.icon)+'<span>Фото нет</span></span>';
 }
 const badge = illustration && !product.image && className!=="cart-thumb"
  ? '<span class="illustration-tag">Иллюстрация</span>' : "";
 const pictureStyle = file.startsWith("glass/") ? "dish-cutout" : "dish-feather";
 return '<span class="'+className+' product-picture"><img class="'+pictureStyle+'" src="'+file.split("/").at(-1)+'.webp" alt="" loading="lazy">'+badge+'</span>';
}
function renderCard(product){
 const prices=product.variants.map(variant=>variant[1]);
 const available=prices.length>0;
 const from=available && Math.min(...prices)!==Math.max(...prices);
 const price=available
  ? '<span class="price">'+(from?'<small>от</small> ':'')+money(Math.min(...prices))+'</span>'
  : '<span class="pending-price">Цена уточняется</span>';
 const controls=available?'<span class="card-controls" data-card="'+product.id+'"></span>':"";
 return '<article class="food-card"><button class="card-photo" data-product="'+product.id+'" aria-label="Открыть '+product.title+'">'+productVisual(product,"card-visual")+'</button>'+
 '<div class="card-inner"><h3><button class="show-product" data-product="'+product.id+'">'+product.title+'</button></h3>'+
 (available?'<p class="spec">'+spec(product)+'</p>':"")+'<div class="card-bottom">'+price+controls+'</div></div></article>';
}
$("#browse-links").innerHTML=categories.map(c=>'<a href="#'+c.id+'">'+icon(c.icon)+c.title+'</a>').join("");
$("#categories").innerHTML=categories.map((c,i)=>'<a href="#'+c.id+'" data-cat="'+c.id+'" class="'+(i===0?"active":"")+'">'+icon(c.icon)+c.title+'</a>').join("");
$("#sections").innerHTML=categories.map(c=>{
 const items=products.filter(p=>p.group===c.id);
 return '<section class="menu-section" id="'+c.id+'"><div class="section-head"><h2>'+c.title+'</h2><span class="number">'+items.length+'</span></div>'+(c.note?'<p class="section-note">'+c.note+'</p>':'')+'<div class="cards '+c.id+'">'+items.map(renderCard).join("")+'</div></section>';
}).join("");
function step(kind,n,key=""){
 const label={detail:"Количество блюда",cart:"Количество в корзине",quick:"Количество в меню"}[kind];
 return '<div class="step" role="group" aria-label="'+label+'"><button data-change="'+kind+'" data-delta="-1" data-row="'+key+'" aria-label="Уменьшить количество" '+(kind==="detail"&&n===1?"disabled":"")+'>−</button><output>'+n+'</output><button data-change="'+kind+'" data-delta="1" data-row="'+key+'" aria-label="Увеличить количество" '+(n>=99?"disabled":"")+'>+</button></div>';
}
function lineDetail(r){return byId.get(r.id).variants[r.v][0]+(r.removed.length?" · Исключено: "+r.removed.join(", "):"")}
function cartMarkup(isModal){
 const lines=cart.map((row,index)=>{
  const product=byId.get(row.id);
  const picture=isModal?productVisual(product,"cart-thumb"):"";
  return '<li><div class="'+(isModal?"cart-line":"")+'">'+picture+'<div><p class="line-name">'+product.title+'</p><p class="line-detail">'+lineDetail(row)+'</p><div class="line-actions">'+step("cart",row.qty,index)+'<strong>'+money(unitPrice(row)*row.qty)+'</strong></div></div></div></li>';
 }).join("");
 const comment=isModal&&cart.length?'<label class="cart-comment"><strong>Комментарий к заказу</strong><textarea id="order-comment" maxlength="240" placeholder="Например, положить салфетки"></textarea></label>':"";
 return (isModal?'<p class="flow-step">Шаг 1 из 2</p>':"")+'<div class="receipt-title"><h2 '+(isModal?'id="sheet-title"':'')+'>Корзина</h2><span class="number">'+count()+'</span></div>'+
 (cart.length?'<ul class="cart-lines">'+lines+'</ul>':'<div class="empty"><span class="empty-icon">'+icon("bag")+'</span><strong>Пока пусто</strong><p>Выберите блюдо в меню и добавьте его в корзину.</p></div>')+comment+
 '<div class="receipt-foot"><div class="sum"><span>Итого</span><span>'+money(sum())+'</span></div><button class="primary" data-action="'+(isModal?"checkout":"cart")+'" '+(cart.length?"":"disabled")+'>К оформлению</button><p class="demo-note">Демонстрация без отправки заказа</p></div>';
}
function restoreComment(){
 const field=body.querySelector("#order-comment");
 if(field)field.value=orderComment;
}
function cartUI(){
 $("#aside-content").innerHTML=cartMarkup(false);
 for(const control of document.querySelectorAll("[data-card]")){
  const product=byId.get(control.dataset.card);
  const quick=canAddDirectly(product);
  const rows=cart.filter(item=>item.id===product.id);
  const row=rows.length===1?rows[0]:null;
  const action=quick?"data-quick":"data-product";
  const markup=row?step("quick",row.qty,product.id):'<button class="add" '+action+'="'+product.id+'" aria-label="'+(quick?"Добавить ":"Выбрать ")+product.title+'">+</button>';
  if(control.dataset.markup!==markup){
   control.innerHTML=markup;
   control.dataset.markup=markup;
  }
 }
 document.querySelectorAll(".count").forEach(el=>el.textContent=count());
 $(".mobile-cart").hidden=!count();
 $("#bar-total").textContent=money(sum());
 if(sheet.open && view==="cart"){
  body.innerHTML='<div class="dialog-content sheet-cart">'+cartMarkup(true)+'</div>';
  restoreComment();
 }
}
function show(kind,html){
 if(!sheet.open)focusOrigin=document.activeElement;
 view=kind;sheet.dataset.view=kind;body.innerHTML=html;
 if(!sheet.open){sheet.showModal();document.body.classList.add("has-dialog")}
 sheet.scrollTop=0;
 const title=body.querySelector("h2");
 title.tabIndex=-1;
 title.focus({preventScroll:true});
}
function showCart(){
 show("cart",'<div class="dialog-content sheet-cart">'+cartMarkup(true)+'</div>');
 restoreComment();
}
function productModal(p){
 if(p.variants.length===0){
  current=null;
  show("product",productVisual(p,"detail-photo")+'<div class="dialog-content"><h2 id="sheet-title">'+p.title+'</h2><p>Цена уточняется</p><p class="detail-source">'+(details[p.id]?.note||'Позиция пока недоступна.')+'</p></div>');
  return;
 }
 current={id:p.id,v:0,qty:1,removed:[]};
 const d=details[p.id]||{};
 const opts=p.variants.map(([name,price],i)=>'<label class="choice"><input type="radio" name="portion" value="'+i+'" '+(!i?"checked":"")+'><span>'+name+' · '+money(price)+'</span></label>').join("");
 const extras=(d.extras||[]).map(name=>'<label class="choice"><input type="checkbox" name="removed" value="'+name+'"><span>Без '+({сыр:"сыра",бекон:"бекона"}[name]||name)+'</span></label>').join("");
 const info=d.note||categoryById.get(p.group).note;
 const comp=d.composition||"Полный состав пока уточняется.";
 show("product",productVisual(p,"detail-photo")+'<div class="dialog-content"><h2 id="sheet-title">'+p.title+'</h2><p>'+(d.description||spec(p))+'</p><p><strong>Состав.</strong> '+comp+'</p>'+(p.variants.length>1?'<fieldset><legend>'+(d.variantLabel||(p.variants[0][0].endsWith(" мл")?"Объём":"Порция"))+'</legend><div class="options">'+opts+'</div></fieldset>':'')+
 (extras?'<fieldset><legend>Изменить состав в демо</legend><div class="options">'+extras+'</div></fieldset>':'')+(info?'<p class="detail-source">'+info+'</p>':'')+'<div class="detail-actions" id="product-actions"></div></div>');
 updateActions();
}
function updateActions(){
 const p=byId.get(current.id);
 $("#product-actions").innerHTML=step("detail",current.qty)+'<button class="primary" data-action="add">В корзину · '+money(p.variants[current.v][1]*current.qty)+'</button>';
}
function addRow(row){
 const key=configKey(row.id,row.v,row.removed);
 const existing=cart.find(item=>configKey(item.id,item.v,item.removed)===key);
 if(existing)existing.qty=Math.min(99,existing.qty+row.qty);
 else cart.push({...row,removed:row.removed.slice()});
 save();
 $("#status").textContent=byId.get(row.id).title+" в корзине. Итого "+money(sum());
}
function changeCartRow(index,delta){
 const row=cart[index];
 row.qty=Math.min(99,row.qty+delta);
 if(row.qty<=0)cart.splice(index,1);
 save();
 $("#status").textContent="Итого "+money(sum());
}
function orderSummary(){
 const rows=cart.map(row=>'<li><div class="line-name">'+byId.get(row.id).title+'</div><div class="line-detail">'+lineDetail(row)+' × '+row.qty+' · '+money(unitPrice(row)*row.qty)+'</div></li>').join("");
 return '<div class="order-summary"><ul class="cart-lines">'+rows+'</ul><div class="sum"><span>Итого за блюда</span><span>'+money(sum())+'</span></div><p class="order-comment-preview" hidden></p></div>';
}
function displayComment(comment){
 const preview=body.querySelector(".order-comment-preview");
 if(comment.trim()){
  preview.textContent="Комментарий · "+comment.trim();
  preview.hidden=false;
 }
}
function choices(name,values,selected){
 return '<div class="options">'+values.map(value=>'<label class="choice"><input type="radio" name="'+name+'" value="'+value+'" '+(value===selected?"checked":"")+'><span>'+value+'</span></label>').join("")+'</div>';
}
function receivingText(){
 return receiving==="Доставка"?"Зоны, сроки и тарифы доставки уточняются.":"Самовывоз в демо · Стерлитамак, ул. Комсомольская, 9Е.";
}
function checkout(){
 if(!cart.length)return showCart();
 show("checkout",'<div class="dialog-content sheet-cart"><p class="flow-step">Шаг 2 из 2</p><h2 id="sheet-title">Демо-оформление</h2><p>Для демонстрации достаточно выбрать способ получения и оплаты.</p>'+orderSummary()+
 '<fieldset><legend>Как получить</legend>'+choices("receiving",["Доставка","Самовывоз"],receiving)+'<p id="receiving-note" class="receive-note">'+receivingText()+'</p></fieldset>'+
 '<fieldset><legend>Оплата при получении</legend>'+choices("payment",["Наличными при получении","Картой при получении"],payment)+'</fieldset>'+
 '<button class="primary" data-action="finish">Завершить демо-заказ</button><button class="back" data-action="cart">Вернуться в корзину</button></div>');
 displayComment(orderComment);
}
function finish(){
 if(!cart.length)return showCart();
 const summary=orderSummary();
 const comment=orderComment;
 const deliveryChoice=receiving+" · "+payment.toLowerCase();
 cart=[];
 orderComment="";
 payment="Наличными при получении";
 receiving="Доставка";
 save();
 show("done",'<div class="dialog-content sheet-cart"><div class="done-mark" aria-hidden="true">✓</div><h2 id="sheet-title">Демо-заказ собран</h2><p>'+deliveryChoice+'</p>'+summary+'<p>Заказ остался в браузере. Деньги не списаны.</p><button class="primary" data-action="close">Вернуться в меню</button></div>');
 displayComment(comment);
}
document.addEventListener("click",e=>{
 const quick=e.target.closest("[data-quick]");
 if(quick){
  addRow({id:quick.dataset.quick,v:0,qty:1,removed:[]});
  document.querySelector('[data-card="'+quick.dataset.quick+'"] [data-delta="1"]')?.focus({preventScroll:true});
  return;
 }
 const product=e.target.closest("[data-product]");
 if(product){productModal(byId.get(product.dataset.product));return}
 const adjust=e.target.closest("[data-change]");
 if(adjust){
  const delta=Number(adjust.dataset.delta);
  const {change,row}=adjust.dataset;
  const card=adjust.closest("[data-card]");
  const restore='[data-change="'+change+'"][data-row="'+row+'"][data-delta="'+delta+'"]:enabled';
  const withinSheet=sheet.contains(adjust);
  if(change==="detail"){
   current.qty=Math.max(1,Math.min(99,current.qty+delta));
   updateActions();
  }else{
   const index=change==="quick"?cart.findIndex(item=>item.id===row):Number(row);
   changeCartRow(index,delta);
  }
  const container=withinSheet?sheet:(change==="cart"?$("#aside-content"):card);
  (container?.querySelector(restore)||container?.querySelector('button:enabled'))?.focus({preventScroll:true});
  return;
 }
 const action=e.target.closest("[data-action]")?.dataset.action;
 if(action==="cart")showCart();
 if(action==="checkout")checkout();
 if(action==="finish")finish();
 if(action==="add"){addRow(current);sheet.close()}
 if(action==="close")sheet.close();
 if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()}
});
body.addEventListener("input",e=>{
 if(e.target.id==="order-comment")orderComment=e.target.value;
});
body.addEventListener("change",e=>{
 if(e.target.name==="portion"){current.v=Number(e.target.value);updateActions()}
 if(e.target.name==="removed")current.removed=Array.from(body.querySelectorAll('[name=removed]:checked'),el=>el.value);
 if(e.target.name==="payment")payment=e.target.value;
 if(e.target.name==="receiving"){
  receiving=e.target.value;
  $("#receiving-note").textContent=receivingText();
 }
});
sheet.addEventListener("close",()=>{document.body.classList.remove("has-dialog");view="";if(focusOrigin?.isConnected)focusOrigin.focus({preventScroll:true})});
const nav=$("#categories");
function markCategory(){
 const sections=[...document.querySelectorAll(".menu-section")];
 const visible=sections.filter(el=>el.getBoundingClientRect().top<=nav.offsetHeight+12);
 let chosen=visible.at(-1)||sections[0];
 if(window.scrollY>0 && Math.ceil(innerHeight+window.scrollY)>=document.documentElement.scrollHeight-2 && sections.at(-1).getBoundingClientRect().top<innerHeight/2)chosen=sections.at(-1);
 for(const a of nav.querySelectorAll("a")){
  const active=a.dataset.cat===chosen.id;
  a.classList.toggle("active",active);
  if(active){a.setAttribute("aria-current","location");if(a.offsetLeft<nav.scrollLeft || a.offsetLeft+a.offsetWidth>nav.scrollLeft+nav.clientWidth)nav.scrollLeft=a.offsetLeft-8}
  else a.removeAttribute("aria-current");
 }
}
let queued=false;
window.addEventListener("scroll",()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;markCategory()})}},{passive:true});
window.addEventListener("resize",markCategory);
cartUI();markCategory();
