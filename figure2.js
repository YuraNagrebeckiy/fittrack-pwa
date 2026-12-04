(function(){
const sp=o=>Object.assign({},SE,o);
const RW={N:[50,44],H:[52,32],P:[44,70],K:[68,70],F:[68,94]},PD={N:[40,44],H:[38,32],P:[38,70],K:[64,70],F:[64,94]},LC={H:[36,32],N:[38,44],P:[40,70],K:[62,70]};
const seat=L=>L([33,80],[31,38],'pad',7)+L([32,75],[56,75],'pad',5);
const POSE={
chestmach:[sp({E:[40,58],D:[50,50]}),sp({E:[58,54],D:[76,50]}),({L,ST})=>seat(L)+L([30,62],'D','fu',2.4)+ST(4,36,10,60,6)+L([14,50],[30,62],'cb',1)],
pec:[sp({E:[36,56],D:[46,46]}),sp({E:[56,52],D:[70,46]}),({L,ST})=>seat(L)+L([62,20],'D','fu',2.4)+ST(4,36,10,60,6)],
rowmach:[Object.assign({},RW,{E:[66,54],D:[80,50]}),Object.assign({},RW,{E:[44,52],D:[62,50]}),({L,R,ST})=>R([56,36],5,24,'padr')+L([30,75],[60,75],'pad',5)+L([86,50],'D','cb',1)+ST(88,34,10,62,8)+L([74,100],[74,86],'fu',3)],
pulldown:[Object.assign({},PD,{E:[48,28],D:[56,10]}),Object.assign({},PD,{E:[40,60],D:[46,44]}),({L,C,ST})=>L([52,63],[72,63],'pad',5)+L([28,75],[56,75],'pad',5)+C([60,-10],3,'fu')+L([60,-10],'D','cb',1)+L([60,-10],[90,-10],'cb',1)+L([90,-10],[90,20],'cb',1)+ST(84,20,12,76,8)],
shpress:[sp({E:[38,60],D:[46,44]}),sp({E:[48,30],D:[48,13]}),({L,ST})=>seat(L)+L([30,40],'D','fu',2.2)+ST(4,36,10,60,6)],
legpress:[PAT.legpress[0],PAT.legpress[1],({L})=>L([6,94],[86,40],'fu',1.6)+L([8,72],[34,86],'pad',6)+L(['F',-3,-5],['F',3,5],'fu',3.2)],
legext:[sp({E:[48,60],D:[56,68]}),sp({F:[90,70],E:[48,60],D:[56,68]}),({L,C,ST})=>seat(L)+L([52,76],'F','fu',2)+C('F',3.4,'padc')+ST(4,36,10,60,6)],
legcurl:[Object.assign({},LC,{F:[84,72],E:[46,60],D:[54,66]}),Object.assign({},LC,{F:[56,94],E:[46,60],D:[54,66]}),({L,C,ST})=>seat(L)+L([44,64],[62,64],'pad',4)+C('F',3.4,'padc')+L([50,80],'F','fu',2)+ST(4,36,10,60,6)],
abduct:[sp({E:[48,60],D:[56,68]}),sp({K:[70,72],F:[70,94],E:[48,60],D:[56,68]}),({L,C,ST})=>seat(L)+C('K',4,'padc')+L([46,76],'K','fu',2)+ST(4,36,10,60,6)],
calf:[PAT.calf[0],PAT.calf[1],({R,L})=>R(['N',-9,-8],18,5,'padr')+R([44,98],22,4,'fu')+L([30,-10],[30,100],'fu',1.4)],
preacher:[sp({E:[56,56],D:[66,70]}),sp({E:[56,56],D:[52,38]}),({L,ST})=>seat(L)+L([50,46],[66,66],'pad',6)+ST(4,36,10,60,6)],
pushdown:[Object.assign({},PS,{E:[54,42],D:[64,30]}),Object.assign({},PS,{E:[54,42],D:[58,58]}),({L,C,ST})=>C([62,-10],3,'fu')+L([62,-10],'D','cb',1)+L([62,-10],[92,-10],'cb',1)+L([92,-10],[92,22],'cb',1)+ST(86,22,12,74,10)],
facepull:[Object.assign({},PS,{E:[64,30],D:[78,30]}),Object.assign({},PS,{E:[62,20],D:[52,12]}),({L,C,ST})=>C([92,20],3,'fu')+L([92,20],'D','cb',1)+ST(86,26,12,70,8)],
bench:[PAT.bench[0],PAT.bench[1],({L,R,PL})=>R([8,82],64,6,'fu')+L([20,50],[20,82],'fu',2)+PL('D',6)],
dbbench:[PAT.bench[0],PAT.bench[1],({L,R,PL})=>R([8,82],64,6,'fu')+PL('D',4)],
squat:[PAT.squat[0],PAT.squat[1],({L,PL})=>L([12,-6],[12,100],'fu',2)+L([12,24],[22,24],'fu',2)+PL(['N',0,-1],6)],
goblet:[PAT.squat[0],PAT.squat[1],({PL})=>PL('D',4)],
lunge:[PAT.lunge[0],PAT.lunge[1],({PL})=>PL('D',4)],
rdl:[PAT.hinge[0],PAT.hinge[1],({PL})=>PL('D',7)],
deadlift:[PAT.hinge[0],PAT.hinge[1],({PL})=>PL('D',8)],
bbrow:[PAT.bentrow[0],PAT.bentrow[1],({PL})=>PL('D',6)],
dbrow:[PAT.bentrow[0],PAT.bentrow[1],({PL})=>PL('D',4)],
curl:[PAT.curl[0],PAT.curl[1],({PL})=>PL('D',4)],
hammer:[PAT.curl[0],PAT.curl[1],({PL})=>PL('D',4)],
lateral:[PAT.lateral[0],PAT.lateral[1],({PL})=>PL('D',4)],
ohext:[PAT.ohext[0],PAT.ohext[1],({PL})=>PL('D',4)],
bandrow:[Object.assign({},PS,{E:[56,40],D:[68,44]}),Object.assign({},PS,{E:[42,42],D:[52,46]}),({L,C})=>C([94,46],3,'fu')+L([94,46],'D','cb',1)],
hyper:[{H:[74,82],N:[66,72],P:[40,58],K:[30,70],F:[20,82],E:[62,78],D:[56,74]},{H:[70,38],N:[62,44],P:[40,58],K:[30,70],F:[20,82],E:[56,52],D:[52,48]},({L,R})=>L([30,96],[64,58],'fu',2)+R([36,56],12,5,'padr')+R([14,80],8,4,'padr')],
treadmill:[PAT.run[0],PAT.run[1],()=>`<line class='belt' x1='10' y1='100' x2='80' y2='100' stroke-dasharray='5 5'><animate attributeName='stroke-dashoffset' values='0;-10' dur='.5s' repeatCount='indefinite'/></line><line class='fu' style='stroke-width:2.5' x1='88' y1='100' x2='88' y2='38'/><line class='fu' style='stroke-width:2.5' x1='88' y1='38' x2='72' y2='32'/>`],
elliptical:[PAT.run[0],PAT.run[1],({L})=>L(['F',-6,3],['F',8,3],'fu',3)+L([62,16],'D','fu',2.4)+L([14,100],[86,100],'fu',2.5)+L([88,100],[88,30],'fu',2.5)],
bike:[{H:[42,22],N:[42,34],P:[36,62],K:[54,72],F:[58,94],E:[54,44],D:[66,40]},{H:[42,22],N:[42,34],P:[36,62],K:[58,58],F:[58,76],E:[54,44],D:[66,40]},({L,C,R})=>R([28,62],16,4,'padr')+L([36,66],[30,100],'fu',2.5)+L([30,100],[74,100],'fu',2.5)+L([66,38],[66,60],'fu',2.5)+L([66,60],[62,86],'fu',2)+C([58,85],10,'ring')+C('F',2.6,'padc')],
rower:[{H:[54,50],N:[50,60],P:[46,86],K:[64,70],F:[70,88],E:[66,62],D:[78,66]},{H:[8,54],N:[14,62],P:[22,86],K:[44,86],F:[66,88],E:[30,70],D:[42,66]},({L,C,R})=>L([0,92],[76,92],'fu',2)+R(['P',-7,1],14,3,'padr')+L([70,76],[72,96],'fu',3)+C([90,82],12,'ring')+L('D',[78,82],'cb',1)]
};
const COLS={torso:['chest','back','abs'],thigh:['quads','hams','glutes'],shin:['calves'],uarm:['biceps','triceps','shoulders'],farm:['forearms']};
const SEGS={torso:['N','P',7.5,6],thigh:['P','K',6.6,4.6],shin:['K','F',4.6,3.2],foot:['F','T',3,2.4],uarm:['N','E',4.4,3.5],farm:['E','D',3.5,2.6],neck:['N','H',2.8,2.6]};
const f1=n=>Math.round(n*10)/10;
const cap=(a,b,r1,r2)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;return 'M'+f1(a[0]+nx*r1)+' '+f1(a[1]+ny*r1)+'L'+f1(b[0]+nx*r2)+' '+f1(b[1]+ny*r2)+'L'+f1(b[0]-nx*r2)+' '+f1(b[1]-ny*r2)+'L'+f1(a[0]-nx*r1)+' '+f1(a[1]-ny*r1)+'Z'};
const an=(at,a,b)=>`<animate attributeName='${at}' values='${a};${b};${a}' keyTimes='0;0.5;1' calcMode='spline' keySplines='.45 0 .55 1;.45 0 .55 1' dur='3s' repeatCount='indefinite'/>`;
const A2=(at,a,b)=>a===b?'':an(at,a,b);
const lev=(s,e)=>{const k=COLS[s];if(!e||!k)return 0;if(e.m.some(m=>k.includes(m)))return 2;if(e.s.some(m=>k.includes(m)))return 1;return 0};
window.animSVG=function(p,e){
const id=e&&e.id,S0=POSE[id],pt=PAT[p]||PAT.curl,fl=(S0&&S0[3])||pt[3]||100;
const A=Object.assign({},S0?S0[0]:pt[0]),B=Object.assign({},S0?S0[1]:pt[1]);[A,B].forEach(o=>{o.T=[o.F[0]+6,o.F[1]]});
const key=k=>{if(typeof k==='string')return [A[k],B[k]];if(typeof k[0]==='string')return [[A[k[0]][0]+k[1],A[k[0]][1]+k[2]],[B[k[0]][0]+k[1],B[k[0]][1]+k[2]]];return [k,k]};
const L=(a,b,c,w)=>{const p1=key(a),q=key(b);return `<line class='${c}' style='stroke-width:${w||2}' x1='${p1[0][0]}' y1='${p1[0][1]}' x2='${q[0][0]}' y2='${q[0][1]}'>${A2('x1',p1[0][0],p1[1][0])}${A2('y1',p1[0][1],p1[1][1])}${A2('x2',q[0][0],q[1][0])}${A2('y2',q[0][1],q[1][1])}</line>`};
const C=(k,r,c)=>{const q=key(k);return `<circle class='${c}' r='${r}' cx='${q[0][0]}' cy='${q[0][1]}'>${A2('cx',q[0][0],q[1][0])}${A2('cy',q[0][1],q[1][1])}</circle>`};
const R=(k,w,hh,c)=>{const q=key(k);return `<rect class='${c}' rx='1.5' width='${w}' height='${hh}' x='${q[0][0]}' y='${q[0][1]}'>${A2('x',q[0][0],q[1][0])}${A2('y',q[0][1],q[1][1])}</rect>`};
const ST=(x,y,w,h,lift)=>{let s=`<rect class='fu' x='${x}' y='${y}' width='${w}' height='${h}' rx='2'/>`;for(let i=1;i<7;i++)s+=`<line class='pl' x1='${x+1}' x2='${x+w-1}' y1='${y+i*h/7}' y2='${y+i*h/7}'/>`;return s+`<rect class='sel' x='${x+1}' y='${y+h/2}' width='${w-2}' height='${h/7-1}'>${an('y',y+h/2,y+h/2-lift)}</rect>`};
const front=[];const PL=(k,r)=>{front.push(C(k,r,'plate'));return ''};
const deco=S0?S0[2]({L,C,R,ST,PL}):(pt[2]||'');
const sh=(q,dx)=>[q[0]+dx,q[1]];
const draw=(s,dx,fill,cls)=>{const g=SEGS[s],a1=sh(A[g[0]],dx),a2=sh(A[g[1]],dx),b1=sh(B[g[0]],dx),b2=sh(B[g[1]],dx),d1=cap(a1,a2,g[2],g[3]),d2=cap(b1,b2,g[2],g[3]);const cc=(q,r,qb)=>`<circle r='${r}' fill='${fill}' class='${cls}' cx='${q[0]}' cy='${q[1]}'>${an('cx',q[0],qb[0])}${an('cy',q[1],qb[1])}</circle>`;return `<path fill='${fill}' class='${cls}' d='${d1}'>${an('d',d1,d2)}</path>`+cc(a1,g[2],b1)+cc(a2,g[3],b2)};
const near=s=>{const l=lev(s,e);return draw(s,0,l===2?'url(#gm)':l===1?'url(#gs)':'url(#gb)',l===2?'mus':'')};
const far=s=>draw(s,s==='uarm'||s==='farm'?-3:3,'var(--far)','');
const H=`<ellipse rx='5.2' ry='6.4' fill='url(#gb)' cx='${A.H[0]}' cy='${A.H[1]}'>${an('cx',A.H[0],B.H[0])}${an('cy',A.H[1],B.H[1])}</ellipse>`;
const hand=`<circle r='3' fill='#d4af6a' stroke='#1a1405' stroke-width='.8' cx='${A.D[0]}' cy='${A.D[1]}'>${an('cx',A.D[0],B.D[0])}${an('cy',A.D[1],B.D[1])}</circle>`;
const defs=`<defs><linearGradient id='gb' x1='0' y1='0' x2='1' y2='1'><stop offset='0' style='stop-color:var(--f1)'/><stop offset='1' style='stop-color:var(--f2)'/></linearGradient><linearGradient id='gm' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f8e6ae'/><stop offset='1' stop-color='#c58a2a'/></linearGradient><linearGradient id='gs' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#d6bf86'/><stop offset='1' stop-color='#8a7547'/></linearGradient><radialGradient id='bgs' cx='.5' cy='.35' r='.85'><stop offset='0' style='stop-color:var(--bg1)'/><stop offset='1' style='stop-color:var(--bg2)'/></radialGradient></defs>`;
return `<svg viewBox='0 -14 100 118' class='anim'>${defs}<rect x='0' y='-14' width='100' height='118' fill='url(#bgs)'/><ellipse cx='50' cy='${fl+1}' rx='36' ry='2.6' fill='rgba(0,0,0,.28)'/><line x1='4' y1='${fl}' x2='96' y2='${fl}' style='stroke:var(--flr);stroke-width:.8'/>${deco}${far('uarm')}${far('farm')}${far('thigh')}${far('shin')}${far('foot')}${near('torso')}${near('thigh')}${near('shin')}${near('foot')}${near('neck')}${H}${near('uarm')}${near('farm')}${front.join('')}${hand}</svg>`};
window.exInfo=function(e){const st=(e.st||[]).map(s=>`<li>${esc(s)}</li>`).join('');return `<div class='info'>${animSVG(e.p,e)}<div class='mn'>${esc(e.mn||e.eq)}</div>${e.su?`<h4>Настройка</h4><p>${esc(e.su)}</p>`:`<p>${esc(e.tip)}</p>`}${st?`<h4>Выполнение</h4><ol>${st}</ol>`:''}${e.br?`<h4>Дыхание и темп</h4><p>${esc(e.br)} Темп: 2 сек вверх, 2–3 сек вниз, без рывков.</p>`:''}<h4>Частые ошибки</h4><p class='warn'>⚠️ ${esc(e.err)}</p>${e.sf?`<h4>Безопасность</h4><p>${esc(e.sf)}</p>`:''}<p class='mut s'>Основные мышцы: ${e.m.map(m=>MU[m]).join(', ')||'—'}. Вспомогательные: ${e.s.map(m=>MU[m]).join(', ')||'—'}. Подбирай вес так, чтобы в запасе оставались 2 повтора. При острой боли, головокружении или онемении остановись.</p></div>`};
const _sd=A_sd();
function A_sd(){return A.sd}
A.sd=function(t){_sd(t);const it=S.session.items[+t.dataset.i],s=it.sets[+t.dataset.j],e=EX[it.id];if(s&&s.done){const heavy=['squat','deadlift','bench','rdl','legpress','bbrow'].includes(e.id);ui.rest=Date.now()+(heavy?150:ACC.includes(e.id)?60:90)*1000}};
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('ft_theme',t)}catch(x){}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#f4efe6':'#0a0c10';const i=document.getElementById('thi');if(i)i.textContent=t==='light'?'🌙':'☀️'}
A.theme=function(){setTheme(document.documentElement.dataset.theme==='light'?'dark':'light')};
const tb=document.getElementById('tabs');if(tb&&!document.getElementById('thi')){const b=document.createElement('button');b.setAttribute('data-a','theme');b.innerHTML=`<b id='thi'></b>Тема`;tb.appendChild(b)}
setTheme(document.documentElement.dataset.theme||'dark');
render();
})();
