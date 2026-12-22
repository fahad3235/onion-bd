"use strict";
const M=window.ONION;
const STR={en:{sub:"Peyaj in Bangladesh — BARI varieties, the onion belt, storage loss, honest numbers. Offline, no tracking.",tabs:{guide:"Guide",types:"Varieties & forms",planner:"Planner",quality:"Quality",log:"Pantry log",quiz:"Quiz"},foot:"Estimates are labelled. No live prices, no medical claims. Data stays in your browser.",search:"Search varieties/forms…",all:"All",variety:"Varieties",form:"Forms",empty:"Nothing matches.",fav:"Favourite",kitchen:"Kitchen",dish:"Dish",servings:"Servings (1–200)",calc:"Calculate",loss:"Storage-loss scenarios",storedKg:"Onions stored (kg)",scenario:"Scenario",airflow:"Air-flow storage (10–12% loss)",traditional:"Traditional storage (20–30% loss)",severe:"Severe rotting (50%+ loss)",field:"Field planner",decimal:"Land (decimal)",priceKg:"Your onion price (Tk/kg, optional)",varietyL:"Variety",nutrition:"Nutrition scaler (raw onion)",grams:"Grams",invalid:"Please check the values — out of range.",est:"Estimate only — actual results vary.",logEmpty:"No entries yet. Add your first buy, harvest, store or sale.",kind:"Kind",formL:"Form",amount:"Amount (grams)",tk:"Tk (0 if none)",date:"Date",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all data",eraseHint:"Type DELETE to erase",best:"Best score",check:"Check answers",score:"Score",buy:"Buy",harvest:"Harvest",sell:"Sell",store:"Store",bulb:"Bulb",seed:"Seed",set:"Sets (murikata)",totals:"Totals",entries:"entries",spent:"spent Tk",earned:"earned Tk",imported:"Imported.",importErr:"Import rejected: ",erased:"All local data erased.",deleteErr:"Type DELETE exactly to erase."},
bn:{sub:"বাংলাদেশে পেঁয়াজ — বারি জাত, পেঁয়াজ বলয়, সংরক্ষণ-ক্ষতি, সৎ সংখ্যা। অফলাইন, ট্র্যাকিং নেই।",tabs:{guide:"নির্দেশিকা",types:"জাত ও রূপ",planner:"পরিকল্পনাকারী",quality:"মান",log:"ভাঁড়ার লগ",quiz:"কুইজ"},foot:"অনুমান চিহ্নিত। লাইভ দাম নয়, চিকিৎসা দাবি নয়। তথ্য আপনার ব্রাউজারেই থাকে।",search:"জাত/রূপ খুঁজুন…",all:"সব",variety:"জাত",form:"রূপ",empty:"কিছু মিলল না।",fav:"প্রিয়",kitchen:"রান্নাঘর",dish:"খাবার",servings:"পরিবেশন (১–২০০)",calc:"হিসাব করুন",loss:"সংরক্ষণ-ক্ষতির দৃশ্য",storedKg:"সংরক্ষিত পেঁয়াজ (কেজি)",scenario:"দৃশ্য",airflow:"বায়ু-প্রবাহ সংরক্ষণ (১০–১২% ক্ষতি)",traditional:"ঐতিহ্যগত সংরক্ষণ (২০–৩০% ক্ষতি)",severe:"মারাত্মক পচন (৫০%+ ক্ষতি)",field:"মাঠ পরিকল্পনা",decimal:"জমি (শতাংশ)",priceKg:"আপনার পেঁয়াজের দাম (টাকা/কেজি, ঐচ্ছিক)",varietyL:"জাত",nutrition:"পুষ্টি স্কেলার (কাঁচা পেঁয়াজ)",grams:"গ্রাম",invalid:"মানগুলো দেখুন — সীমার বাইরে।",est:"শুধু অনুমান — আসল ফল ভিন্ন হতে পারে।",logEmpty:"এখনো কোনো এন্ট্রি নেই। প্রথম কেনা, ফসল, সংরক্ষণ বা বিক্রি যোগ করুন।",kind:"ধরন",formL:"রূপ",amount:"পরিমাণ (গ্রাম)",tk:"টাকা (না থাকলে ০)",date:"তারিখ",add:"এন্ট্রি যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব তথ্য মুছুন",eraseHint:"মুছতে DELETE লিখুন",best:"সেরা স্কোর",check:"উত্তর দেখুন",score:"স্কোর",buy:"কেনা",harvest:"ফসল",sell:"বিক্রি",store:"সংরক্ষণ",bulb:"কন্দ",seed:"বীজ",set:"সেট (মুড়িকাটা)",totals:"মোট",entries:"এন্ট্রি",spent:"খরচ টাকা",earned:"আয় টাকা",imported:"আমদানি হয়েছে।",importErr:"আমদানি বাতিল: ",erased:"সব স্থানীয় তথ্য মোছা হয়েছে।",deleteErr:"মুছতে ঠিক DELETE লিখুন।"}};
let lang=localStorage.getItem("onion-lang")==="bn"?"bn":"en";
let tab="guide";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>lang==="bn"?M.bnNum(v):String(v);
function favs(){try{return JSON.parse(localStorage.getItem("onion-favs")||"[]")}catch{return[]}}
function log(){try{return JSON.parse(localStorage.getItem("onion-log")||"[]")}catch{return[]}}
function today(){return new Date().toISOString().slice(0,10)}
function render(){
 const s=STR[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("subtitle").textContent=s.sub;$("foot").textContent=s.foot;$("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("tabs").innerHTML=Object.keys(s.tabs).map(k=>`<button type="button" data-tab="${k}" class="${k===tab?"active":""}">${esc(s.tabs[k])}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
 ({guide:renderGuide,types:renderTypes,planner:renderPlanner,quality:renderQuality,log:renderLog,quiz:renderQuiz})[tab]();
}
function cards(items){return `<div class="grid">${items.map(f=>`<article class="card"><h3>${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f[lang].s)}</p></article>`).join("")}</div>`}
function renderGuide(){$("app").innerHTML=cards(M.FACTS);}
function renderQuality(){$("app").innerHTML=cards(M.QUALITY);}
function renderTypes(){
 const s=STR[lang];
 $("app").innerHTML=`<div class="row"><input id="q" type="search" placeholder="${esc(s.search)}" aria-label="${esc(s.search)}">
 <select id="grp"><option value="">${esc(s.all)}</option><option value="variety">${esc(s.variety)}</option><option value="form">${esc(s.form)}</option></select></div><div id="list" style="margin-top:1rem"></div>`;
 const draw=()=>{const q=$("q").value.trim().toLowerCase(),g=$("grp").value,f=favs();
  const items=M.TYPES.filter(t=>(!g||t.group===g)&&(!q||(t.en.n+t.bn.n+t.en.d+t.bn.d).toLowerCase().includes(q)));
  $("list").innerHTML=items.length?`<div class="grid">${items.map(t=>`<article class="card"><button type="button" class="fav" data-fav="${t.id}" aria-label="${esc(s.fav)}">${f.includes(t.id)?"★":"☆"}</button><h3>${esc(t[lang].n)}</h3><p>${esc(t[lang].d)}</p></article>`).join("")}</div>`:`<p class="empty">${esc(s.empty)}</p>`;
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{let f2=favs();f2=f2.includes(b.dataset.fav)?f2.filter(x=>x!==b.dataset.fav):[...f2,b.dataset.fav];localStorage.setItem("onion-favs",JSON.stringify(f2));draw();});};
 $("q").oninput=draw;$("grp").onchange=draw;draw();
}
function renderPlanner(){
 const s=STR[lang];
 const dishOpts=Object.entries(M.DISHES).map(([k,v])=>`<option value="${k}">${esc(v[lang])}</option>`).join("");
 const varOpts=M.TYPES.filter(t=>t.group==="variety").map(t=>`<option value="${t.id}">${esc(t[lang].n)}</option>`).join("");
 $("app").innerHTML=`<div class="grid">
 <section class="card"><h3>${esc(s.kitchen)}</h3><label>${esc(s.dish)}</label><select id="dish">${dishOpts}</select>
 <label>${esc(s.servings)}</label><input id="serv" type="number" value="4" min="1" max="200">
 <p><button type="button" id="kcalc" class="primary">${esc(s.calc)}</button></p><div id="kout"></div></section>
 <section class="card"><h3>${esc(s.loss)}</h3><label>${esc(s.storedKg)}</label><input id="skg" type="number" value="1000">
 <label>${esc(s.scenario)}</label><select id="scen"><option value="airflow">${esc(s.airflow)}</option><option value="traditional" selected>${esc(s.traditional)}</option><option value="severe">${esc(s.severe)}</option></select>
 <p><button type="button" id="ocalc" class="primary">${esc(s.calc)}</button></p><div id="oout"></div></section>
 <section class="card"><h3>${esc(s.field)}</h3><label>${esc(s.decimal)}</label><input id="dec" type="number" value="100">
 <label>${esc(s.varietyL)}</label><select id="var">${varOpts}</select>
 <label>${esc(s.priceKg)}</label><input id="priceKg" type="number" value="60">
 <p><button type="button" id="fcalc" class="primary">${esc(s.calc)}</button></p><div id="fout"></div></section>
 <section class="card"><h3>${esc(s.nutrition)}</h3><label>${esc(s.grams)}</label><input id="ng" type="number" value="100">
 <p><button type="button" id="ncalc" class="primary">${esc(s.calc)}</button></p><div id="nout"></div></section></div>`;
 const err=el=>{el.innerHTML=`<div class="out"><span class="err">${esc(s.invalid)}</span></div>`;};
 $("kcalc").onclick=()=>{const r=M.kitchenCalc($("dish").value,$("serv").value);if(r.error)return err($("kout"));
  $("kout").innerHTML=`<div class="out">${num(r.grams)} g ≈ ${num(r.bulbsLow)}–${num(r.bulbsHigh)} bulbs<br><small>${esc(s.est)}</small></div>`;};
 $("ocalc").onclick=()=>{const r=M.lossCalc($("skg").value,$("scen").value);if(r.error)return err($("oout"));
  $("oout").innerHTML=`<div class="out">loss ${num(r.lostLow)}–${num(r.lostHigh)} kg · remains ${num(r.remainLow)}–${num(r.remainHigh)} kg<br><small>${esc(s.est)}</small></div>`;};
 $("fcalc").onclick=()=>{const r=M.fieldCalc($("dec").value,$("priceKg").value||0,$("var").value);if(r.error)return err($("fout"));
  $("fout").innerHTML=`<div class="out">${num(r.ha)} ha · yield ${num(r.yieldLow)}–${num(r.yieldHigh)} kg · Tk ${num(r.valueLow)}–${num(r.valueHigh)}<br><small>${esc(s.est)}</small></div>`;};
 $("ncalc").onclick=()=>{const r=M.nutritionCalc($("ng").value);if(r.error)return err($("nout"));
  $("nout").innerHTML=`<div class="out">${num(r.kcal)} kcal · protein ${num(r.protein)} g · carbs ${num(r.carbs)} g · fibre ${num(r.fibre)} g · vit C ${num(r.vitC)} mg · K ${num(r.potassium)} mg</div>`;};
}
function renderLog(){
 const s=STR[lang],entries=log(),t=M.totals(entries);
 $("app").innerHTML=`<section class="card"><div class="row">
 <div><label>${esc(s.kind)}</label><select id="kind"><option value="buy">${esc(s.buy)}</option><option value="harvest">${esc(s.harvest)}</option><option value="store">${esc(s.store)}</option><option value="sell">${esc(s.sell)}</option></select></div>
 <div><label>${esc(s.formL)}</label><select id="form"><option value="bulb">${esc(s.bulb)}</option><option value="seed">${esc(s.seed)}</option><option value="set">${esc(s.set)}</option></select></div></div>
 <div class="row"><div><label>${esc(s.amount)}</label><input id="grams" type="number" value="1000"></div>
 <div><label>${esc(s.tk)}</label><input id="tk" type="number" value="0"></div>
 <div><label>${esc(s.date)}</label><input id="date" type="date" value="${today()}"></div></div>
 <p><button type="button" id="add" class="primary">${esc(s.add)}</button></p><div id="lmsg"></div></section>
 <section class="card" style="margin-top:1rem"><h3>${esc(s.totals)}</h3>
 ${entries.length?`<p>${num(t.count)} ${esc(s.entries)} · ${esc(s.buy)} ${num(t.buy)} g · ${esc(s.harvest)} ${num(t.harvest)} g · ${esc(s.store)} ${num(t.store)} g · ${esc(s.sell)} ${num(t.sell)} g · ${esc(s.spent)} ${num(t.spent)} · ${esc(s.earned)} ${num(t.earned)}</p>
 <ul>${entries.map((e,i)=>`<li>${esc(e.date)} — ${esc(s[e.kind])} ${esc(s[e.form])} ${num(e.grams)} g · Tk ${num(e.tk)} <button type="button" data-del="${i}">✕</button></li>`).join("")}</ul>`
 :`<p class="empty">${esc(s.logEmpty)}</p>`}
 <div class="row"><button type="button" id="exp">${esc(s.export)}</button><button type="button" id="imp">${esc(s.import)}</button></div>
 <label>JSON</label><textarea id="json" rows="4"></textarea>
 <label>${esc(s.eraseHint)}</label><input id="delword" type="text"><p><button type="button" id="erase">${esc(s.erase)}</button></p><div id="dmsg"></div></section>`;
 $("add").onclick=()=>{const e={kind:$("kind").value,form:$("form").value,grams:Number($("grams").value),tk:Number($("tk").value),date:$("date").value};
  const v=M.validateLog(e,today());if(v){$("lmsg").innerHTML=`<span class="err">${esc(s.invalid)} (${esc(v)})</span>`;return;}
  const l=log();l.push(e);localStorage.setItem("onion-log",JSON.stringify(l));renderLog();};
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const l=log();l.splice(+b.dataset.del,1);localStorage.setItem("onion-log",JSON.stringify(l));renderLog();});
 $("exp").onclick=()=>{$("json").value=JSON.stringify({app:"onion-bd",version:1,log:log(),favs:favs(),best:Number(localStorage.getItem("onion-best")||0)},null,2);};
 $("imp").onclick=()=>{let o;try{o=JSON.parse($("json").value)}catch{$("dmsg").innerHTML=`<span class="err">${esc(s.importErr)}json</span>`;return;}
  const v=M.validateImport(o,today());if(v){$("dmsg").innerHTML=`<span class="err">${esc(s.importErr)}${esc(v)}</span>`;return;}
  localStorage.setItem("onion-log",JSON.stringify(o.log));if(o.favs)localStorage.setItem("onion-favs",JSON.stringify(o.favs));
  if(o.best!==undefined)localStorage.setItem("onion-best",String(o.best));renderLog();$("dmsg").textContent=s.imported;};
 $("erase").onclick=()=>{if($("delword").value!=="DELETE"){$("dmsg").innerHTML=`<span class="err">${esc(s.deleteErr)}</span>`;return;}
  ["onion-log","onion-favs","onion-best"].forEach(k=>localStorage.removeItem(k));renderLog();$("dmsg").textContent=s.erased;};
}
function renderQuiz(){
 const s=STR[lang],best=Number(localStorage.getItem("onion-best")||0);
 $("app").innerHTML=`<p>${esc(s.best)}: ${num(best)}/${num(M.QUIZ.length)}</p>`+M.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q[lang].q)}</legend>
 ${q[lang].o.map((o,j)=>`<label style="font-weight:400"><input type="radio" name="q${i}" value="${j}" style="width:auto"> ${esc(o)}</label>`).join("")}
 <p class="src" id="why${i}"></p></fieldset>`).join("")+
 `<p><button type="button" id="check" class="primary">${esc(s.check)}</button></p><div id="score" class="out" hidden></div>`;
 $("check").onclick=()=>{let sc=0;M.QUIZ.forEach((q,i)=>{const sel=document.querySelector(`input[name=q${i}]:checked`);
  if(sel&&+sel.value===q.answer)sc++;$("why"+i).textContent=q[lang].why;});
  if(sc>best)localStorage.setItem("onion-best",String(sc));
  const el=$("score");el.hidden=false;el.textContent=`${s.score}: ${num(sc)}/${num(M.QUIZ.length)}`;};
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("onion-lang",lang);render();};
render();
