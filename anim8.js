'use strict';
/* Разминка, кардио-степпер и остальные упражнения: свои позы вместо общих шаблонов. */
(function(){
const T=window.FT_ANIM6;
if(!T||!T.pose||typeof window.animSVG!=='function')return;
const PREV=window.animSVG;
const pose=T.pose,ln=T.ln,pad=T.pad,ST=T.ST,FL=T.FL,D2R=Math.PI/180;
const lerp=(a,b,t)=>a+(b-a)*t;
const f1=n=>Math.round(n*10)/10;
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const EV={stairs:[0,1],preacher:[0,1],dbrow1:[-1,0],dbflyflat:[1,0],revfly:[0,1],bicycle:[0, -1],declpush:[.9,-.2],legcurlprone:[0,1],inclinecurl:[0,1],catcow:[.9,-.2],sideplank:[1,0]};
const FN={
 stairs:t=>pose({P:[50,56],t:4,F:[46,lerp(96,84,t)],kv:[1,.2],R:[54,lerp(84,96,t)],rkv:[1,.2],D:[64,48],ev:EV.stairs}),
 armcircle:t=>pose({P:ST,F:FL,ua:lerp(0,360,t),ea:lerp(0,360,t)}),
 bandcircle:t=>pose({P:ST,F:FL,ua:lerp(0,230,t),ea:lerp(0,230,t)}),
 catcow:t=>{const py=lerp(68,74,t),tt=lerp(-66,-58,t),ny=py-30*Math.cos(tt*D2R);return pose({P:[64,py],t:tt,hk:lerp(0.4,2.0,t),kf:1,ka:0,sa:80,Dn:[0,96-ny],ev:EV.catcow})},
 sideplank:t=>pose({P:[52,lerp(86,81,t)],t:-68,hk:1,F:[92,97],kv:[0,-1],Dn:[3,25],ev:EV.sideplank,D2:[30,34],ev2:[0,1]}),
 preacher:t=>pose({P:[38,72],t:10,F:[56,98],kv:[0,-1],ua:38,ea:lerp(40,165,t)}),
 inclinecurl:t=>pose({P:[58,78],t:-40,F:[74,98],kv:[0,-1],ua:-6,ea:lerp(-6,140,t)}),
 dbrow1:t=>pose({P:[34,58],t:70,hk:.8,F:[44,98],kv:[1,.2],Ra:[50,-85],D2:[62,76],ev2:[0,1],Dn:[lerp(0,-8,t),lerp(26,14,t)],ev:EV.dbrow1}),
 dbflyflat:t=>pose({P:[64,65],t:-90,hk:1,F:[82,98],kv:[0,-1],D:[36,65-lerp(36,8,t)],ev:EV.dbflyflat}),
 revfly:t=>pose({P:[40,76],t:-4,F:[62,98],kv:[0,-1],Dn:[lerp(34,8,t),4],ev:EV.revfly}),
 bicycle:t=>pose({P:[50,91],t:-64,hk:1,kf:1,ka:lerp(100,145,t),sa:lerp(100,55,t),Ra:[lerp(145,100,t),lerp(55,100,t)],Dn:[-6,-8],ev:EV.bicycle}),
 declpush:t=>{const F=[92,78],ny=lerp(62,82,t),nx=F[0]-Math.sqrt(74*74-(F[1]-ny)*(F[1]-ny));const dx=(F[0]-nx)/74,dy=(F[1]-ny)/74;const P=[nx+30*dx,ny+30*dy];const tt=Math.atan2(-dx,dy)/D2R;return pose({P:P,t:tt,hk:1,F:F,kv:[0,-1],D:[nx,96],ev:EV.declpush})},
 legcurlprone:t=>pose({P:[48,92],t:-90,hk:1,kf:1,ka:90,sa:lerp(88,150,t),Dn:[-3,6],ev:EV.legcurlprone}),
 dbfly:t=>FN.dbflyflat(t)
};
const M={
 stairs:{nofar:1,st:ln([66,30],[66,100],3)+ln([60,48],[72,48],3)+pad(34,98,24,3)},
 armcircle:{},bandcircle:{},catcow:{nofar:1,st:pad(10,97,80,3)},
 sideplank:{nofar:0,st:pad(10,97,86,3)},
 preacher:{at:'D',st:ln([47,50],[60,66],6)+ln([54,68],[54,98],3)+ln([32,84],[48,84],4)},
 inclinecurl:{at:'D',st:ln([60,82],[32,58],6)+ln([60,84],[60,98],3)},
 dbrow1:{nofar:1,at:'D',st:pad(44,76,42,4)+ln([50,80],[50,98],3)+ln([80,80],[80,98],3)},
 dbflyflat:{at:'D',st:pad(4,72,64,6)+ln([12,78],[12,100],3)+ln([60,78],[60,100],3)},
 revfly:{st:ln([52,40],[52,68],6)+ln([34,82],[50,82],4)},
 bicycle:{nofar:1},declpush:{nofar:1,st:pad(80,78,18,4)+ln([88,82],[88,98],3)},legcurlprone:{st:pad(4,94,70,5)}
};
const IDS={stairs:'stairs',warmarms:'armcircle',warmband:'bandcircle',warmcat:'catcow',sideplank:'sideplank',preacher:'preacher',inclinecurl:'inclinecurl',dbrow:'dbrow1',dbfly:'dbflyflat',reversefly:'revfly',bicycle:'bicycle',declpushup:'declpush',bandlegcurl:'legcurlprone',bandrow:'cablerowst'};
for(const k in FN)T.FN[k]=FN[k];
for(const k in M)T.META[k]=M[k];
for(const k in IDS)T.BY_ID[k]=IDS[k];
const WARM={warmsquat:'bwsquat',warmhinge:'rackpull',warmset:'barcurl',warmhip:'bwlunge',warmarms:1,warmband:1,warmcat:1,stairs:1};
/* Приводящие и отводящие мышцы: вид спереди, колени сводятся и разводятся */
const cap=(a,b,r1,r2)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;return 'M'+f1(a[0]+nx*r1)+' '+f1(a[1]+ny*r1)+'L'+f1(b[0]+nx*r2)+' '+f1(b[1]+ny*r2)+'L'+f1(b[0]-nx*r2)+' '+f1(b[1]-ny*r2)+'L'+f1(a[0]-nx*r1)+' '+f1(a[1]-ny*r1)+'Z'};
const TS=[0,0.25,0.5,0.75,1,1,0.75,0.5,0.25,0];
const KT='0;0.11;0.22;0.33;0.45;0.55;0.66;0.77;0.88;1';
const anL=(at,vals)=>`<animate attributeName='${at}' values='${vals.join(';')}' keyTimes='${KT}' dur='3.2s' repeatCount='indefinite'/>`;
function legsFront(e,apartAtEnd){
 const GOLD='#d4af6a',PAD='#3a4256';
 const fr=TS.map(u=>{const t=ease(u),k=apartAtEnd?t:1-t,kx=lerp(8,22,k);return {kl:[50-kx-4,78],kr:[50+kx+4,78],fl:[50-kx-5,98],fr:[50+kx+5,98],hl:[45,68],hr:[55,68]}});
 const path=(a,b,r1,r2,fill)=>{const ds=fr.map(f=>cap(f[a],f[b],r1,r2));return `<path fill='${fill}' d='${ds[0]}'>${anL('d',ds)}</path>`};
 const dot=(p,r,fill)=>`<circle r='${r}' fill='${fill}' cx='${fr[0][p][0]}' cy='${fr[0][p][1]}'>${anL('cx',fr.map(f=>f1(f[p][0])))}${anL('cy',fr.map(f=>f1(f[p][1])))}</circle>`;
 const L=e&&e.m&&e.m.length&&(e.m[0]==='glutes'||e.m[0]==='adduct');
 const leg='url(#gm)';
 const body=`<path d='M38 26L62 26L58 66L42 66Z' fill='url(#gb)'/><ellipse cx='50' cy='14' rx='6.2' ry='7.4' fill='url(#gb)'/>`
  +path('hl','kl',6.6,5,leg)+path('hr','kr',6.6,5,leg)+path('kl','fl',5,3.4,'url(#gb)')+path('kr','fr',5,3.4,'url(#gb)')
  +dot('hl',6.6,leg)+dot('hr',6.6,leg)+dot('kl',5,leg)+dot('kr',5,leg)
  +`<path fill='url(#gb)' d='${cap([38,28],[34,52],4.2,3.4)}'/><path fill='url(#gb)' d='${cap([62,28],[66,52],4.2,3.4)}'/>`;
 const pads=dot('kl',3,GOLD)+dot('kr',3,GOLD);
 const defs=`<defs><linearGradient id='gb' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#5b6479'/><stop offset='1' stop-color='#262b38'/></linearGradient><linearGradient id='gm' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f8e6ae'/><stop offset='1' stop-color='#c58a2a'/></linearGradient><radialGradient id='bgs' cx='.5' cy='.35' r='.85'><stop offset='0' stop-color='#232018'/><stop offset='1' stop-color='#0b0d12'/></radialGradient></defs>`;
 const seat=`<rect x='30' y='66' width='40' height='6' rx='2' fill='${PAD}'/><rect x='36' y='24' width='28' height='42' rx='3' fill='${PAD}' fill-opacity='.45'/>`;
 return `<svg viewBox='0 -14 100 118' class='anim'>${defs}<rect x='0' y='-14' width='100' height='118' fill='url(#bgs)'/><ellipse cx='50' cy='101' rx='36' ry='2.6' fill='rgba(0,0,0,.5)'/><line x1='6' y1='100' x2='94' y2='100' stroke='#6b5428' stroke-width='.8'/>${seat}${body}${pads}</svg>`;
}
window.animSVG=function(p,e){
 try{
  if(e&&e.k==='s'&&(e.id==='abduct'||e.id==='adductor'))return legsFront(e,e.id==='abduct');
  if(e&&WARM[e.id]){
   const r=WARM[e.id];
   const e2=Object.assign({},e,{k:'s'});
   if(typeof r==='string')e2.id=r;
   return PREV.call(this,p,e2);
  }
 }catch(x){}
 return PREV.apply(this,arguments);
};
window.FT_ANIM8={EV:EV,FN:FN};
})();
