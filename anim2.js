'use strict';
/* Чёткие анимации техники: многокадровая кинематика (жёсткие кости без растяжения),
   реальные траектории (вертикальный путь грифа, дуга в сгибаниях, J-траектория в жиме лёжа),
   фронтальный вид для разведений/протяжки/шрагов и темп с паузой в пиковой точке. */
(function(){
if(typeof PAT==='undefined'||typeof EX==='undefined'||typeof window.animSVG!=='function')return;
const OLD=window.animSVG;
const D2R=Math.PI/180,LT=30,LH=12,LF=22,LS=22,LU=18,LA=20;
const f1=n=>Math.round(n*10)/10;
const lerp=(a,b,t)=>a+(b-a)*t;
const lp=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

function ik(a,b,l1,l2,pv){
 let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.001;const mx=l1+l2-.05,mn=Math.abs(l1-l2)+.05;
 if(d>mx){dx*=mx/d;dy*=mx/d;d=mx;}else if(d<mn){dx*=mn/d;dy*=mn/d;d=mn;}
 const x=(d*d+l1*l1-l2*l2)/(2*d),h=Math.sqrt(Math.max(l1*l1-x*x,0)),ux=dx/d,uy=dy/d;
 const c1=[a[0]+ux*x-uy*h,a[1]+uy*x+ux*h],c2=[a[0]+ux*x+uy*h,a[1]+uy*x-ux*h];
 const s=v=>(v[0]-a[0])*pv[0]+(v[1]-a[1])*pv[1];
 return [s(c1)>=s(c2)?c1:c2,[a[0]+dx,a[1]+dy]];
}

function pose(s){
 let P=s.P,N=s.N;const t=(s.t||0)*D2R;
 if(s.line){const dx=s.F[0]-N[0],dy=s.F[1]-N[1],L=Math.hypot(dx,dy)||1;P=[N[0]+dx*LT/L,N[1]+dy*LT/L];}
 else if(N&&!P)P=[N[0]-LT*Math.sin(t),N[1]+LT*Math.cos(t)];
 else if(!N)N=[P[0]+LT*Math.sin(t),P[1]-LT*Math.cos(t)];
 const ta=Math.atan2(N[0]-P[0],-(N[1]-P[1])),ha=ta*(s.hk===undefined?0.7:s.hk)+(s.hd||0)*D2R;
 const H=[N[0]+LH*Math.sin(ha),N[1]-LH*Math.cos(ha)];
 let K,F;
 if(s.kf){
  const ka=s.ka*D2R,sa=s.sa*D2R;
  K=[P[0]+LF*Math.sin(ka),P[1]+LF*Math.cos(ka)];
  F=[K[0]+LS*Math.sin(sa),K[1]+LS*Math.cos(sa)];
 }else{
  const kk=ik(P,s.F||[50,98],LF,LS,s.kv||[1,.2]);K=kk[0];F=kk[1];
 }
 let E,D;
 if(s.ea!==undefined){
  const ua=s.ua*D2R,fa=s.ea*D2R;
  E=[N[0]+LU*Math.sin(ua),N[1]+LU*Math.cos(ua)];
  D=[E[0]+LA*Math.sin(fa),E[1]+LA*Math.cos(fa)];
 }else{
  let Dt=s.D;
  if(!Dt&&s.Dn)Dt=[N[0]+s.Dn[0],N[1]+s.Dn[1]];
  if(!Dt&&s.Dp)Dt=[P[0]+s.Dp[0],P[1]+s.Dp[1]];
  const ee=ik(N,Dt,LU,LA,s.ev||[0,1]);E=ee[0];D=ee[1];
 }
 const o={H:H,N:N,P:P,K:K,F:F,E:E,D:D,T:s.T||[F[0]+6,F[1]]};
 if(s.R){const rr=ik(P,s.R,LF,LS,s.rkv||[-.3,1]);o.R=[rr[0],rr[1]];}
 ['H','N','P','K','F','E','D','T'].forEach(k=>{o[k]=o[k].map(f1)});
 if(o.R)o.R=o.R.map(q=>q.map(f1));
 return o;
}

const ST=[50,54.4],FL=[50,98],S52=[52,54.4],F52=[52,98];
const PAD='#3a4256',GOLD='#d4af6a';
const pad=(x,y,w,h)=>`<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='2' fill='${PAD}'/>`;
const ln=(a,b,w,c)=>`<line x1='${a[0]}' y1='${a[1]}' x2='${b[0]}' y2='${b[1]}' stroke='${c||PAD}' stroke-width='${w||4}' stroke-linecap='round'/>`;
const SEAT=pad(26,30,6,52)+ln([26,84],[58,84],4);
const BENCH=pad(4,72,64,6)+ln([12,78],[12,100],3)+ln([60,78],[60,100],3);

/* Функции кадра f(t), t ∈ [0..1] — плавный путь с жёсткими костями */
const FN={
 curl:t=>pose({P:ST,F:FL,ua:4,ea:lerp(8,142,t)}),
 press:t=>pose({P:ST,F:FL,D:[lerp(56,50,t),lerp(22,-11,t)],ev:[.3,1]}),
 pressSeat:t=>pose({P:[40,76],F:[66,98],kv:[0,-1],D:[lerp(50,41,t),lerp(26,10,t)],ev:[.3,1]}),
 pushdown:t=>pose({P:ST,F:FL,ua:12,ea:lerp(85,5,t)}),
 ohext:t=>pose({P:ST,F:FL,ua:175,ea:lerp(22,175,t)}),
 skull:t=>pose({P:[64,65],t:-90,hk:1,F:[82,98],kv:[0,-1],ua:185,ea:lerp(182,70,t)}),
 kickback:t=>pose({P:[34,58],t:65,F:FL,ua:-65,ea:lerp(0,-72,t)}),
 squat:t=>pose({P:lp(S52,[35,74],t),t:lerp(0,30,t),F:F52,Dn:[-3,3],ev:[-1,.4]}),
 bwsquat:t=>pose({P:lp(S52,[35,74],t),t:lerp(0,22,t),F:F52,D:lp([58,42],[70,48],t)}),
 goblet:t=>pose({P:lp(S52,[37,74],t),t:lerp(0,14,t),F:F52,Dn:[7,10],ev:[.3,1]}),
 front:t=>pose({P:lp(S52,[37,74],t),t:lerp(0,10,t),F:F52,Dn:[8,3],ev:[.4,-.5]}),
 rdl:t=>pose({P:lp(ST,[36,56],t),t:lerp(0,72,t),F:FL,D:[53,lerp(62,84,t)],ev:[-.2,1]}),
 deadlift:t=>pose({P:lp([28,66],ST,t),t:lerp(62,0,t),F:FL,D:[51,lerp(90,62,t)],ev:[-.1,1]}),
 sumo:t=>pose({P:lp([40,72],ST,t),t:lerp(40,0,t),F:FL,D:[52,lerp(88,62,t)],ev:[-.1,1]}),
 gm:t=>pose({P:lp(ST,[36,56],t),t:lerp(0,68,t),F:FL,Dn:[-3,3],ev:[-1,.4]}),
 bentrow:t=>pose({P:[34,58],t:55,F:FL,D:lp([58,78],[55,55],t),ev:[-1,-.1]}),
 pendlay:t=>pose({P:[32,58],t:80,F:FL,D:lp([61,88],[57,59],t),ev:[-1,-.1]}),
 lunge:t=>pose({P:lp(ST,[47,69],t),F:lp(FL,[64,98],t),R:lp(FL,[30,96],t),D:lp([52,62],[49,59],t)}),
 bulgarian:t=>pose({P:lp(ST,[48,70],t),F:lp([56,98],[64,98],t),R:[24,78],D:lp([52,62],[50,60],t)}),
 stepup:t=>pose({P:lp([34,54.4],[56,38],t),F:[56,82],R:lp([30,98],[52,82],t),D:lp([36,62],[58,46],t)}),
 legpress:t=>pose({P:[30,78],t:-50,F:lp([48,65],[64,51],t),kv:[-.3,-1],D:[24,64]}),
 legext:t=>pose({P:[38,72],kf:1,ka:90,sa:lerp(0,82,t),D:[48,72]}),
 legcurl:t=>pose({P:[38,72],kf:1,ka:90,sa:lerp(80,-18,t),D:[48,72]}),
 chestmach:t=>pose({P:[40,76],F:[64,98],kv:[0,-1],D:[lerp(46,76,t),46],ev:[-.6,.5]}),
 rowmach:t=>pose({P:[40,76],t:4,F:[62,98],kv:[0,-1],D:[lerp(74,45,t),52],ev:[-1,.2]}),
 facepull:t=>pose({P:ST,F:FL,D:[lerp(76,56,t),lerp(24,20,t)],ev:[-1,-.4]}),
 pulldown:t=>pose({P:[38,76],t:-10,F:[58,98],kv:[0,-1],D:[lerp(42,45,t),lerp(10,41,t)],ev:[-.5,.7]}),
 pullover:t=>pose({P:ST,t:15,F:FL,ua:lerp(110,18,t),ea:lerp(110,18,t)}),
 dbpullover:t=>pose({P:[64,65],t:-90,hk:1,F:[82,98],kv:[0,-1],ua:lerp(180,255,t),ea:lerp(175,250,t)}),
 bench:t=>pose({P:[64,65],t:-90,hk:1,F:[82,98],kv:[0,-1],D:[lerp(34,40,t),lerp(29,56,t)],ev:[1,.3]}),
 incline:t=>pose({P:[58,66],t:-58,hk:1,F:[80,98],kv:[0,-1],D:[lerp(34,39,t),lerp(15,43,t)],ev:[1,.3]}),
 pushup:t=>pose({N:lp([30,60],[21,84],t),F:[92,97],line:1,hk:1,kv:[0,-1],D:[28,96],ev:[.9,-.2]}),
 pikepushup:t=>pose({P:[62,48],N:lp([40,68],[32,84],t),F:[88,98],kv:[0,-1],D:[32,96],ev:[.5,-.8]}),
 invrow:t=>pose({N:lp([30,84],[36,60],t),F:[92,97],line:1,hk:1,kv:[0,1],D:[36,52],ev:[.3,1]}),
 pullup:t=>pose({P:[50,lerp(64,37,t)],F:[46,lerp(92,65,t)],kv:[-1,0],D:[50,-2],ev:[.4,1]}),
 dips:t=>pose({P:[50,lerp(56,76,t)],t:lerp(12,22,t),F:[40,lerp(86,98,t)],kv:[-1,0],D:[50,60],ev:[-1,.1]}),
 bridge:t=>pose({N:[30,91],t:lerp(-90,-125,t),hk:0,hd:-90,F:[80,98],kv:[0,-1],D:[66,95],ev:[0,-1]}),
 hipthrust:t=>pose({N:[22,65],t:lerp(-37,-90,t),hk:0,hd:-90,F:[70,98],kv:[0,-1],Dp:[2,-9]}),
 hyper:t=>pose({P:[54,68],t:lerp(115,45,t),F:[82,98],kv:[0,1],Dn:[4,8],ev:[0,1]}),
 calf:t=>pose({P:[50,lerp(54.4,46.4,t)],F:[50,lerp(98,90,t)],D:[51,lerp(61,53,t)],T:[56,98]}),
 crunch:t=>pose({P:[58,91],t:lerp(-90,-58,t),hk:1,F:[78,98],kv:[0,-1],Dn:[-8,-8],ev:[0,-1]}),
 legraise:t=>pose({P:[50,56],kf:1,ka:lerp(4,86,t),sa:lerp(0,80,t),D:[66,44],ev:[-.2,1]}),
 hangraise:t=>pose({P:[50,56],kf:1,ka:lerp(4,88,t),sa:lerp(0,84,t),D:[50,-8],ev:[.3,1]}),
 plank:t=>pose({N:[30,lerp(72,70.5,t)],F:[92,97],line:1,hk:1,kv:[0,-1],D:[42,96],ev:[-1,.5]}),
 abwheel:t=>pose({N:lp([44,68],[22,86],t),P:lp([68,78],[54,88],t),F:[88,97],kv:[0,1],D:lp([42,96],[12,96],t),ev:[0,-1]}),
 superman:t=>pose({P:[52,92],t:lerp(-90,-108,t),hk:0,hd:-90,kf:1,ka:lerp(90,106,t),sa:lerp(90,108,t),ua:lerp(-90,-112,t),ea:lerp(-90,-112,t)}),
 wallsit:t=>pose({P:[40,lerp(70,71,t)],F:[58,98],D:[52,68]})
};

const META={
 curl:{at:'D',cab:[60,98]},press:{at:'D'},pressSeat:{at:'D',st:SEAT},
 pushdown:{cab:[66,-12]},ohext:{at:'D'},skull:{at:'D',st:BENCH},kickback:{at:'D'},
 squat:{at:'D'},goblet:{at:'D'},front:{at:'D'},rdl:{at:'D'},deadlift:{at:'D'},sumo:{at:'D'},gm:{at:'D'},
 bentrow:{at:'D'},pendlay:{at:'D'},lunge:{at:'D',rear:1},
 bulgarian:{at:'D',rear:1,st:pad(8,80,20,4)+ln([12,84],[12,100],3)},
 stepup:{at:'D',rear:1,st:pad(48,82,22,18)},
 legpress:{plat:1,st:ln([4,56],[28,81],5)+ln([28,84],[46,84],4)},
 legext:{st:pad(28,36,6,44)+ln([28,82],[56,82],4)},
 legcurl:{st:pad(28,36,6,44)+ln([28,82],[56,82],4)},
 chestmach:{st:SEAT},rowmach:{cab:[96,52],st:ln([30,84],[58,84],4)},
 facepull:{cab:[96,20]},pulldown:{cab:[44,-13],st:ln([28,84],[56,84],4)},
 pullover:{cab:[96,-10]},dbpullover:{at:'D',st:BENCH},
 bench:{at:'D',st:BENCH},
 incline:{at:'D',st:ln([62,70],[28,50],5)+ln([62,72],[62,100],3)+ln([62,72],[80,72],4)},
 invrow:{st:ln([26,52],[46,52],2.6,GOLD)+ln([36,52],[36,100],2,PAD)},
 pullup:{st:ln([30,-2],[70,-2],2.6,GOLD)},
 dips:{st:ln([36,60],[66,60],2.6,GOLD)+ln([40,60],[40,100],2,PAD)+ln([62,60],[62,100],2,PAD)},
 hipthrust:{at:'P',st:pad(4,72,28,6)+ln([10,78],[10,100],3)},
 hyper:{st:ln([50,74],[62,74],5)+ln([56,74],[76,98],3)},
 calf:{at:'D'},
 legraise:{st:pad(40,10,5,60)+pad(48,45,20,3)},
 hangraise:{st:ln([30,-8],[70,-8],2.6,GOLD)},
 abwheel:{wheel:1},
 wallsit:{st:ln([30,20],[30,100],3)}
};

/* Фронтальный вид для разведений, протяжки и шрагов */
const FRONT={
 lateral:t=>{const a=lerp(12,86,t)*D2R,sx=38,sy=30,ex=sx-17*Math.sin(a),ey=sy+17*Math.cos(a),dx=ex-17*Math.sin(a-.15),dy=ey+17*Math.cos(a-.15);return {S:[sx,sy],E:[ex,ey],D:[dx,dy]}},
 upright:t=>{const dy=lerp(62,36,t),dx=44,ex=lerp(36,24,t),ey=lerp(46,28,t);return {S:[38,30],E:[ex,ey],D:[dx,dy],bar:1}},
 shrug:t=>{const sy=lerp(30,24,t);return {S:[38,sy],E:[36,sy+17],D:[36,sy+34]}}
};

const BY_ID={
 sumodl:'sumo',deadlift:'deadlift',trapdl:'deadlift',rackpull:'rdl',goodmorning:'gm',
 legraise:'legraise',hangraise:'hangraise',wallsit:'wallsit',
 assdip:'dips',bardips:'dips',benchdip:'dips',bulgarian:'bulgarian',stepup:'stepup',
 pendlay:'pendlay',hipthrust:'hipthrust',dbfly:'bench',inclinedb:'incline',inclinebb:'incline',
 smithbench:'bench',goblet:'goblet',frontsquat:'front',skull:'skull',
 kickback:'kickback',tkick:'kickback',hyper:'hyper',superman:'superman',
 plank:'plank',sideplank:'plank',hollow:'plank',abwheel:'abwheel',
 pikepushup:'pikepushup',invrow:'invrow',facepull:'facepull',pullover:'pullover',dbpullover:'dbpullover',
 upright:'upright',shrug:'shrug',barshrug:'shrug',
 lateral:'lateral',bandlateral:'lateral',lateralmach:'lateral',cablelateral:'lateral'
};

function pick(e){
 if(!e||e.k!=='s')return null;
 if(BY_ID[e.id])return BY_ID[e.id];
 const m0=e.m[0],eq=e.eq;
 switch(e.p){
  case 'curl':return m0==='forearms'?null:'curl';
  case 'press':return eq==='Штанга'?'press':'pressSeat';
  case 'lateral':return 'lateral';
  case 'pushdown':return 'pushdown';
  case 'ohext':return 'ohext';
  case 'squat':return eq==='Свой вес'?'bwsquat':eq==='Гантели'?'goblet':'squat';
  case 'hinge':return (m0==='hams'||m0==='glutes')&&eq!=='Свой вес'&&eq!=='Блок'&&eq!=='Тренажёр'?'rdl':null;
  case 'bentrow':return 'bentrow';
  case 'lunge':return 'lunge';
  case 'legpress':return 'legpress';
  case 'legext':return m0==='quads'?'legext':null;
  case 'legcurl':return e.id==='legcurl'?'legcurl':null;
  case 'chestmach':return m0==='chest'?'chestmach':null;
  case 'rowmach':return m0==='back'?'rowmach':null;
  case 'pulldown':return 'pulldown';
  case 'bench':return eq==='Тренажёр'?'chestmach':'bench';
  case 'bridge':return 'bridge';
  case 'calf':return m0==='calves'?'calf':null;
  case 'crunch':return (e.id==='crunch'||e.id==='bicycle'||e.id==='vup'||e.id==='russiantwist')?'crunch':null;
  case 'pushup':return 'pushup';
  case 'pullup':return 'pullup';
 }
 return null;
}

/* 9 кадров: плавный подъём → пауза в пике → контролируемый спуск */
const TS=[0,0.25,0.5,0.75,1,1,0.75,0.5,0.25,0];
const KT='0;0.11;0.22;0.33;0.45;0.55;0.66;0.77;0.88;1';
const DUR='3.2s';
const anL=(at,vals)=>`<animate attributeName='${at}' values='${vals.join(';')}' keyTimes='${KT}' dur='${DUR}' repeatCount='indefinite'/>`;
const cap=(a,b,r1,r2)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;return 'M'+f1(a[0]+nx*r1)+' '+f1(a[1]+ny*r1)+'L'+f1(b[0]+nx*r2)+' '+f1(b[1]+ny*r2)+'L'+f1(b[0]-nx*r2)+' '+f1(b[1]-ny*r2)+'L'+f1(a[0]-nx*r1)+' '+f1(a[1]-ny*r1)+'Z'};
const MP={torso:['chest','back','abs'],thigh:['quads','hams','glutes'],shin:['calves'],uarm:['biceps','triceps','shoulders'],farm:['forearms']};
const SEGS={torso:['N','P',7.5,6],thigh:['P','K',6.6,4.6],shin:['K','F',4.6,3.2],foot:['F','T',3,2.4],uarm:['N','E',4.4,3.5],farm:['E','D',3.5,2.6],neck:['N','H',2.8,2.6]};
const lev=(s,e)=>{if(!e||!MP[s])return 0;if(e.m.some(m=>MP[s].includes(m)))return 2;if(e.s.some(m=>MP[s].includes(m)))return 1;return 0};
const DEFS=`<defs><linearGradient id='gb' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#5b6479'/><stop offset='1' stop-color='#262b38'/></linearGradient><linearGradient id='gm' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f8e6ae'/><stop offset='1' stop-color='#c58a2a'/></linearGradient><linearGradient id='gs' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#9c8556'/><stop offset='1' stop-color='#4d4330'/></linearGradient><radialGradient id='bgs' cx='.5' cy='.35' r='.85'><stop offset='0' stop-color='#232018'/><stop offset='1' stop-color='#0b0d12'/></radialGradient></defs>`;

function renderFront(nm,e){
 const frames=TS.map(u=>FRONT[nm](ease(u)));
 const lU=lev('uarm',e),lT=lev('torso',e);
 const fU=lU===2?'url(#gm)':lU===1?'url(#gs)':'url(#gb)';
 const fT=lT===2?'url(#gm)':lT===1?'url(#gs)':'url(#gb)';
 const seg=(p1,p2,r1,r2,fill,mir)=>{
  const ds=frames.map(f=>{const a=mir?[100-f[p1][0],f[p1][1]]:f[p1],b=mir?[100-f[p2][0],f[p2][1]]:f[p2];return cap(a,b,r1,r2)});
  return `<path fill='${fill}' d='${ds[0]}'>${anL('d',ds)}</path>`;
 };
 const dot=(p,r,fill,mir)=>{
  const xs=frames.map(f=>f1(mir?100-f[p][0]:f[p][0])),ys=frames.map(f=>f1(f[p][1]));
  return `<circle r='${r}' fill='${fill}' cx='${xs[0]}' cy='${ys[0]}'>${anL('cx',xs)}${anL('cy',ys)}</circle>`;
 };
 let prop='';
 if(frames[0].bar){
  const ys=frames.map(f=>f1(f.D[1]));
  prop=`<line x1='24' x2='76' y1='${ys[0]}' y2='${ys[0]}' stroke='${GOLD}' stroke-width='2.4' stroke-linecap='round'>${anL('y1',ys)}${anL('y2',ys)}</line>`;
 }else{
  prop=dot('D',4.8,GOLD,0)+dot('D',4.8,GOLD,1);
 }
 const body=`<ellipse cx='50' cy='16' rx='6.2' ry='7.4' fill='url(#gb)'/>`
  +`<path d='M38 28L62 28L58 58L42 58Z' fill='${fT}'/>`
  +cap([44,58],[43,78],5.5,4.2).replace(/^/,'<path fill="url(#gb)" d="').replace(/$/,'"/>')
  +cap([56,58],[57,78],5.5,4.2).replace(/^/,'<path fill="url(#gb)" d="').replace(/$/,'"/>')
  +cap([43,78],[42,98],4.2,3).replace(/^/,'<path fill="url(#gb)" d="').replace(/$/,'"/>')
  +cap([57,78],[58,98],4.2,3).replace(/^/,'<path fill="url(#gb)" d="').replace(/$/,'"/>');
 return `<svg viewBox='0 -14 100 118' class='anim'>${DEFS}<rect x='0' y='-14' width='100' height='118' fill='url(#bgs)'/><ellipse cx='50' cy='101' rx='36' ry='2.6' fill='rgba(0,0,0,.5)'/><line x1='6' y1='100' x2='94' y2='100' stroke='#6b5428' stroke-width='.8'/>${body}${seg('S','E',4.2,3.4,fU,0)}${seg('E','D',3.4,2.5,'url(#gb)',0)}${seg('S','E',4.2,3.4,fU,1)}${seg('E','D',3.4,2.5,'url(#gb)',1)}${prop}</svg>`;
}

function props(sp,frames,e){
 let o='';
 if(sp.st)o+=sp.st;
 if(sp.plat){
  const pl=f=>{const dx=f.F[0]-f.P[0],dy=f.F[1]-f.P[1],l=Math.hypot(dx,dy)||1,px=-dy/l,py=dx/l;return [[f1(f.F[0]-px*12),f1(f.F[1]-py*12)],[f1(f.F[0]+px*12),f1(f.F[1]+py*12)]]};
  const ps=frames.map(pl);
  o+=`<line stroke='${GOLD}' stroke-width='3' stroke-linecap='round' x1='${ps[0][0][0]}' y1='${ps[0][0][1]}' x2='${ps[0][1][0]}' y2='${ps[0][1][1]}'>${anL('x1',ps.map(p=>p[0][0]))}${anL('y1',ps.map(p=>p[0][1]))}${anL('x2',ps.map(p=>p[1][0]))}${anL('y2',ps.map(p=>p[1][1]))}</line>`;
 }
 if(sp.rear&&frames[0].R){
  o+=`<line stroke='#1b202b' stroke-width='7' stroke-linecap='round' x1='${frames[0].P[0]}' y1='${frames[0].P[1]}' x2='${frames[0].R[0][0]}' y2='${frames[0].R[0][1]}'>${anL('x1',frames.map(f=>f.P[0]))}${anL('y1',frames.map(f=>f.P[1]))}${anL('x2',frames.map(f=>f.R[0][0]))}${anL('y2',frames.map(f=>f.R[0][1]))}</line>`;
  o+=`<line stroke='#1b202b' stroke-width='6' stroke-linecap='round' x1='${frames[0].R[0][0]}' y1='${frames[0].R[0][1]}' x2='${frames[0].R[1][0]}' y2='${frames[0].R[1][1]}'>${anL('x1',frames.map(f=>f.R[0][0]))}${anL('y1',frames.map(f=>f.R[0][1]))}${anL('x2',frames.map(f=>f.R[1][0]))}${anL('y2',frames.map(f=>f.R[1][1]))}</line>`;
 }
 if(sp.wheel){
  const xs=frames.map(f=>f.D[0]),ys=frames.map(f=>f.D[1]);
  o+=`<circle r='5.5' fill='none' stroke='${GOLD}' stroke-width='2.2' cx='${xs[0]}' cy='${ys[0]}'>${anL('cx',xs)}${anL('cy',ys)}</circle>`;
 }
 const at=sp.at||'D';
 if(sp.at&&e.eq==='Штанга'){
  const xs=frames.map(f=>f[at][0]),ys=frames.map(f=>f[at][1]);
  o+=`<circle r='7.5' fill='none' stroke='${GOLD}' stroke-width='2.2' cx='${xs[0]}' cy='${ys[0]}'>${anL('cx',xs)}${anL('cy',ys)}</circle>`;
 }else if(sp.at&&e.eq==='Гантели'){
  const xs=frames.map(f=>f[at][0]),ys=frames.map(f=>f[at][1]);
  o+=`<circle r='5' fill='${GOLD}' fill-opacity='.35' stroke='${GOLD}' stroke-width='1.4' cx='${xs[0]}' cy='${ys[0]}'>${anL('cx',xs)}${anL('cy',ys)}</circle>`;
 }
 if(sp.cab&&(e.eq==='Блок'||e.eq==='Турник/резинка')){
  const xs=frames.map(f=>f.D[0]),ys=frames.map(f=>f.D[1]);
  o+=`<line stroke='#9a8a5e' stroke-width='1.3' stroke-dasharray='${e.eq==='Блок'?'0':'2 2'}' x1='${sp.cab[0]}' y1='${sp.cab[1]}' x2='${xs[0]}' y2='${ys[0]}'>${anL('x2',xs)}${anL('y2',ys)}</line>`;
 }
 return o;
}

function renderSide(nm,e){
 const frames=TS.map(u=>FN[nm](ease(u))),sp=META[nm]||{};
 const sh=(q,dx)=>[q[0]+dx,q[1]];
 const draw=(s,dx,fill,cls)=>{
  const g=SEGS[s];
  const ds=frames.map(f=>cap(sh(f[g[0]],dx),sh(f[g[1]],dx),g[2],g[3]));
  const c1x=frames.map(f=>f1(f[g[0]][0]+dx)),c1y=frames.map(f=>f[g[0]][1]);
  const c2x=frames.map(f=>f1(f[g[1]][0]+dx)),c2y=frames.map(f=>f[g[1]][1]);
  return `<path fill='${fill}' class='${cls}' d='${ds[0]}'>${anL('d',ds)}</path>`
   +`<circle r='${g[2]}' fill='${fill}' class='${cls}' cx='${c1x[0]}' cy='${c1y[0]}'>${anL('cx',c1x)}${anL('cy',c1y)}</circle>`
   +`<circle r='${g[3]}' fill='${fill}' class='${cls}' cx='${c2x[0]}' cy='${c2y[0]}'>${anL('cx',c2x)}${anL('cy',c2y)}</circle>`;
 };
 const near=s=>{const l=lev(s,e);return draw(s,0,l===2?'url(#gm)':l===1?'url(#gs)':'url(#gb)',l===2?'mus':'')};
 const far=s=>draw(s,s==='uarm'||s==='farm'?-3:3,'#1b202b','');
 const hx=frames.map(f=>f.H[0]),hy=frames.map(f=>f.H[1]);
 const dx=frames.map(f=>f.D[0]),dy=frames.map(f=>f.D[1]);
 const H=`<ellipse rx='5.2' ry='6.4' fill='url(#gb)' cx='${hx[0]}' cy='${hy[0]}'>${anL('cx',hx)}${anL('cy',hy)}</ellipse>`;
 const hand=`<circle r='3.6' fill='${GOLD}' stroke='#1a1405' stroke-width='.8' cx='${dx[0]}' cy='${dy[0]}'>${anL('cx',dx)}${anL('cy',dy)}</circle>`;
 return `<svg viewBox='0 -14 100 118' class='anim'>${DEFS}<rect x='0' y='-14' width='100' height='118' fill='url(#bgs)'/><ellipse cx='50' cy='101' rx='36' ry='2.6' fill='rgba(0,0,0,.5)'/><line x1='6' y1='100' x2='94' y2='100' stroke='#6b5428' stroke-width='.8'/>${props(sp,frames,e)}${far('uarm')}${far('farm')}${far('thigh')}${far('shin')}${far('foot')}${near('torso')}${near('thigh')}${near('shin')}${near('foot')}${near('neck')}${H}${near('uarm')}${near('farm')}${hand}</svg>`;
}

window.animSVG=function(p,e){
 try{
  const nm=pick(e);
  if(nm&&FRONT[nm])return renderFront(nm,e);
  if(nm&&FN[nm])return renderSide(nm,e);
 }catch(x){}
 return OLD.apply(this,arguments);
};
window.FT_ANIM={pick:pick,FN:FN,FRONT:FRONT};
})();
