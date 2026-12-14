'use strict';
/* Кардио: ходьба/бег на дорожке, эллипс, велотренажёр, гребной тренажёр, скакалка.
   Ноги и руки движутся в противофазе, стопа всегда касается пола или педали, колени и локти сгибаются в естественную сторону. */
(function(){
if(typeof window.animSVG!=='function')return;
const OLD=window.animSVG;
const D2R=Math.PI/180,LT=30,LH=12,LF=22,LS=22,LU=18,LA=20,TAU=Math.PI*2;
const f1=n=>Math.round(n*10)/10;
const lerp=(a,b,t)=>a+(b-a)*t;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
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
const ang=(o,a,l)=>[o[0]+l*Math.sin(a*D2R),o[1]+l*Math.cos(a*D2R)];
const NF=16;
/* Одна нога/рука по углам: бедро th, сгибание колена kap; плечо ua, сгибание локтя el */
function legA(P,th,kap){const K=ang(P,th,LF),F=ang(K,th-kap,LS);return [K,F]}
function armA(N,ua,el){const E=ang(N,ua,LU),D=ang(E,ua+el,LA);return [E,D]}
function walk(ph,o){
 const s=Math.sin(TAU*ph),c=Math.cos(TAU*ph);
 const legs=[0,.5].map(off=>{const q=ph+off,th=o.amp*Math.sin(TAU*q),kap=o.k0+o.k1*Math.max(0,Math.cos(TAU*q));return {th,kap}});
 const ext=legs.map(l=>LF*Math.cos(l.th*D2R)+LS*Math.cos((l.th-l.kap)*D2R));
 const P=[50,98-Math.max(ext[0],ext[1])-(o.bob?o.bob*Math.abs(Math.sin(TAU*ph*2))*0:0)];
 const N=ang([P[0],P[1]],o.lean,-LT);N[1]=P[1]-LT*Math.cos(o.lean*D2R);N[0]=P[0]+LT*Math.sin(o.lean*D2R);
 const H=[N[0]+LH*Math.sin(o.lean*.4*D2R),N[1]-LH*Math.cos(o.lean*.4*D2R)];
 const a0=legA(P,legs[0].th,legs[0].kap),a1=legA(P,legs[1].th,legs[1].kap);
 const r0=armA(N,-o.arm*Math.sin(TAU*ph),o.el+o.el2*Math.max(0,-Math.sin(TAU*ph)));
 const r1=armA(N,-o.arm*Math.sin(TAU*(ph+.5)),o.el+o.el2*Math.max(0,-Math.sin(TAU*(ph+.5))));
 return {H,N,P,K:a0[0],F:a0[1],T:[a0[1][0]+6,a0[1][1]],E:r0[0],D:r0[1],K2:a1[0],F2:a1[1],T2:[a1[1][0]+6,a1[1][1]],E2:r1[0],D2:r1[1]};
}
function elliptical(ph){
 const P=[50,56],N=[51,26.2],H=[52,14.3];
 const ft=q=>[50+12*Math.cos(TAU*q),90+5*Math.sin(TAU*q)];
 const F=ft(ph),F2=ft(ph+.5);
 const l0=ik(P,F,LF,LS,[1,.2]),l1=ik(P,F2,LF,LS,[1,.2]);
 const hd=q=>[61+7*Math.cos(TAU*q+Math.PI),44+4*Math.sin(TAU*q+Math.PI)];
 const r0=ik(N,hd(ph),LU,LA,[-.3,1]),r1=ik(N,hd(ph+.5),LU,LA,[-.3,1]);
 return {H,N,P,K:l0[0],F:l0[1],T:[l0[1][0]+6,l0[1][1]],E:r0[0],D:r0[1],K2:l1[0],F2:l1[1],T2:[l1[1][0]+6,l1[1][1]],E2:r1[0],D2:r1[1]};
}
function bike(ph){
 const P=[38,64],t=38*D2R,N=[P[0]+LT*Math.sin(t),P[1]-LT*Math.cos(t)],H=[N[0]+LH*Math.sin(t*.5),N[1]-LH*Math.cos(t*.5)];
 const pd=q=>[54+8*Math.cos(TAU*q),88+8*Math.sin(TAU*q)];
 const F=pd(ph),F2=pd(ph+.5);
 const l0=ik(P,F,LF,LS,[1,-.1]),l1=ik(P,F2,LF,LS,[1,-.1]);
 const hb=[68,46];
 const r0=ik(N,hb,LU,LA,[-.2,1]),r1=r0;
 return {H,N,P,K:l0[0],F:l0[1],T:[l0[1][0]+5,l0[1][1]],E:r0[0],D:r0[1],K2:l1[0],F2:l1[1],T2:[l1[1][0]+5,l1[1][1]],E2:r1[0],D2:r1[1]};
}
function rower(ph){
 const u=ph<.45?ph/.45:1-(ph-.45)/.55,s=ease(clamp(u,0,1)),st=ease(clamp((u-.2)/.8,0,1)),sa=ease(clamp((u-.55)/.45,0,1));
 const P=[lerp(48,66,s),76],t=lerp(-28,26,st)*D2R;
 const N=[P[0]+LT*Math.sin(t),P[1]-LT*Math.cos(t)],H=[N[0]+LH*Math.sin(t*.6),N[1]-LH*Math.cos(t*.6)];
 const F=[26,92];
 const l0=ik(P,F,LF,LS,[0,-1]);
 const hand=[lerp(6,N[0]-9,sa),lerp(64,N[1]+12,sa)];
 const r0=ik(N,hand,LU,LA,[lerp(0,1,sa),lerp(.6,.2,sa)]);
 return {H,N,P,K:l0[0],F:l0[1],T:[l0[1][0]-6,l0[1][1]],E:r0[0],D:r0[1],K2:l0[0],F2:l0[1],T2:[l0[1][0]-6,l0[1][1]],E2:r0[0],D2:r0[1],hand};
}
function rope(ph){
 const hop=Math.max(0,Math.sin(TAU*ph))*4,P=[50,54.4-hop-1],N=[50,P[1]-LT],H=[50,N[1]-LH];
 const kk=4+Math.max(0,Math.sin(TAU*ph))*14;
 const l0=legA([50,P[1]],2,kk),l1=l0;
 const hd=[57+7*Math.cos(TAU*ph),N[1]+26+7*Math.sin(TAU*ph)];
 const r0=ik(N,hd,LU,LA,[-.3,1]);
 return {H,N,P,K:l0[0],F:l0[1],T:[l0[1][0]+6,l0[1][1]],E:r0[0],D:r0[1],K2:l1[0],F2:l1[1],T2:[l1[1][0]+6,l1[1][1]],E2:r0[0],D2:r0[1]};
}
const KIND={
 warmwalk:{f:ph=>walk(ph,{amp:24,k0:8,k1:45,lean:3,arm:22,el:25,el2:25}),dur:'1.2s',belt:0},
 treadmill:{f:ph=>walk(ph,{amp:32,k0:12,k1:70,lean:8,arm:38,el:60,el2:25}),dur:'0.8s',belt:1},
 elliptical:{f:elliptical,dur:'1.6s',kind:'ell'},
 bike:{f:bike,dur:'1.2s',kind:'bike'},
 rower:{f:rower,dur:'3s',kind:'row'},
 rope:{f:rope,dur:'0.7s',kind:'rope'}
};
const an=(at,vals,dur)=>`<animate attributeName='${at}' values='${vals.join(';')}' dur='${dur}' repeatCount='indefinite'/>`;
const cap=(a,b,r1,r2)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;return 'M'+f1(a[0]+nx*r1)+' '+f1(a[1]+ny*r1)+'L'+f1(b[0]+nx*r2)+' '+f1(b[1]+ny*r2)+'L'+f1(b[0]-nx*r2)+' '+f1(b[1]-ny*r2)+'L'+f1(a[0]-nx*r1)+' '+f1(a[1]-ny*r1)+'Z'};
const DEFS=`<defs><linearGradient id='gb' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#5b6479'/><stop offset='1' stop-color='#262b38'/></linearGradient><linearGradient id='gm' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f8e6ae'/><stop offset='1' stop-color='#c58a2a'/></linearGradient><radialGradient id='bgs' cx='.5' cy='.35' r='.85'><stop offset='0' stop-color='#232018'/><stop offset='1' stop-color='#0b0d12'/></radialGradient></defs>`;
function statics(id,cfg){
 if(cfg.belt)return `<rect x='14' y='98' width='72' height='3.5' rx='1.5' fill='${PAD}'/><line x1='16' y1='99.8' x2='84' y2='99.8' stroke='${GOLD}' stroke-width='1.2' stroke-dasharray='5 5'><animate attributeName='stroke-dashoffset' values='0;-10' dur='${cfg.dur}' repeatCount='indefinite'/></line><line x1='84' y1='98' x2='84' y2='44' stroke='${PAD}' stroke-width='3'/><line x1='76' y1='44' x2='92' y2='44' stroke='${PAD}' stroke-width='3'/>`;
 if(cfg.kind==='ell')return `<line x1='24' y1='100' x2='80' y2='100' stroke='${PAD}' stroke-width='4'/><line x1='68' y1='100' x2='64' y2='34' stroke='${PAD}' stroke-width='3'/><ellipse cx='50' cy='90' rx='12' ry='5' fill='none' stroke='${PAD}' stroke-width='1.2' stroke-dasharray='2 2'/>`;
 if(cfg.kind==='bike')return `<line x1='30' y1='100' x2='80' y2='100' stroke='${PAD}' stroke-width='4'/><line x1='38' y1='66' x2='54' y2='88' stroke='${PAD}' stroke-width='3'/><line x1='54' y1='88' x2='68' y2='62' stroke='${PAD}' stroke-width='3'/><line x1='68' y1='62' x2='68' y2='46' stroke='${PAD}' stroke-width='3'/><line x1='32' y1='66' x2='46' y2='66' stroke='${PAD}' stroke-width='4'/><circle cx='54' cy='88' r='8' fill='none' stroke='${PAD}' stroke-width='1.2' stroke-dasharray='2 2'/>`;
 if(cfg.kind==='row')return `<line x1='20' y1='94' x2='90' y2='94' stroke='${PAD}' stroke-width='3'/><line x1='20' y1='100' x2='20' y2='94' stroke='${PAD}' stroke-width='3'/><line x1='90' y1='100' x2='90' y2='94' stroke='${PAD}' stroke-width='3'/><rect x='14' y='86' width='4' height='14' fill='${PAD}'/><line x1='14' y1='70' x2='10' y2='60' stroke='${PAD}' stroke-width='2'/>`;
 return '';
}
function render(id,e){
 const cfg=KIND[id],fr=[];for(let i=0;i<=NF;i++)fr.push(cfg.f(i/NF));
 const dur=cfg.dur;
 const A=(k,j)=>fr.map(f=>f1(f[k][j]));
 const capAnim=(p1,p2,r1,r2,fill,cls)=>{
  const ds=fr.map(f=>cap(f[p1],f[p2],r1,r2));
  return `<path fill='${fill}' class='${cls||''}' d='${ds[0]}'>${an('d',ds,dur)}</path>`
   +`<circle r='${r1}' fill='${fill}' class='${cls||''}' cx='${A(p1,0)[0]}' cy='${A(p1,1)[0]}'>${an('cx',A(p1,0),dur)}${an('cy',A(p1,1),dur)}</circle>`
   +`<circle r='${r2}' fill='${fill}' class='${cls||''}' cx='${A(p2,0)[0]}' cy='${A(p2,1)[0]}'>${an('cx',A(p2,0),dur)}${an('cy',A(p2,1),dur)}</circle>`;
 };
 const D='#1b202b',B='url(#gb)',M='url(#gm)';
 const far=capAnim('N','E2',4.4,3.5,D)+capAnim('E2','D2',3.5,2.6,D)+capAnim('P','K2',6.6,4.6,D)+capAnim('K2','F2',4.6,3.2,D)+capAnim('F2','T2',3,2.4,D);
 const near=capAnim('N','P',7.5,6,B)+capAnim('P','K',6.6,4.6,M,'mus')+capAnim('K','F',4.6,3.2,M,'mus')+capAnim('F','T',3,2.4,B)+capAnim('N','H',2.8,2.6,B);
 const head=`<ellipse rx='5.2' ry='6.4' fill='${B}' cx='${A('H',0)[0]}' cy='${A('H',1)[0]}'>${an('cx',A('H',0),dur)}${an('cy',A('H',1),dur)}</ellipse>`;
 const arms=capAnim('N','E',4.4,3.5,B)+capAnim('E','D',3.5,2.6,B);
 const hand=`<circle r='3.4' fill='${GOLD}' stroke='#1a1405' stroke-width='.8' cx='${A('D',0)[0]}' cy='${A('D',1)[0]}'>${an('cx',A('D',0),dur)}${an('cy',A('D',1),dur)}</circle>`;
 let extra='';
 if(cfg.kind==='row'){extra=`<circle r='3' fill='${GOLD}' cx='${A('D',0)[0]}' cy='${A('D',1)[0]}'>${an('cx',A('D',0),dur)}${an('cy',A('D',1),dur)}</circle>`+`<rect width='12' height='3' rx='1.5' fill='${PAD}' x='${f1(fr[0].P[0]-6)}' y='${f1(fr[0].P[1]+7)}'>${an('x',fr.map(f=>f1(f.P[0]-6)),dur)}</rect>`;}
 if(cfg.kind==='rope'){extra=`<ellipse cx='50' cy='54' rx='22' ry='46' fill='none' stroke='${GOLD}' stroke-width='1.4' stroke-dasharray='6 4'><animate attributeName='stroke-dashoffset' values='0;-20' dur='${dur}' repeatCount='indefinite'/></ellipse>`;}
 return `<svg viewBox='0 -14 100 118' class='anim'>${DEFS}<rect x='0' y='-14' width='100' height='118' fill='url(#bgs)'/><ellipse cx='50' cy='101' rx='36' ry='2.6' fill='rgba(0,0,0,.5)'/><line x1='6' y1='100' x2='94' y2='100' stroke='#6b5428' stroke-width='.8'/>${statics(id,cfg)}${far}${near}${head}${arms}${hand}${extra}</svg>`;
}
window.animSVG=function(p,e){
 try{if(e&&KIND[e.id])return render(e.id,e)}catch(x){}
 return OLD.apply(this,arguments);
};
window.FT_CARDIO={KIND:KIND,NF:NF};
})();
