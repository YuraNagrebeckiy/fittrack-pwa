'use strict';
/* Широкая постановка ног (вид спереди и сверху) и сгибание Зоттмана (разворот кисти). */
(function(){
if(typeof window.animSVG!=='function')return;
const PREV=window.animSVG;
const f1=n=>Math.round(n*10)/10;
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const GOLD='#d4af6a',PADC='#3a4256';
function ik(a,b,l1,l2,pv){
 let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.001;const mx=l1+l2-.05,mn=Math.abs(l1-l2)+.05;
 if(d>mx){dx*=mx/d;dy*=mx/d;d=mx;}else if(d<mn){dx*=mn/d;dy*=mn/d;d=mn;}
 const x=(d*d+l1*l1-l2*l2)/(2*d),h=Math.sqrt(Math.max(l1*l1-x*x,0)),ux=dx/d,uy=dy/d;
 const c1=[a[0]+ux*x-uy*h,a[1]+uy*x+ux*h],c2=[a[0]+ux*x+uy*h,a[1]+uy*x-ux*h];
 const s=v=>(v[0]-a[0])*pv[0]+(v[1]-a[1])*pv[1];
 return [s(c1)>=s(c2)?c1:c2,[a[0]+dx,a[1]+dy]];
}
const cap=(a,b,r1,r2)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;return 'M'+f1(a[0]+nx*r1)+' '+f1(a[1]+ny*r1)+'L'+f1(b[0]+nx*r2)+' '+f1(b[1]+ny*r2)+'L'+f1(b[0]-nx*r2)+' '+f1(b[1]-ny*r2)+'L'+f1(a[0]-nx*r1)+' '+f1(a[1]-ny*r1)+'Z'};
const TS=[0,0.25,0.5,0.75,1,1,0.75,0.5,0.25,0];
const KT='0;0.11;0.22;0.33;0.45;0.55;0.66;0.77;0.88;1';
const anL=(at,vals)=>`<animate attributeName='${at}' values='${vals.join(';')}' keyTimes='${KT}' dur='3.2s' repeatCount='indefinite'/>`;
const DEFS=`<defs><linearGradient id='gb' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#5b6479'/><stop offset='1' stop-color='#262b38'/></linearGradient><linearGradient id='gm' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f8e6ae'/><stop offset='1' stop-color='#c58a2a'/></linearGradient><linearGradient id='gs' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#9c8556'/><stop offset='1' stop-color='#4d4330'/></linearGradient><radialGradient id='bgs' cx='.5' cy='.35' r='.85'><stop offset='0' stop-color='#232018'/><stop offset='1' stop-color='#0b0d12'/></radialGradient></defs>`;
const legFill=e=>{const m=(e&&e.m)||[],s=(e&&e.s)||[];return m.some(x=>x==='quads'||x==='glutes'||x==='adduct')?'url(#gm)':(m.concat(s).some(x=>x==='hams'||x==='adduct'||x==='quads'||x==='glutes')?'url(#gs)':'url(#gb)')};
const frag=(fr,k,r,fill)=>`<circle r='${r}' fill='${fill}' cx='${fr[0][k][0]}' cy='${fr[0][k][1]}'>${anL('cx',fr.map(f=>f1(f[k][0])))}${anL('cy',fr.map(f=>f1(f[k][1])))}</circle>`;
const seg=(fr,a,b,r1,r2,fill)=>{const ds=fr.map(f=>cap(f[a],f[b],r1,r2));return `<path fill='${fill}' d='${ds[0]}'>${anL('d',ds)}</path>`+frag(fr,a,r1,fill)+frag(fr,b,r2,fill)};
const wrap=(inner,label)=>`<svg viewBox='0 -14 100 118' class='anim'>${DEFS}<rect x='0' y='-14' width='100' height='118' fill='url(#bgs)'/><line x1='6' y1='100' x2='94' y2='100' stroke='#6b5428' stroke-width='.8'/>${inner}<text x='50' y='-6' text-anchor='middle' font-size='5' fill='#8b8574'>${label}</text></svg>`;
/* Приседания с широкой постановкой: вид спереди */
function squatWide(e){
 const fr=TS.map(u=>{
  const t=ease(u),hy=lerp(58,78,t),sy=hy-lerp(30,26,t);
  const hl=[43,hy],hr=[57,hy],al=[27,97],ar=[73,97];
  const kl=ik(hl,al,22,22,[-1,.2]),kr=ik(hr,ar,22,22,[1,.2]);
  const sl=[38,sy],sr=[62,sy],gl=[30,sy-1],gr=[70,sy-1];
  const el=ik(sl,gl,18,20,[-1,1]),er=ik(sr,gr,18,20,[1,1]);
  return {hl:hl,hr:hr,kl:kl[0],kr:kr[0],al:kl[1],ar:kr[1],tl:[kl[1][0]-7,98.5],tr:[kr[1][0]+7,98.5],sl:sl,sr:sr,el:el[0],er:er[0],gl:gl,gr:gr,hd:[50,sy-11],nk:[50,sy-4],b1:[14,sy-1],b2:[86,sy-1]};
 });
 const lf=legFill(e);
 let s='';
 s+=seg(fr,'hl','kl',6.6,4.8,lf)+seg(fr,'kl','al',4.8,3.2,'url(#gb)')+seg(fr,'al','tl',3,2.4,'url(#gb)');
 s+=seg(fr,'hr','kr',6.6,4.8,lf)+seg(fr,'kr','ar',4.8,3.2,'url(#gb)')+seg(fr,'ar','tr',3,2.4,'url(#gb)');
 const torso=fr.map(f=>`M${f.sl[0]} ${f.sl[1]}L${f.sr[0]} ${f.sr[1]}L${f.hr[0]+1} ${f.hr[1]}L${f.hl[0]-1} ${f.hl[1]}Z`);
 s+=`<path fill='url(#gb)' d='${torso[0]}'>${anL('d',torso)}</path>`;
 s+=seg(fr,'sl','el',4.2,3.4,'url(#gb)')+seg(fr,'el','gl',3.4,2.6,'url(#gb)')+seg(fr,'sr','er',4.2,3.4,'url(#gb)')+seg(fr,'er','gr',3.4,2.6,'url(#gb)');
 s+=seg(fr,'nk','hd',2.8,2.6,'url(#gb)')+`<ellipse rx='6' ry='7' fill='url(#gb)' cx='${fr[0].hd[0]}' cy='${fr[0].hd[1]}'>${anL('cy',fr.map(f=>f1(f.hd[1])))}</ellipse>`;
 s+=`<line stroke='${GOLD}' stroke-width='2.6' stroke-linecap='round' x1='14' x2='86' y1='${f1(fr[0].b1[1])}' y2='${f1(fr[0].b1[1])}'>${anL('y1',fr.map(f=>f1(f.b1[1])))}${anL('y2',fr.map(f=>f1(f.b1[1])))}</line>`;
 s+=`<rect x='10' width='4' height='16' rx='1' fill='${PADC}' y='${f1(fr[0].b1[1]-8)}'>${anL('y',fr.map(f=>f1(f.b1[1]-8)))}</rect><rect x='86' width='4' height='16' rx='1' fill='${PADC}' y='${f1(fr[0].b1[1]-8)}'>${anL('y',fr.map(f=>f1(f.b1[1]-8)))}</rect>`;
 const guide=`<line x1='20' y1='98' x2='20' y2='62' stroke='${GOLD}' stroke-opacity='.45' stroke-width='.9' stroke-dasharray='2 2'/><line x1='80' y1='98' x2='80' y2='62' stroke='${GOLD}' stroke-opacity='.45' stroke-width='.9' stroke-dasharray='2 2'/>`;
 return wrap(guide+s,'\u0412\u0438\u0434 \u0441\u043f\u0435\u0440\u0435\u0434\u0438');
}
/* Жим ногами с широкой постановкой: вид сверху */
function pressWide(e){
 const fr=TS.map(u=>{
  const t=ease(u),ftY=lerp(64,49,t);
  const hl=[43,88],hr=[57,88],al=[28,ftY],ar=[72,ftY];
  const kl=ik(hl,al,22,22,[-.4,1]),kr=ik(hr,ar,22,22,[.4,1]);
  return {hl:hl,hr:hr,kl:kl[0],kr:kr[0],al:kl[1],ar:kr[1],tl:[kl[1][0]-4,kl[1][1]-7],tr:[kr[1][0]+4,kr[1][1]-7],py:ftY};
 });
 const lf=legFill(e);
 let s=`<rect x='34' y='84' width='32' height='22' rx='5' fill='${PADC}' fill-opacity='.55'/><rect x='38' y='88' width='24' height='18' rx='6' fill='url(#gb)'/>`;
 s+=seg(fr,'hl','kl',6.6,4.8,lf)+seg(fr,'kl','al',4.8,3.2,'url(#gb)')+seg(fr,'al','tl',3,2.4,'url(#gb)');
 s+=seg(fr,'hr','kr',6.6,4.8,lf)+seg(fr,'kr','ar',4.8,3.2,'url(#gb)')+seg(fr,'ar','tr',3,2.4,'url(#gb)');
 const plat=`<rect x='8' width='84' height='5' rx='2' fill='${PADC}' y='${f1(fr[0].py-10)}'>${anL('y',fr.map(f=>f1(f.py-10)))}</rect>`;
 const gl=`<line stroke='${GOLD}' stroke-opacity='.5' stroke-width='.9' stroke-dasharray='2 2' x1='${f1(fr[0].tl[0])}' y1='${f1(fr[0].tl[1])}' x2='${f1(fr[0].tl[0]-14)}' y2='${f1(fr[0].tl[1]+40)}'>${anL('x1',fr.map(f=>f1(f.tl[0])))}${anL('y1',fr.map(f=>f1(f.tl[1])))}${anL('x2',fr.map(f=>f1(f.tl[0]-14)))}${anL('y2',fr.map(f=>f1(f.tl[1]+40)))}</line>`
  +`<line stroke='${GOLD}' stroke-opacity='.5' stroke-width='.9' stroke-dasharray='2 2' x1='${f1(fr[0].tr[0])}' y1='${f1(fr[0].tr[1])}' x2='${f1(fr[0].tr[0]+14)}' y2='${f1(fr[0].tr[1]+40)}'>${anL('x1',fr.map(f=>f1(f.tr[0])))}${anL('y1',fr.map(f=>f1(f.tr[1])))}${anL('x2',fr.map(f=>f1(f.tr[0]+14)))}${anL('y2',fr.map(f=>f1(f.tr[1]+40)))}</line>`;
 return wrap(plat+gl+s,'\u0412\u0438\u0434 \u0441\u0432\u0435\u0440\u0445\u0443');
}
/* Сгибание Зоттмана: значок разворота кисти */
function zottmanOverlay(){
 const rot=[0,0,0,0,0,180,180,180,180,360];
 const arrow=`<g transform='translate(82 14)'><circle r='10' fill='#14161d' stroke='${GOLD}' stroke-width='.8'/><g><path d='M0 -7L4 -1L1.2 -1L1.2 6L-1.2 6L-1.2 -1L-4 -1Z' fill='${GOLD}'/><animateTransform attributeName='transform' type='rotate' values='${rot.join(';')}' keyTimes='${KT}' dur='3.2s' repeatCount='indefinite'/></g></g>`;
 const lab=(txt,vals)=>`<text x='82' y='33' text-anchor='middle' font-size='4.6' fill='${GOLD}' opacity='${vals[0]}'>${txt}<animate attributeName='opacity' values='${vals.join(';')}' keyTimes='${KT}' dur='3.2s' repeatCount='indefinite'/></text>`;
 return arrow+lab('\u0434\u043b\u0430\u043d\u044c \u0432\u0432\u0435\u0440\u0445',[1,1,1,1,1,0,0,0,0,1])+lab('\u0434\u043b\u0430\u043d\u044c \u0432\u043d\u0438\u0437',[0,0,0,0,0,1,1,1,1,0]);
}
window.animSVG=function(p,e){
 try{
  if(e&&e.id==='squatwide')return squatWide(e);
  if(e&&e.id==='legpresswide')return pressWide(e);
  if(e&&e.id==='zottman'){
   const s=PREV.apply(this,arguments);
   const i=s.lastIndexOf('</svg>');
   if(i>0)return s.slice(0,i)+zottmanOverlay()+s.slice(i);
   return s;
  }
 }catch(x){}
 return PREV.apply(this,arguments);
};
window.FT_ANIM10={ik:ik};
})();
