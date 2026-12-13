'use strict';
/* Правки поз по скриншотам: гиперэкстензия, тяга верхнего блока, выпады, приседания.
   Подключается после anim2.js и подменяет только функции кадров этих упражнений. */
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
 const P=s.P,t=(s.t||0)*D2R;
 const N=[P[0]+LT*Math.sin(t),P[1]-LT*Math.cos(t)];
 const ta=Math.atan2(N[0]-P[0],-(N[1]-P[1])),ha=ta*(s.hk===undefined?0.7:s.hk);
 const H=[N[0]+LH*Math.sin(ha),N[1]-LH*Math.cos(ha)];
 const kk=ik(P,s.F,LF,LS,s.kv||[1,.2]),K=kk[0],F=kk[1];
 let Dt=s.D;
 if(!Dt&&s.Dn)Dt=[N[0]+s.Dn[0],N[1]+s.Dn[1]];
 const ee=ik(N,Dt,LU,LA,s.ev||[0,1]),E=ee[0],D=ee[1];
 const o={H:H,N:N,P:P,K:K,F:F,E:E,D:D,T:[F[0]+6,F[1]]};
 if(s.R){const rr=ik(P,s.R,LF,LS,s.rkv||[.5,1]);o.R=[rr[0],rr[1]];}
 ['H','N','P','K','F','E','D','T'].forEach(k=>{o[k]=o[k].map(f1)});
 if(o.R)o.R=o.R.map(q=>q.map(f1));
 return o;
}
const ST=[50,54.4],FL=[50,98],S52=[52,54.4],F52=[52,98];
/* Гиперэкстензия: ноги зафиксированы и прямые, голова внизу слева, корпус поднимается до одной линии с ногами */
FN.hyper=t=>pose({P:[56,66],t:lerp(-115,-48,t),hk:1,F:[85,97],kv:[0,-1],Dn:[3,7],ev:[0,1]});
/* Тяга верхнего блока: локти вниз и к рёбрам, руки вверху вытянуты вверх-вперёд */
FN.pulldown=t=>pose({P:[38,76],t:-10,F:[58,98],kv:[0,-1],D:[lerp(45,46,t),lerp(12,38,t)],ev:[-.3,1]});
/* Выпады: заднее колено идёт вниз к полу, голень лежит сзади, передняя голень вертикальна */
FN.lunge=t=>pose({P:lp(ST,[47,70],t),F:lp(FL,[64,98],t),R:lp(FL,[24,93],t),D:lp([52,62],[49,60],t)});
/* Приседания: бедро параллельно полу, голень наклонена вперёд примерно на 30°, корпус до 35° */
FN.squat=t=>pose({P:lp(S52,[41,79],t),t:lerp(0,35,t),F:F52,Dn:[-3,3],ev:[-.5,1]});
FN.bwsquat=t=>pose({P:lp(S52,[41,79],t),t:lerp(0,25,t),F:F52,D:lp([58,42],[70,52],t)});
FN.goblet=t=>pose({P:lp(S52,[42,79],t),t:lerp(0,18,t),F:F52,Dn:[7,10],ev:[.3,1]});
FN.front=t=>pose({P:lp(S52,[42,79],t),t:lerp(0,10,t),F:F52,Dn:[8,3],ev:[.4,-.5]});
})();
