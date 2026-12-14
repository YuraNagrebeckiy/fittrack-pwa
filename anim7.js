'use strict';
/* Жимы, разведения, тяги и отжимания: отдельные позы для упражнений, которые раньше шли по общему шаблону. */
(function(){
const T=window.FT_ANIM6;
if(!T||!T.pose)return;
const pose=T.pose,ln=T.ln,pad=T.pad,ST=T.ST,FL=T.FL,D2R=Math.PI/180;
const lerp=(a,b,t)=>a+(b-a)*t;
const EV={rowst:[-1,.3],benchdip:[-1,0],bardips:[-1,0],kneepush:[1,-.2],fly:[1,0],xtop:[0.5, 1],xunder:[-0.5, 1],behind:[0, -1],rear:[0, 1],rowinc:[-1,-.5]};
const FN={
 cablerowst:t=>pose({P:[48,56],t:10,F:[50,98],kv:[1,.2],Dn:[lerp(36,4,t),lerp(8,14,t)],ev:EV.rowst}),
 benchdip:t=>{const ny=lerp(40,58,t);return pose({P:[27.3,ny+28.5],t:-18,hk:.5,F:[66,98],kv:[0,-1],D:[17,78],ev:EV.benchdip})},
 bardips:t=>{const ny=lerp(24,40,t);return pose({P:[44,ny+29.3],t:12,kf:1,ka:-4,sa:-66,D:[52,62],ev:EV.bardips})},
 kneepush:t=>{const th=lerp(47,13,t)*D2R,K=[66,96],c=Math.cos(th),s=Math.sin(th);const P=[K[0]-22*c,K[1]-22*s],N=[K[0]-52*c,K[1]-52*s];return pose({P:P,t:th/D2R-90,hk:1,kf:1,ka:90-th/D2R,sa:95,D:[N[0],96],ev:EV.kneepush})},
 dbflyinc:t=>pose({P:[60,72],t:-60,hk:1,kf:1,ka:80,sa:10,D:[36,57-lerp(36,8,t)],ev:EV.fly}),
 crosstop:t=>pose({P:ST,t:lerp(10,18,t),F:FL,kv:[1,.2],Dn:[26*Math.sin(lerp(-40,120,t)*D2R),-26*Math.cos(lerp(-40,120,t)*D2R)],ev:EV.xtop}),
 crossunder:t=>pose({P:ST,t:8,F:FL,kv:[1,.2],Dn:[lerp(-8,16,t),lerp(34,-2,t)],ev:EV.xunder}),
 pressbehind:t=>pose({P:[44,74],t:0,F:[62,98],kv:[1,0],D:[41,lerp(30,7,t)],ev:EV.behind}),
 reardelt:t=>pose({P:[40,56],t:72,hk:.9,F:[48,98],kv:[1,.2],Dn:[1,lerp(36,6,t)],ev:EV.rear}),
 dbrowinc:t=>pose({P:[46,66],t:45,hk:1,kf:1,ka:-72,sa:-80,Dn:[lerp(0,-14,t),lerp(36,14,t)],ev:EV.rowinc})
};
const M={
 cablerowst:{cab:[98,34]},
 benchdip:{st:pad(6,78,18,4)+ln([10,82],[10,98],3)+ln([20,82],[20,98],3)},
 bardips:{st:ln([40,62],[66,62],3)+ln([44,62],[44,98],3)+ln([62,62],[62,98],3)},
 kneepush:{nofar:1,st:pad(54,96,24,3)},
 dbflyinc:{at:'D',st:ln([56.5,78],[30.5,63],6)+ln([52,82],[68,82],4)+ln([60,82],[60,98],3)},
 crosstop:{cab:[40,-12]},crossunder:{cab:[40,100]},
 pressbehind:{at:'D',st:ln([36,78],[36,28],5)+ln([34,80],[56,80],4)},
 reardelt:{at:'D'},
 dbrowinc:{at:'D',st:ln([50.9,70.9],[72.1,49.7],6)+ln([56,72],[56,98],3)+ln([76,52],[76,98],3)}
};
const IDS={cablechestrow:'cablerowst',standrow:'cablerowst',benchdip:'benchdip',bardips:'bardips',kneepushup:'kneepush',dbflyinc:'dbflyinc',crosstop:'crosstop',crossunder:'crossunder',pressbehind:'pressbehind',reardelt:'reardelt',dbrowinc:'dbrowinc'};
for(const k in FN)T.FN[k]=FN[k];
for(const k in M)T.META[k]=M[k];
for(const k in IDS)T.BY_ID[k]=IDS[k];
window.FT_ANIM7={EV:EV,FN:FN};
})();
