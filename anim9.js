'use strict';
/* Оставшиеся упражнения с приближёнными позами: свой вид для тренажёров, резинки, одной ноги и становых вариантов. */
(function(){
const T=window.FT_ANIM6;
if(!T||!T.pose||!window.FT_ANIM||typeof window.animSVG!=='function')return;
const PREV=window.animSVG,BASE=window.FT_ANIM.FN;
const pose=T.pose,ln=T.ln,pad=T.pad,ST=T.ST,FL=T.FL,D2R=Math.PI/180;
const lerp=(a,b,t)=>a+(b-a)*t;
const lp=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const EV={pec:[0, 1],bfly:[0,1],bpress:[0,1],decl:[1,.3],arn:[.3,1],hack:[0,1],calf1:[0,1],rl:[0,1],trap:[-.1,1],rackp:[-1, 0],lm:[0,1],br1:[0, 1]};
const SEAT=pad(26,30,6,52)+ln([26,84],[58,84],4);
const FN={
 pecdeck:t=>pose({P:[40,76],t:0,F:[62,98],kv:[0,-1],Dn:[lerp(10,26,t),lerp(-12,6,t)],ev:EV.pec}),
 bandfly:t=>pose({P:ST,t:6,F:FL,kv:[1,.2],Dn:[lerp(0,28,t),lerp(8,10,t)],ev:EV.bfly}),
 bandpress:t=>pose({P:ST,t:6,F:FL,kv:[1,.2],Dn:[lerp(8,36,t),lerp(6,4,t)],ev:EV.bpress}),
 declbench:t=>pose({P:[64,72],t:-100,hk:1,F:[84,92],kv:[0,-1],D:[36,lerp(69,41,t)],ev:EV.decl}),
 arnold:t=>pose({P:[40,76],t:0,F:[66,98],kv:[0,-1],D:[lerp(48,41,t),lerp(46,8,t)],ev:EV.arn}),
 legpresshor:t=>pose({P:[34,74],t:-4,F:[lerp(50,76,t),lerp(88,76,t)],kv:[0,-1],D:[40,64],ev:[.2,1]}),
 smithfeet:t=>pose({P:lp([46,56],[36,78],t),t:lerp(0,6,t),F:[62,98],kv:[1,0],Dn:[-3,3],ev:[-1,.4]}),
 hacksq:t=>pose({P:lp([38,56],[48,78],t),t:-25,F:[62,98],kv:[1,0],Dn:[8,12],ev:EV.hack}),
 slpress:t=>BASE.legpress(t),
 calf1:t=>pose({P:[50,lerp(54.4,46.4,t)],F:[50,lerp(98,90,t)],T:[56,98],D:[51,lerp(61,53,t)],R:[30,lerp(88,80,t)],rkv:EV.calf1,ev:[0,1]}),
 revlunge:t=>pose({P:lp(ST,[49,70],t),t:lerp(0,4,t),F:[54,98],kv:[1,.2],R:lp([48,98],[22,95],t),rkv:EV.rl,Dn:[2,34],ev:[0,1]}),
 glutemach:t=>pose({P:[50,57],t:lerp(30,34,t),kf:1,ka:-lerp(6,32,t),sa:-lerp(12,38,t),R:[50,98],Dn:[14,14],ev:[0,1]}),
 trapdl:t=>pose({P:lp([38,70],ST,t),t:lerp(38,0,t),F:[52,98],kv:[1,.2],D:[lerp(48,51,t),lerp(86,62,t)],ev:EV.trap}),
 rackpull:t=>pose({P:lp([40,64],ST,t),t:lerp(45,0,t),F:FL,kv:[1,.2],D:[lerp(52,51,t),lerp(76,62,t)],ev:EV.rackp}),
 bridge1:t=>{const tt=lerp(-90,-125,t),N=[30,91],P=[N[0]-30*Math.sin(tt*D2R),N[1]+30*Math.cos(tt*D2R)];return pose({P:P,t:tt,hk:-90/tt,F:[80,98],kv:[0,-1],Ra:[125,125],D:[66,95],ev:EV.br1})},
 landmine:t=>pose({P:ST,t:lerp(6,10,t),F:FL,kv:[1,.2],Dn:[lerp(8,26,t),lerp(4,-26,t)],ev:EV.lm}),
 hingeW:t=>BASE.rdl(t)
};
const M={
 pecdeck:{st:SEAT+ln([56,34],[56,62],5)},bandfly:{cab:[2,32]},bandpress:{cab:[2,30]},
 declbench:{at:'D',st:ln([26,82],[66,70],6)+ln([66,72],[66,98],3)+ln([84,86],[84,98],3)},
 arnold:{at:'D',st:SEAT},
 legpresshor:{st:pad(24,34,6,44)+ln([24,80],[46,80],4)+ln([82,54],[82,92],5)},
 smithfeet:{st:ln([30,8],[30,98],3)},
 hacksq:{st:ln([20,22],[36,92],6)+pad(56,96,22,3)},
 slpress:{nofar:1,st:ln([4,56],[28,81],5)+ln([28,84],[46,84],4)},
 calf1:{nofar:1,at:'D'},revlunge:{nofar:1,at:'D'},
 glutemach:{nofar:1,st:ln([66,38],[66,66],7)+ln([60,100],[80,100],3)},
 trapdl:{at:'D'},rackpull:{at:'D'},bridge1:{nofar:1},
 landmine:{cab:[8,98]},hingeW:{}
};
const IDS={pec:'pecdeck',bandfly:'bandfly',bandpress:'bandpress',declinebb:'declbench',arnold:'arnold',legpressh:'legpresshor',smithfeet:'smithfeet',hacksquat:'hacksq',slpress:'slpress',dbcalf1:'calf1',revlunge:'revlunge',glutemach:'glutemach',trapdl:'trapdl',rackpull:'rackpull',cablerow1:'cablerowst',glutebridge1:'bridge1',landmine:'landmine',warmhinge2:'hingeW'};
for(const k in FN)T.FN[k]=FN[k];
for(const k in M)T.META[k]=M[k];
for(const k in IDS)T.BY_ID[k]=IDS[k];
window.animSVG=function(p,e){
 try{
  if(e&&e.id==='landmine')return PREV.call(this,p,Object.assign({},e,{eq:'Блок'}));
  if(e&&e.id==='warmhinge')return PREV.call(this,p,Object.assign({},e,{k:'s',id:'warmhinge2'}));
 }catch(x){}
 return PREV.apply(this,arguments);
};
window.FT_ANIM9={EV:EV,FN:FN};
})();
