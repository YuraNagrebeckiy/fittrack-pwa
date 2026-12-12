'use strict';
/* Свой вес: в объём идёт доля веса тела (bwf × вес из профиля) + добавленный вес. 0 кг = только свой вес.
   Формула уже есть в app.js (eff/vol). Здесь: 1) доля веса тела для упражнений со своим весом, у которых её не было; 2) подсказка в карточке упражнения. */
(function(){
if(typeof EXS==='undefined'||typeof EX==='undefined'||typeof itemV!=='function')return;
const BY_PATTERN={pushup:0.64,squat:0.6,lunge:0.6,bridge:0.4,crunch:0.2,hinge:0.1,plank:0.3,pullup:0.9};
const BY_ID={kneepushup:0.49,benchdip:0.6,bardips:0.95,halfpullup:0.9,declpushup:0.7};
EXS.forEach(e=>{
 if(e.k!=='s'||e.u!=='kg'||e.bwf)return;
 if(BY_ID[e.id]){e.bwf=BY_ID[e.id];return;}
 if(e.eq==='Свой вес')e.bwf=BY_PATTERN[e.p]||0.3;
});
const old=itemV;
itemV=function(it,i){
 let h=old.apply(this,arguments);
 try{
  const e=EX[it.id];
  if(e&&e.u==='kg'&&e.bwf&&typeof h==='string'){
   const w=Math.round(e.bwf*bw()*10)/10;
   const note=`<div class='hint'>Свой вес: оставь 0 кг, в объём пойдёт около ${w} кг (${Math.round(e.bwf*100)}% твоего веса). Если берёшь доп. вес, впиши его, он прибавится.</div>`;
   h=h.replace(`<div class='sets'>`,note+`<div class='sets'>`);
  }
 }catch(x){}
 return h;
};
try{if(S&&S.session)render();}catch(e){}
})();
