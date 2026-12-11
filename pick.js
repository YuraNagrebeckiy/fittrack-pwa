'use strict';
/* Выбор упражнения по группам мышц: фигурка человека (спереди и сзади), список групп, фильтр по инвентарю.
   Открывается вместо старого списка по кнопкам «＋ Добавить упражнение» (тренировка) и «＋ Упражнение» (конструктор). */
(function(){
if(typeof EXS==='undefined'||typeof MU==='undefined'||typeof EX==='undefined'||typeof mk!=='function')return;
const EQ=[['all','Всё',null],['bw','Свой вес',['Свой вес']],['band','Резинка / турник',['Турник/резинка']],['db','Гантели',['Гантели']],['bar','Штанга',['Штанга']],['mach','Тренажёр / блок',['Тренажёр','Блок']]];
const ORDER=['chest','back','shoulders','biceps','triceps','forearms','abs','quads','hams','glutes','calves'];
let P=null;
const cnt=g=>g==='_c'?EXS.filter(x=>x.k==='c').length:g==='_w'?EXS.filter(x=>x.k==='w').length:EXS.filter(x=>x.k==='s'&&x.m.indexOf(g)>=0).length;
function body(sel){
 const col=m=>m===sel?'#ef4444':'#64748b';
 const st=m=>m===sel?`stroke='#fff' stroke-width='1.5'`:`stroke='#0f172a' stroke-width='.6'`;
 const E=(m,cx,cy,rx,ry)=>`<ellipse data-m='${m}' fill='${col(m)}' ${st(m)} cx='${cx}' cy='${cy}' rx='${rx}' ry='${ry}' style='cursor:pointer'/>`;
 const base=`<g fill='#1e293b'><circle cx='50' cy='16' r='11'/><path d='M30 38Q50 30 70 38L76 74L68 112L32 112L24 74Z'/><path d='M33 112L49 112L47 200L36 200Z'/><path d='M51 112L67 112L64 200L53 200Z'/><path d='M26 40L16 70L10 104L18 106L28 76L32 48Z'/><path d='M74 40L84 70L90 104L82 106L72 76L68 48Z'/></g>`;
 const arms=E('shoulders',27,46,7,8)+E('shoulders',73,46,7,8)+E('forearms',15,92,4.5,11)+E('forearms',85,92,4.5,11)+E('calves',42,180,6,16)+E('calves',58,180,6,16);
 const fr=`<svg viewBox='0 0 100 205' style='width:46%;max-width:150px'>${base}${arms}${E('chest',41,58,10,9)}${E('chest',59,58,10,9)}${E('biceps',20,68,5,11)}${E('biceps',80,68,5,11)}<rect data-m='abs' fill='${col('abs')}' ${st('abs')} x='42' y='70' width='16' height='34' rx='6' style='cursor:pointer'/>${E('quads',41,140,9,26)}${E('quads',59,140,9,26)}</svg>`;
 const bk=`<svg viewBox='0 0 100 205' style='width:46%;max-width:150px'>${base}${arms}<path data-m='back' fill='${col('back')}' ${st('back')} d='M36 40Q50 34 64 40L66 76L58 94L42 94L34 76Z' style='cursor:pointer'/>${E('triceps',20,68,5,11)}${E('triceps',80,68,5,11)}${E('glutes',42,108,9,8)}${E('glutes',58,108,9,8)}${E('hams',41,142,9,24)}${E('hams',59,142,9,24)}</svg>`;
 return `<div style='display:flex;justify-content:center;gap:10px'>${fr}${bk}</div>`;
}
function rows(){
 const eq=EQ.find(x=>x[0]===P.f)||EQ[0],ok=x=>!eq[2]||eq[2].indexOf(x.eq)>=0;
 if(P.g==='_c')return {main:EXS.filter(x=>x.k==='c'&&ok(x)),aux:[]};
 if(P.g==='_w')return {main:EXS.filter(x=>x.k==='w'&&ok(x)),aux:[]};
 const s=EXS.filter(x=>x.k==='s'&&ok(x));
 return {main:s.filter(x=>x.m.indexOf(P.g)>=0).sort((a,b)=>(a.m[0]===P.g?0:1)-(b.m[0]===P.g?0:1)||String(a.n).localeCompare(String(b.n),'ru')),aux:s.filter(x=>x.m.indexOf(P.g)<0&&x.s.indexOf(P.g)>=0)};
}
const has=id=>P.mode==='s'&&S.session&&S.session.items.some(x=>x.id===id);
const card=x=>{
 const d=has(x.id);
 return `<div style='border:1px solid #334155;border-radius:12px;padding:9px 10px;margin:6px 0;background:#1e293b;display:flex;gap:8px;align-items:center'><div style='flex:1;min-width:0'><div style='font-weight:600'>${esc(x.n)}</div><div style='font-size:11px;color:#94a3b8'>${esc(x.eq)} · ${esc(x.m.map(m=>MU[m]).join(', '))}</div></div><button data-pk='add' data-id='${x.id}' ${d?'disabled':''} style='padding:6px 12px;border-radius:10px;border:0;background:${d?'#334155':'#2563eb'};color:#fff;white-space:nowrap'>${d?'✓ есть':'Добавить'}</button></div>`;
};
function chip(attr,val,label,on){
 return `<button data-pk='${attr}' data-${attr}='${val}' style='border-radius:999px;padding:5px 10px;margin:2px;border:1px solid #475569;background:${on?'#2563eb':'#1e293b'};color:#e2e8f0;font-size:12px'>${label}</button>`;
}
function draw(){
 if(!P)return;
 let el=document.getElementById('ftpick');
 if(!el){
  el=document.createElement('div');
  el.id='ftpick';
  el.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;z-index:10000;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center';
  document.body.appendChild(el);
  el.addEventListener('click',ev=>{
   if(ev.target===el){close();return;}
   const m=ev.target.closest?ev.target.closest('[data-m]'):null;
   if(m&&m.dataset.m){P.g=m.dataset.m;draw();return;}
   const b=ev.target.closest?ev.target.closest('[data-pk]'):null;
   if(!b)return;
   const a=b.dataset.pk;
   if(a==='x')close();
   else if(a==='g'){P.g=b.dataset.g;draw();}
   else if(a==='f'){P.f=b.dataset.f;draw();}
   else if(a==='add')add(b.dataset.id);
  });
 }
 const groups=ORDER.map(g=>chip('g',g,MU[g]+' '+cnt(g),P.g===g)).join('')+chip('g','_c','Кардио '+cnt('_c'),P.g==='_c')+(P.mode==='s'?chip('g','_w','Разминка '+cnt('_w'),P.g==='_w'):'');
 const f=EQ.map(x=>chip('f',x[0],x[1],P.f===x[0])).join('');
 const r=rows();
 const title=P.g==='_c'?'Кардио':P.g==='_w'?'Разминка':MU[P.g];
 const old=el.firstElementChild?el.firstElementChild.scrollTop:0;
 el.innerHTML=`<div style='width:100%;max-width:560px;max-height:90vh;overflow:auto;background:#0f172a;color:#e5e7eb;border-radius:18px 18px 0 0;padding:12px 14px calc(14px + env(safe-area-inset-bottom))'><div style='display:flex;justify-content:space-between;align-items:center'><b>Выбор упражнения${P.added?' · добавлено: '+P.added:''}</b><button data-pk='x' style='padding:6px 14px;border-radius:10px;border:0;background:#334155;color:#fff'>Готово</button></div><div style='font-size:12px;color:#94a3b8;margin:4px 0'>Нажми на мышцу на фигурке или выбери группу:</div>${body(P.g)}<div style='margin-top:6px'>${groups}</div><div style='font-size:12px;color:#94a3b8;margin:6px 0 2px'>Инвентарь:</div><div>${f}</div><h3 style='margin:10px 0 2px'>${title}</h3>${r.main.map(card).join('')||`<p style='color:#94a3b8'>Для этого инвентаря упражнений нет.</p>`}${r.aux.length?`<div style='font-size:12px;color:#94a3b8;margin:10px 0 2px'>Тоже нагружают эту группу (вспомогательно):</div>`+r.aux.map(card).join(''):''}</div>`;
 if(el.firstElementChild)el.firstElementChild.scrollTop=old;
}
function close(){const el=document.getElementById('ftpick');if(el)el.remove();P=null;}
function add(id){
 const e=EX[id];
 if(!e||!P)return;
 if(P.mode==='s'){
  if(!S.session)return;
  if(S.session.items.some(x=>x.id===id))return;
  S.session.items.push(e.k==='s'?mk(id,{sets:3}):(e.k==='c'?mk(id,{min:10,lvl:2}):mk(id,{min:5})));
  save();
 }else{
  const d=ui.B&&ui.B.days[P.day];
  if(!d)return;
  d.ex.push({id:id,sets:3,reps:e.u==='sec'?'30-60':'8-12'});
 }
 P.added++;
 render();
 draw();
}
document.addEventListener('click',e=>{
 const b=e.target&&e.target.closest?e.target.closest(`[data-a='addex'],[data-a='badd']`):null;
 if(!b)return;
 const bd=b.dataset.a==='badd';
 if(bd?!(ui.B&&ui.B.days):!S.session)return;
 e.stopImmediatePropagation();
 e.preventDefault();
 P={mode:bd?'b':'s',day:+b.dataset.i||0,g:'chest',f:'all',added:0};
 draw();
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
})();
