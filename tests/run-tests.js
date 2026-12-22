"use strict";
const O=require("../js/core.js");
let pass=0,fail=0;
const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);ok?pass++:fail++;console.log(ok?"ok":"FAIL",n,ok?"":JSON.stringify(a)+" != "+JSON.stringify(b));};
const ok=(n,c)=>eq(n,!!c,true);
eq("8 facts",O.FACTS.length,8);eq("8 types",O.TYPES.length,8);eq("6 quality",O.QUALITY.length,6);eq("8 quiz",O.QUIZ.length,8);
for(const f of [...O.FACTS,...O.QUALITY]){ok(f.id+" en",f.en.t&&f.en.b&&f.en.s);ok(f.id+" bn",f.bn.t&&f.bn.b&&f.bn.s);}
for(const t of O.TYPES){ok(t.id+" names",t.en.n&&t.bn.n&&t.en.d&&t.bn.d);}
for(const q of O.QUIZ){eq("quiz opts",q.en.o.length,4);eq("quiz bn opts",q.bn.o.length,4);ok("quiz answer range",q.answer>=0&&q.answer<4);ok("quiz why",q.en.why&&q.bn.why);}
eq("bnNum",O.bnNum("2026"),"২০২৬");
eq("kitchen curry 4",O.kitchenCalc("curry",4),{grams:160,bulbsLow:3,bulbsHigh:4});
eq("kitchen dal 4",O.kitchenCalc("dal",4),{grams:60,bulbsLow:1,bulbsHigh:2});
ok("kitchen bad dish",O.kitchenCalc("x",4).error);ok("kitchen 0 servings",O.kitchenCalc("dal",0).error);ok("kitchen 201",O.kitchenCalc("dal",201).error);ok("kitchen fractional",O.kitchenCalc("dal",2.5).error);
const f=O.fieldCalc(100,60,"p1");eq("field ha",f.ha,0.4047);
eq("field yield p1",[f.yieldLow,f.yieldHigh],[4856,6475]);eq("field value",[f.valueLow,f.valueHigh],[291360,388500]);
ok("field bad dec",O.fieldCalc(0,60,"p1").error);ok("field bad var",O.fieldCalc(10,60,"x").error);
ok("field form not variety",O.fieldCalc(10,60,"local").error);ok("field bad price",O.fieldCalc(10,-1,"p1").error);
eq("loss traditional",O.lossCalc(1000,"traditional"),{lostLow:200,lostHigh:300,remainLow:700,remainHigh:800});
eq("loss airflow",O.lossCalc(1000,"airflow"),{lostLow:100,lostHigh:120,remainLow:880,remainHigh:900});
eq("loss severe",O.lossCalc(1000,"severe"),{lostLow:500,lostHigh:500,remainLow:500,remainHigh:500});
ok("loss bad kg",O.lossCalc(0,"airflow").error);ok("loss bad scenario",O.lossCalc(10,"x").error);
eq("nutrition 100g",O.nutritionCalc(100),{kcal:40,protein:1.1,carbs:9.34,fibre:1.7,vitC:7.4,potassium:146});
eq("nutrition 50g kcal",O.nutritionCalc(50).kcal,20);ok("nutrition bad",O.nutritionCalc(0).error);
const today="2026-12-22";
eq("log valid",O.validateLog({kind:"buy",form:"bulb",grams:1000,tk:60,date:today},today),null);
ok("log future",O.validateLog({kind:"buy",form:"bulb",grams:1,tk:0,date:"2027-01-01"},today));
ok("log bad kind",O.validateLog({kind:"press",form:"bulb",grams:1,tk:0,date:today},today));
ok("log bad form",O.validateLog({kind:"buy",form:"paste",grams:1,tk:0,date:today},today));
ok("log bad grams",O.validateLog({kind:"buy",form:"bulb",grams:0,tk:0,date:today},today));
eq("totals",O.totals([{kind:"buy",grams:1000,tk:60},{kind:"sell",grams:500,tk:80},{kind:"store",grams:300,tk:0}]),
 {count:3,buy:1000,harvest:0,store:300,sell:500,spent:60,earned:80});
eq("import valid",O.validateImport({app:"onion-bd",version:1,log:[],favs:["p1"],best:3},today),null);
ok("import wrong app",O.validateImport({app:"garlic-bd",version:1,log:[]},today));
ok("import bad fav",O.validateImport({app:"onion-bd",version:1,log:[],favs:["zzz"]},today));
ok("import bad best",O.validateImport({app:"onion-bd",version:1,log:[],best:99},today));
console.log(`${pass}/${pass+fail} unit tests passed`);
process.exit(fail?1:0);
