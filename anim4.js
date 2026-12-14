'use strict';
/* Анатомическая проверка поз: все суставы сгибаются только в естественную сторону, ноги стоят на полу или опоре,
   руки в упорах прямые, голова продолжает линию позвоночника. Подменяет кадры упражнений, где проверка нашла ошибки. */
(function(){
if(!window.FT_ANIM||!window.FT_ANIM.FN)return;
const FN=window.FT_ANIM.FN;
const D2R=Math.PI/180,LT=30,LH=12,LF=22,LS=22,LU=18,LA=20;
const f1=n=>Math.round(n*10)/10;
const lerp=(a,b,t)=>a+(b-a)*t;
const lp=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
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
  const kk=ik(P,s.F,LF,LS,s.kv||[1,.2]);K=kk[0];F=kk[1];
 }
 let E,D;
 if(s.ea!==undefined){
  const ua=s.ua*D2R,fa=s.ea*D2R;
  E=[N[0]+LU*Math.sin(ua),N[1]+LU*Math.cos(ua)];
  D=[E[0]+LA*Math.sin(fa),E[1]+LA*Math.cos(fa)];
 }else{
  let Dt=s.D;
  if(!Dt&&s.Dx!==undefined){const dx=s.Dx-N[0],r=LU+LA-.1;Dt=[s.Dx,N[1]+Math.sqrt(Math.max(r*r-dx*dx,1))];}
  if(!Dt&&s.Dn)Dt=[N[0]+s.Dn[0],N[1]+s.Dn[1]];
  if(!Dt&&s.Dp)Dt=[P[0]+s.Dp[0],P[1]+s.Dp[1]];
  const ee=ik(N,Dt,LU,LA,s.ev||[0,1]);E=ee[0];D=ee[1];
 }
 const o={H:H,N:N,P:P,K:K,F:F,E:E,D:D,T:s.T||[F[0]+6,F[1]]};
 ['H','N','P','K','F','E','D','T'].forEach(k=>{o[k]=o[k].map(f1)});
 return o;
}
const ST=[50,54.4],FL=[50,98],S52=[52,54.4],F52=[52,98];

/* Приседания: гриф на трапециях, локти вниз-назад; фронтальный: локти вперёд-вверх, предплечья почти вертикально */
FN.squat=t=>pose({P:lp(S52,[41,79],t),t:lerp(0,35,t),F:F52,Dn:[-1,-3],ev:[-1,.6]});
FN.front=t=>pose({P:lp(S52,[42,79],t),t:lerp(0,10,t),F:F52,ua:95,ea:250});
/* Руки в упоре выпрямлены: гриф идёт по вертикали рядом с ногами */
FN.rdl=t=>pose({P:lp(ST,[36,56],t),t:lerp(0,72,t),F:FL,Dx:55,ev:[-1,0]});
FN.deadlift=t=>pose({P:lp([28,66],ST,t),t:lerp(62,0,t),F:FL,Dx:51,ev:[-1,0]});
FN.sumo=t=>pose({P:lp([40,72],ST,t),t:lerp(45,0,t),F:FL,Dx:52,ev:[-1,0]});
/* Локтевой сустав: предплечье складывается вперёд (сгибание), а не назад */
FN.ohext=t=>pose({P:ST,F:FL,ua:175,ea:lerp(325,175,t)});
FN.skull=t=>pose({P:[64,65],t:-90,hk:1,F:[82,98],kv:[0,-1],ua:182,ea:lerp(182,285,t)});
FN.kickback=t=>pose({P:[34,58],t:65,F:FL,ua:-80,ea:lerp(0,-80,t)});
FN.dbpullover=t=>pose({P:[64,65],t:-90,hk:1,F:[82,98],kv:[0,-1],ua:lerp(180,255,t),ea:lerp(188,263,t)});
/* Лёжа лицом вниз колено сгибается вниз к полу, лёжа лицом вверх — вверх */
FN.pushup=t=>pose({N:lp([30,60],[21,84],t),F:[92,97],line:1,hk:1,kv:[0,1],D:[28,96],ev:[.9,-.2]});
FN.pikepushup=t=>pose({P:[62,48],N:lp([40,68],[32,84],t),F:[88,98],kv:[0,1],D:[32,96],ev:[.5,-.8]});
FN.invrow=t=>pose({N:lp([30,84],[36,60],t),F:[92,97],line:1,hk:1,kv:[0,-1],D:[36,52],ev:[.3,1]});
FN.plank=t=>pose({N:[26,lerp(79,78,t)],F:[98,97],T:[99.5,97],line:1,hk:1,kv:[0,1],ua:2,ea:-88});
FN.hyper=t=>pose({P:[56,66],t:lerp(-115,-48,t),hk:1,F:[85,97],kv:[0,1],Dn:[3,7],ev:[0,-1]});
FN.abwheel=t=>pose({P:[60,73],t:lerp(-50,-85,t),hk:1,kf:1,ka:0,sa:80,D:[lerp(31,5,t),lerp(91,93,t)],ev:[0,1]});
FN.superman=t=>pose({P:[54,90],t:lerp(-90,-78,t),hk:1,kf:1,ka:lerp(90,102,t),sa:lerp(90,104,t),ua:lerp(-90,-100,t),ea:lerp(-90,-100,t)});
/* Висы: ноги согнуты, стопы позади, колени смотрят вперёд */
FN.pullup=t=>pose({P:[50,lerp(64,37,t)],F:[38,lerp(86,59,t)],kv:[1,0],D:[50,-2],ev:[.4,1]});
FN.dips=t=>pose({P:[50,lerp(56,76,t)],t:lerp(12,22,t),F:[38,lerp(86,98,t)],kv:[1,0],D:[50,60],ev:[-1,.1]});
FN.bridge=t=>pose({N:[30,91],t:lerp(-90,-125,t),hk:0,hd:-90,F:[80,98],kv:[0,-1],D:[66,95],ev:[0,1]});
/* Тяга бёдер: голова продолжает линию позвоночника, лежит на краю скамьи */
FN.hipthrust=t=>pose({N:[22,65],t:lerp(-37,-90,t),hk:1,F:[70,98],kv:[0,-1],Dp:[2,-9]});
/* Тяга к лицу: в профиль движение читается плохо, оставляем прежнюю анимацию */
delete FN.facepull;
})();
