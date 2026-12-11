'use strict';
/* Кнопка «Нет этого упражнения или тренажёра»: подбор замены по мышцам, движению и инвентарю. Замена действует в текущей тренировке. */
(function(){
if(typeof itemV!=='function'||typeof EX==='undefined'||typeof EXS==='undefined')return;
const GR=[['all','Все',null],['bw','Свой вес',['Свой вес']],['band','Резинка / турник',['Турник/резинка']],['db','Гантели',['Гантели']],['bar','Штанга',['Штанга']],['mach','Тренажёр / блок',['Тренажёр','Блок']]];
const HINT={
'bench>pushup':'Руки: ладони чуть шире плеч, строго под линией груди, пальцы вперёд, локти под 45° к корпусу (не в стороны). Корпус прямой. Тяжело: отжимайся от скамьи или с колен; лёгко: ноги на возвышении.',
'bench>kneepushup':'Ладони чуть шире плеч под грудью, локти под 45°, тело одной линией от колен до плеч.',
'bench>declpushup':'Ладони под плечами или чуть шире, локти под 45°, ноги на скамье: нагрузка уходит на верх груди и плечи.',
'bench>dbbench':'Гантели над грудью, локти под 45°, опускай до растяжения груди. Амплитуда шире, вес меньше.',
'bench>bandpress':'Резинка за спиной на уровне груди, руки на ширине груди, жми вперёд без замка в локтях.',
'bench>chestmach':'Рукоятки на уровне середины груди, лопатки сведены, жми вперёд без замка.',
'squat>goblet':'Гантель у груди, локти внутри колен, садись до параллели, спина прямая.',
'squat>legpress':'Стопы на ширине плеч, опускай до угла 90° в коленях, пятки не отрывай.',
'squat>bwsquat':'Стопы на ширине плеч, руки перед собой, таз назад и вниз, колени по линии носков.',
'squat>smithsquat':'Стопы чуть впереди грифа, спина прямая, упоры на уровне нижней точки.',
'squat>bulgarian':'Задняя нога на скамье, корпус прямо, переднее колено над стопой.',
'deadlift>rdl':'Румынская тяга: лёгкий сгиб в коленях, таз назад, штанга по ногам, спина ровная.',
'deadlift>dbrdl':'Гантели скользят по ногам, таз назад, спина ровная.',
'deadlift>hyper':'Валик под тазом, корпус опускай ровно, поднимайся до прямой линии.',
'pullup>pulldown':'Хват чуть шире плеч, тяни локти вниз к рёбрам, лопатки вместе, корпус слегка назад.',
'pullup>bandpulldown':'Закрепи резинку сверху, тяни локти вниз и назад, как в подтягиваниях.',
'pullup>invrow':'Лёжа под низкой перекладиной, тело прямое, тяни грудь к перекладине.',
'shpress>dbpress':'Гантели на уровне ушей, жми вверх по дуге, локти чуть впереди корпуса.',
'shpress>pikepushup':'Таз высоко, руки на ширине плеч, голова между рук, опускай голову к полу.'
};
let cur=null;
const oItem=itemV;
itemV=function(it,i){
 let h=oItem.apply(this,arguments);
 try{
  const e=EX[it.id];
  if(e&&e.k==='s'&&typeof h==='string')h=h.replace(/<\/div>$/,"<button class='btn sm ghost' data-a='alt' data-i='"+i+"' style='margin-top:8px'>Нет этого упражнения или тренажёра</button></div>");
 }catch(x){}
 return h;
};
function list(id){
 const e=EX[id],pm=e.m[0],used=new Set((S.session?S.session.items:[]).map(x=>x.id));
 return EXS.filter(x=>x.k==='s'&&x.id!==id&&!used.has(x.id)&&x.m.length&&(x.m.indexOf(pm)>=0))
  .map(x=>({x:x,sc:(x.p===e.p?3:0)+(x.m[0]===pm?2:0)+x.m.filter(m=>e.m.indexOf(m)>=0).length+x.s.filter(m=>e.s.indexOf(m)>=0).length*0.5+(x.u===e.u?1:0)}))
  .sort((a,b)=>b.sc-a.sc);
}
const hint=(from,x)=>HINT[from+'>'+x.id]||String(x.tip||'').split('. ')[0]+'.';
function sheet(){
 let el=document.getElementById('ftalt');
 if(!el){
  el=document.createElement('div');
  el.id='ftalt';
  el.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;z-index:10000;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center';
  document.body.appendChild(el);
  el.addEventListener('click',ev=>{
   if(ev.target===el){close();return;}
   const b=ev.target.closest?ev.target.closest('[data-alt]'):null;
   if(!b)return;
   const a=b.dataset.alt;
   if(a==='x')close();
   else if(a==='f'){cur.f=b.dataset.f;draw();}
   else if(a==='pick')pick(b.dataset.id);
  });
 }
 return el;
}
function close(){const el=document.getElementById('ftalt');if(el)el.remove();cur=null;}
function draw(){
 if(!cur||!S.session)return;
 const it=S.session.items[cur.i];
 if(!it){close();return;}
 const e=EX[it.id],g=GR.find(x=>x[0]===cur.f)||GR[0];
 let L=list(it.id);
 if(g[2])L=L.filter(o=>g[2].indexOf(o.x.eq)>=0);
 const chips=GR.map(x=>"<button data-alt='f' data-f='"+x[0]+"' style='border-radius:999px;padding:5px 10px;margin:2px;border:1px solid #475569;background:"+(x[0]===cur.f?'#2563eb':'#1e293b')+";color:#e2e8f0;font-size:12px'>"+x[1]+"</button>").join('');
 const cards=L.slice(0,12).map(o=>"<div style='border:1px solid #334155;border-radius:12px;padding:10px;margin:8px 0;background:#1e293b'><div style='display:flex;justify-content:space-between;gap:8px'><b>"+esc(o.x.n)+"</b><span style='font-size:11px;color:#94a3b8;white-space:nowrap'>"+esc(o.x.eq)+"</span></div><div style='font-size:12px;color:#94a3b8;margin:4px 0'>"+esc(o.x.m.map(m=>MU[m]).join(', '))+"</div><div style='font-size:13px;margin:4px 0'>"+esc(hint(it.id,o.x))+"</div><button data-alt='pick' data-id='"+o.x.id+"' style='padding:6px 14px;border-radius:10px;border:0;background:#2563eb;color:#fff'>Заменить</button></div>").join('');
 sheet().innerHTML="<div style='width:100%;max-width:560px;max-height:85vh;overflow:auto;background:#0f172a;color:#e5e7eb;border-radius:18px 18px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom))'><div style='display:flex;justify-content:space-between;align-items:center'><b>Замена: "+esc(e.n)+"</b><button data-alt='x' style='border:0;background:transparent;color:#e5e7eb;font-size:20px'>✕</button></div><div style='font-size:12px;color:#94a3b8;margin:4px 0'>Работают те же мышцы: "+esc(e.m.map(m=>MU[m]).join(', '))+". Выбери, что у тебя есть:</div><div>"+chips+"</div>"+(cards||"<p style='color:#94a3b8'>Для этого инвентаря аналогов нет. Выбери другой фильтр.</p>")+"</div>";
}
function pick(id){
 const it=S.session&&S.session.items[cur.i];
 if(!it){close();return;}
 const done=it.sets?it.sets.filter(s=>s.done).length:0;
 if(done&&!confirm('В этом упражнении уже отмечено подходов: '+done+'. Они пропадут при замене. Заменить?'))return;
 S.session.items[cur.i]=mk(id,{sets:it.sets?it.sets.length:3,reps:it.reps});
 const i=cur.i;
 close();
 save();
 render();
}
document.addEventListener('click',e=>{
 const b=e.target&&e.target.closest?e.target.closest("[data-a='alt']"):null;
 if(!b)return;
 e.stopImmediatePropagation();
 e.preventDefault();
 cur={i:+b.dataset.i,f:'all'};
 draw();
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
try{if(S&&S.session)render();}catch(e){}
})();
