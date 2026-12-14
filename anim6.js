'use strict';
/* Остальные силовые упражнения: отдельные позы для каждого движения, опорная и рабочая нога рисуются раздельно. */
(function(){
if(!window.FT_ANIM||!window.FT_ANIM.FN||typeof window.animSVG!=='function')return;
const PREV=window.animSVG,BASE=window.FT_ANIM.FN;
const D2R=Math.PI/180,LT=30,LH=12,LF=22,LS=22,LU=18,LA=20;
const f1=n=>Math.round(n*10)/10;
const lerp=(a,b,t)=>a+(b-a)*t;
const lp=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const GOLD='#d4af6a',PAD='#3a4256';
function ik(a,b,l1,l2,pv){
 let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.001;const mx=l1+l2-.05,mn=Math.abs(l1-l2)+.05;
 if(d>mx){dx*=mx/d;dy*=mx/d;d=mx;}else if(d<mn){dx*=mn/d;dy*=mn/d;d=mn;}
 const x=(d*d+l1*l1-l2*l2)/(2*d),h=Math.sqrt(Math.max(l1*l1-x*x,0)),ux=dx/d,uy=dy/d;
 const c1=[a[0]+ux*x-uy*h,a[1]+uy*x+ux*h],c2=[a[0]+ux*x+uy*h,a[1]+uy*x-ux*h];
 const s=v=>(v[0]-a[0])*pv[0]+(v[1]-a[1])*pv[1];
 return [s(c1)>=s(c2)?c1:c2,[a[0]+dx,a[1]+dy]];
}
function pose(s){
 const P=s.P,t=(s.t||0)*D2R;
 const N=[P[0]+LT*Math.sin(t),P[1]-LT*Math.cos(t)];
 const ta=Math.atan2(N[0]-P[0],-(N[1]-P[1])),ha=ta*(s.hk===undefined?0.7:s.hk);
 const H=[N[0]+LH*Math.sin(ha),N[1]-LH*Math.cos(ha)];
 let K,F;
 if(s.kf){const ka=s.ka*D2R,sa=s.sa*D2R;K=[P[0]+LF*Math.sin(ka),P[1]+LF*Math.cos(ka)];F=[K[0]+LS*Math.sin(sa),K[1]+LS*Math.cos(sa)];}
 else{const kk=ik(P,s.F,LF,LS,s.kv||[1,.2]);K=kk[0];F=kk[1];}
 let E,D;
 if(s.ea!==undefined){const ua=s.ua*D2R,fa=s.ea*D2R;E=[N[0]+LU*Math.sin(ua),N[1]+LU*Math.cos(ua)];D=[E[0]+LA*Math.sin(fa),E[1]+LA*Math.cos(fa)];}
 else{
  let Dt=s.D;
  if(!Dt&&s.Dn)Dt=[N[0]+s.Dn[0],N[1]+s.Dn[1]];
  const ee=ik(N,Dt,LU,LA,s.ev||[0,1]);E=ee[0];D=ee[1];
 }
 const o={H,N,P,K,F,E,D,T:s.T||[F[0]+6,F[1]]};
 if(s.Ra){const k2=[P[0]+LF*Math.sin(s.Ra[0]*D2R),P[1]+LF*Math.cos(s.Ra[0]*D2R)];o.R=[k2,[k2[0]+LS*Math.sin(s.Ra[1]*D2R),k2[1]+LS*Math.cos(s.Ra[1]*D2R)]];}
 else if(s.R){const rr=ik(P,s.R,LF,LS,s.rkv||[1,.2]);o.R=[rr[0],rr[1]];}
 if(s.D2){const e2=ik(N,s.D2,LU,LA,s.ev2||[0,1]);o.E2=e2[0];o.D2=e2[1];}
 ['H','N','P','K','F','E','D','T'].forEach(k=>{o[k]=o[k].map(f1)});
 if(o.R)o.R=o.R.map(q=>q.map(f1));
 if(o.E2){o.E2=o.E2.map(f1);o.D2=o.D2.map(f1);}
 return o;
}
const ST=[50,54.4],FL=[50,98],S52=[52,54.4];
const pad=(x,y,w,h)=>`<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='2' fill='${PAD}'/>`;
const ln=(a,b,w,c)=>`<line x1='${a[0]}' y1='${a[1]}' x2='${b[0]}' y2='${b[1]}' stroke='${c||PAD}' stroke-width='${w||4}' stroke-linecap='round'/>`;
const FN={
 /* Ягодицы: опорная нога прямая, рабочая отводится назад-вверх без прогиба в пояснице */
 glutekick:t=>pose({P:[50,57],t:lerp(14,24,t),kf:1,ka:-lerp(6,32,t),sa:-lerp(12,38,t),R:[50,98],Dn:[12,10],ev:[0,1]}),
 frontraise:t=>pose({P:ST,F:FL,ua:lerp(2,90,t),ea:lerp(10,98,t)}),
 concentration:t=>pose({P:[38,72],t:42,F:[56,98],kv:[0,-1],ua:12,ea:lerp(18,150,t)}),
 seatedcalf:t=>pose({P:[36,lerp(70,65,t)],kf:1,ka:90,sa:0,D:[50,lerp(66,61,t)],T:[64,98],ev:[0,1]}),
 wrist:t=>pose({P:[36,70],t:25,kf:1,ka:90,sa:0,ua:22,ea:84}),
 cablecrunch:t=>pose({P:[46,72],t:lerp(8,58,t),kf:1,ka:0,sa:-80,Dn:[lerp(4,12,t),lerp(-8,4,t)],ev:[-.5,1]}),
 russiantwist:t=>pose({P:[44,86],t:-38,hk:1,kf:1,ka:132,sa:96,Dn:[lerp(16,2,t),lerp(8,16,t)],ev:[0,1]}),
 woodchop:t=>pose({P:[50,56],t:lerp(-6,24,t),F:[50,98],kv:[1,.2],D:[lerp(66,56,t),lerp(8,66,t)],ev:[-.5,1]}),
 deadbug:t=>pose({P:[56,91],t:-90,hk:1,kf:1,ka:lerp(180,112,t),sa:lerp(90,112,t),ua:lerp(180,220,t),ea:lerp(180,220,t),D2:[26,53],ev2:[0,1]}),
 vup:t=>pose({P:[50,90],t:lerp(-90,-34,t),hk:1,kf:1,ka:lerp(100,150,t),sa:lerp(100,150,t),ua:lerp(92,128,t),ea:lerp(92,128,t)}),
 mountain:t=>{const kp=(a)=>115*ease(Math.min(1,a*2.5));const ka=lerp(60,-40,t),ka2=lerp(-40,60,t);return pose({P:[56,76],t:-60,hk:1,kf:1,ka:ka,sa:ka+kp(t),Ra:[ka2,ka2+kp(1-t)],D:[28,96],ev:[.9,-.2]})},
 pallof:t=>pose({P:ST,F:FL,D:[lerp(58,86,t),38],ev:[0,1]}),
 hollow:t=>pose({P:[50,90],t:lerp(-80,-76,t),hk:1,kf:1,ka:lerp(94,98,t),sa:lerp(94,98,t),ua:-150,ea:-150}),
 birddog:t=>pose({P:[64,72],t:-63,hk:1,kf:1,ka:0,sa:80,R:[lerp(78,96,t),lerp(97,52,t)],rkv:[0,1],ua:lerp(0,-112,t),ea:lerp(0,-112,t),D2:[34,95],ev2:[0,1]}),
 nordic:t=>{const b=lerp(0,68,t)*D2R,K=[36,96];return pose({P:[K[0]+LF*Math.sin(b),K[1]-LF*Math.cos(b)],t:lerp(0,68,t),hk:1,kf:1,ka:-lerp(0,68,t),sa:-87,D:[K[0]+LF*Math.sin(b)+30*Math.sin(b)+lerp(3,9,t),Math.min(94,K[1]-LF*Math.cos(b)-30*Math.cos(b)+36)],ev:[0,1]})},
 cablepull:t=>pose({P:lp(ST,[40,56],t),t:lerp(0,58,t),F:FL,D:[lerp(53,46,t),lerp(62,70,t)],ev:[-1,0]}),
 sldl:t=>pose({P:lp(ST,[44,56],t),t:lerp(0,84,t),F:FL,R:[lp(ST,[44,56],t)[0]+43*Math.sin(-lerp(5,96,t)*D2R),lp(ST,[44,56],t)[1]+43*Math.cos(-lerp(5,96,t)*D2R)],rkv:[0,1],Dn:[-2,36],ev:[-1,0]})
};
const META={
 glutekick:{nofar:1,st:ln([62,100],[66,36],3)+ln([58,36],[74,36],3)},
 frontraise:{at:'D'},concentration:{at:'D',st:ln([24,86],[60,86],4)},seatedcalf:{st:pad(24,84,36,3)+pad(50,60,10,3)},
 wrist:{wrist:1,st:ln([26,84],[62,84],4)},cablecrunch:{cab:[54,-12],nofar:0},russiantwist:{},woodchop:{cab:[86,-12]},
 deadbug:{nofar:1},vup:{},mountain:{nofar:1},pallof:{cab:[98,38]},hollow:{},birddog:{nofar:1},
 nordic:{nofar:1,st:pad(8,96,20,3)+ln([10,92],[20,92],4)},cablepull:{cab:[6,96]},sldl:{nofar:1,at:'D'}
};
const BY_ID={
 kickback:'glutekick',bandkick:'glutekick',glutemach:'glutekick',frontraise:'frontraise',concentration:'concentration',
 seatedcalf:'seatedcalf',wristcurl:'wrist',wristext:'wrist',cablecrunch:'cablecrunch',russiantwist:'russiantwist',
 woodchop:'woodchop',deadbug:'deadbug',vup:'vup',mountain:'mountain',pallof:'pallof',hollow:'hollow',birddog:'birddog',
 nordic:'nordic',cablepull:'cablepull',sldl:'sldl'
};
const TS=[0,0.25,0.5,0.75,1,1,0.75,0.5,0.25,0];
const KT='0;0.11;0.22;0.33;0.45;0.55;0.66;0.77;0.88;1';
const anL=(at,vals)=>`<animate attributeName='${at}' values='${vals.join(';')}' keyTimes='${KT}' dur='3.2s' repeatCount='indefinite'/>`;
const cap=(a,b,r1,r2)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;return 'M'+f1(a[0]+nx*r1)+' '+f1(a[1]+ny*r1)+'L'+f1(b[0]+nx*r2)+' '+f1(b[1]+ny*r2)+'L'+f1(b[0]-nx*r2)+' '+f1(b[1]-ny*r2)+'L'+f1(a[0]-nx*r1)+' '+f1(a[1]-ny*r1)+'Z'};
const MP={torso:['chest','back','abs'],thigh:['quads','hams','glutes'],shin:['calves'],uarm:['biceps','triceps','shoulders'],farm:['forearms']};
const SEGS={torso:['N','P',7.5,6],thigh:['P','K',6.6,4.6],shin:['K','F',4.6,3.2],foot:['F','T',3,2.4],uarm:['N','E',4.4,3.5],farm:['E','D',3.5,2.6],neck:['N','H',2.8,2.6]};
const lev=(s,e)=>{if(!e||!MP[s])return 0;if(e.m.some(m=>MP[s].includes(m)))return 2;if(e.s.some(m=>MP[s].includes(m)))return 1;return 0};
const DEFS=`<defs><linearGradient id='gb' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#5b6479'/><stop offset='1' stop-color='#262b38'/></linearGradient><linearGradient id='gm' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f8e6ae'/><stop offset='1' stop-color='#c58a2a'/></linearGradient><linearGradient id='gs' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#9c8556'/><stop offset='1' stop-color='#4d4330'/></linearGradient><radialGradient id='bgs' cx='.5' cy='.35' r='.85'><stop offset='0' stop-color='#232018'/><stop offset='1' stop-color='#0b0d12'/></radialGradient></defs>`;
function render(nm,e){
 const fr=TS.map(u=>FN[nm](ease(u))),sp=META[nm]||{};
 const A=(k,j)=>fr.map(f=>f1(f[k][j]));
 const seg=(P1,P2,r1,r2,fill,cls,dx)=>{
  const g=(f,k)=>f[k]?[f[k][0]+(dx||0),f[k][1]]:null;
  const ds=fr.map(f=>cap(g(f,P1),g(f,P2),r1,r2));
  return `<path fill='${fill}' class='${cls||''}' d='${ds[0]}'>${anL('d',ds)}</path>`
   +`<circle r='${r1}' fill='${fill}' class='${cls||''}' cx='${f1(fr[0][P1][0]+(dx||0))}' cy='${fr[0][P1][1]}'>${anL('cx',fr.map(f=>f1(f[P1][0]+(dx||0))))}${anL('cy',A(P1,1))}</circle>`
   +`<circle r='${r2}' fill='${fill}' class='${cls||''}' cx='${f1(fr[0][P2][0]+(dx||0))}' cy='${fr[0][P2][1]}'>${anL('cx',fr.map(f=>f1(f[P2][0]+(dx||0))))}${anL('cy',A(P2,1))}</circle>`;
 };
 const D='#1b202b';
 const nearFill=s=>{const l=lev(s,e);return l===2?'url(#gm)':l===1?'url(#gs)':'url(#gb)'};
 const cls=s=>lev(s,e)===2?'mus':'';
 let far='';
 if(fr[0].E2){far+=seg('N','E2',4.4,3.5,D)+seg('E2','D2',3.5,2.6,D);}
 else far+=seg('N','E',4.4,3.5,D,'',-3)+seg('E','D',3.5,2.6,D,'',-3);
 if(!sp.nofar)far+=seg('P','K',6.6,4.6,D,'',3)+seg('K','F',4.6,3.2,D,'',3)+seg('F','T',3,2.4,D,'',3);
 let rear='';
 if(fr[0].R){
  const R=(i)=>fr.map(f=>f.R[i]);
  const mk=(a,b,r1,r2)=>{const ds=fr.map((f,j)=>cap(a(f),b(f),r1,r2));return `<path fill='${D}' d='${ds[0]}'>${anL('d',ds)}</path>`};
  rear=mk(f=>f.P,f=>f.R[0],6.6,4.6)+mk(f=>f.R[0],f=>f.R[1],4.6,3.2)
   +`<circle r='3' fill='${D}' cx='${fr[0].R[1][0]}' cy='${fr[0].R[1][1]}'>${anL('cx',fr.map(f=>f.R[1][0]))}${anL('cy',fr.map(f=>f.R[1][1]))}</circle>`;
 }
 const near=seg('N','P',7.5,6,nearFill('torso'),cls('torso'))+seg('P','K',6.6,4.6,nearFill('thigh'),cls('thigh'))+seg('K','F',4.6,3.2,nearFill('shin'),cls('shin'))+seg('F','T',3,2.4,'url(#gb)')+seg('N','H',2.8,2.6,'url(#gb)');
 const head=`<ellipse rx='5.2' ry='6.4' fill='url(#gb)' cx='${A('H',0)[0]}' cy='${A('H',1)[0]}'>${anL('cx',A('H',0))}${anL('cy',A('H',1))}</ellipse>`;
 const arms=seg('N','E',4.4,3.5,nearFill('uarm'),cls('uarm'))+seg('E','D',3.5,2.6,nearFill('farm'),cls('farm'));
 const hand=`<circle r='3.6' fill='${GOLD}' stroke='#1a1405' stroke-width='.8' cx='${A('D',0)[0]}' cy='${A('D',1)[0]}'>${anL('cx',A('D',0))}${anL('cy',A('D',1))}</circle>`;
 let prop=sp.st||'';
 if(sp.wrist){
  const xs=TS.map(u=>f1(fr[0].D[0]+8*Math.cos(lerp(-35,35,ease(u))*D2R))),ys=TS.map(u=>f1(fr[0].D[1]-8*Math.sin(lerp(-35,35,ease(u))*D2R)));
  prop+=`<circle r='4.6' fill='${GOLD}' fill-opacity='.4' stroke='${GOLD}' stroke-width='1.4' cx='${xs[0]}' cy='${ys[0]}'>${anL('cx',xs)}${anL('cy',ys)}</circle>`;
 }
 if(sp.at&&e.eq==='Гантели')prop+=`<circle r='5' fill='${GOLD}' fill-opacity='.35' stroke='${GOLD}' stroke-width='1.4' cx='${A('D',0)[0]}' cy='${A('D',1)[0]}'>${anL('cx',A('D',0))}${anL('cy',A('D',1))}</circle>`;
 if(sp.cab&&(e.eq==='Блок'||e.eq==='Турник/резинка'))prop+=`<line stroke='#9a8a5e' stroke-width='1.3' stroke-dasharray='${e.eq==='Блок'?'0':'2 2'}' x1='${sp.cab[0]}' y1='${sp.cab[1]}' x2='${A('D',0)[0]}' y2='${A('D',1)[0]}'>${anL('x2',A('D',0))}${anL('y2',A('D',1))}</line>`;
 return `<svg viewBox='0 -14 100 118' class='anim'>${DEFS}<rect x='0' y='-14' width='100' height='118' fill='url(#bgs)'/><ellipse cx='50' cy='101' rx='36' ry='2.6' fill='rgba(0,0,0,.5)'/><line x1='6' y1='100' x2='94' y2='100' stroke='#6b5428' stroke-width='.8'/>${prop}${far}${rear}${near}${head}${arms}${hand}</svg>`;
}
window.animSVG=function(p,e){
 try{const nm=e&&e.k==='s'&&BY_ID[e.id];if(nm&&FN[nm])return render(nm,e)}catch(x){}
 return PREV.apply(this,arguments);
};
window.FT_ANIM6={FN:FN,BY_ID:BY_ID,META:META,pose:pose,ln:ln,pad:pad,ST:ST,FL:FL};
})();
