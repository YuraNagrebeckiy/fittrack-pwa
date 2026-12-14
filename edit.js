'use strict';
/* Редактирование записанных тренировок: название, дата, длительность, подходы, упражнения. */
(function(){
if(typeof summaryV!=='function'||typeof S==='undefined'||typeof EX==='undefined')return;
const OLD=summaryV;
let draft=null,rid=null,box=null;
const toLocal=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours())+':'+pad(d.getMinutes())};
function ensure(){
 if(box)return box;
 box=document.createElement('div');box.id='editov';
 box.style.cssText='display:none;position:fixed;left:0;right:0;top:0;bottom:0;z-index:20;background:var(--bg);overflow:auto;-webkit-overflow-scrolling:touch;padding:0 14px calc(40px + env(safe-area-inset-bottom))';
 box.addEventListener('click',onClick);
 box.addEventListener('input',onInput);
 box.addEventListener('change',onInput);
 document.body.appendChild(box);
 return box;
}
function itemH(it,i){
 const e=EX[it.id];if(!e)return '';let b;
 if(it.sets){
  const sec=e.u==='sec';
  b=`<div class='sets'><div class='sh'><span>#</span><span>${sec?'—':'Вес, кг'}</span><span>${sec?'Секунды':'Повторы'}</span><span></span></div>`
   +it.sets.map((s,j)=>`<div class='sr'><span>${j+1}</span><input type='number' inputmode='decimal' value='${s.kg||''}' data-ec='kg' data-i='${i}' data-j='${j}' ${sec?'disabled':''}><input type='number' inputmode='numeric' value='${s.reps||''}' data-ec='rp' data-i='${i}' data-j='${j}'><button class='ok' data-ea='srm' data-i='${i}' data-j='${j}'>✕</button></div>`).join('')
   +`</div><div class='row'><button class='btn sm ghost' data-ea='sadd' data-i='${i}'>＋ подход</button></div>`;
 }else if(e.u==='min'){
  b=`<div class='row'><label class='f sm'><span>Минуты</span><input type='number' inputmode='numeric' value='${it.min||''}' data-ec='min' data-i='${i}'></label><label class='f sm'><span>Интенсивность</span><select data-ec='lv' data-i='${i}'>${['Лёгкая','Средняя','Высокая'].map((x,j)=>`<option value='${j+1}' ${(it.lvl||2)==j+1?'selected':''}>${x}</option>`).join('')}</select></label></div>`;
 }else b=`<div class='mut s'>Выполнено</div>`;
 return `<div class='card'><div class='eh'><b>${esc(e.n)}</b><button class='ic' data-ea='xrm' data-i='${i}'>🗑</button></div>${b}</div>`;
}
function paint(){
 const b=ensure(),d=draft;
 const opts=['s','c','w'].map(k=>`<optgroup label='${({s:'Силовые',c:'Кардио',w:'Разминка'})[k]}'>${EXS.filter(e=>e.k===k).map(e=>`<option value='${e.id}'>${esc(e.n)}</option>`).join('')}</optgroup>`).join('');
 b.innerHTML=`<div class='top'><div class='h'>Редактирование</div><div class='row' style='margin:0'><button class='btn sm ghost' data-ea='cancel'>Отмена</button><button class='btn sm' data-ea='save'>Сохранить</button></div></div>`
  +`<label class='f'><span>Название</span><input value='${esc(d.name)}' data-ec='name'></label>`
  +`<div class='row'><label class='f sm'><span>Дата и время начала</span><input type='datetime-local' value='${toLocal(d.ts)}' data-ec='dt'></label><label class='f sm'><span>Длительность, мин</span><input type='number' inputmode='numeric' value='${Math.round(d.dur)}' data-ec='dur'></label></div>`
  +`<h3>Упражнения</h3>`+d.items.map(itemH).join('')
  +`<div class='card'><label class='f'><span>Добавить упражнение</span><select id='edadd'>${opts}</select></label><button class='btn wide ghost' data-ea='xadd'>＋ Добавить</button></div>`
  +`<button class='btn wide' data-ea='save'>Сохранить изменения</button><button class='btn wide ghost' data-ea='cancel'>Отмена</button>`;
 b.style.display='block';document.body.style.overflow='hidden';
}
function open(id){
 const r=S.history.find(x=>x.id===id);if(!r)return;
 rid=id;draft={name:r.name,ts:r.ts,dur:r.dur,items:JSON.parse(JSON.stringify(r.items))};
 paint();ensure().scrollTop=0;
}
function close(){if(box)box.style.display='none';document.body.style.overflow='';draft=null;rid=null}
function save2(){
 const r=S.history.find(x=>x.id===rid);if(!r||!draft)return close();
 const items=draft.items.map(it=>{
  const e=EX[it.id];
  if(it.sets)return {id:it.id,sets:it.sets.map(x=>({kg:e.u==='sec'?0:(+x.kg||0),reps:+x.reps||0,done:true})).filter(x=>x.reps>0)};
  if(e.u==='min')return {id:it.id,min:+it.min||0,lvl:+it.lvl||2,done:+it.min>0};
  return {id:it.id,done:true};
 }).filter(it=>it.sets?it.sets.length>0:it.done);
 if(!items.length){alert('Добавьте хотя бы один подход или упражнение. Чтобы убрать тренировку целиком, используйте «Удалить тренировку».');return}
 const dur=Math.min(Math.max(+draft.dur||1,1),600),ts=draft.ts>0?draft.ts:r.ts;
 const v=items.reduce((a,it)=>a+(it.sets?it.sets.reduce((b,x)=>b+vol(EX[it.id],x),0):0),0);
 r.name=(draft.name||'').trim()||r.name;r.ts=ts;r.end=ts+dur*60000;r.dur=r1(dur);r.items=items;r.kcal=kcal(items,dur);r.vol=Math.round(v);r.sc=scores(items);
 save();close();
 try{document.dispatchEvent(new CustomEvent('ft-history-changed',{detail:{id:r.id}}))}catch(x){}
 render();
}
function onClick(ev){
 ev.stopPropagation();
 const t=ev.target.closest?ev.target.closest('[data-ea]'):null;if(!t||!draft)return;
 const a=t.dataset.ea,i=+t.dataset.i,j=+t.dataset.j;
 if(a==='cancel')return close();
 if(a==='save')return save2();
 if(a==='srm'){draft.items[i].sets.splice(j,1);return paint()}
 if(a==='sadd'){const s=draft.items[i].sets,l=s[s.length-1]||{kg:'',reps:''};s.push({kg:l.kg,reps:l.reps,done:true});return paint()}
 if(a==='xrm'){draft.items.splice(i,1);return paint()}
 if(a==='xadd'){
  const id=document.getElementById('edadd').value,e=EX[id];if(!e)return;
  draft.items.push(e.u==='chk'?{id:id,done:true}:e.u==='min'?{id:id,min:10,lvl:2,done:true}:{id:id,sets:[{kg:'',reps:'',done:true}]});
  return paint();
 }
}
function onInput(ev){
 ev.stopPropagation();
 const t=ev.target;if(!draft||!t.dataset||!t.dataset.ec)return;
 const c=t.dataset.ec,i=+t.dataset.i,j=+t.dataset.j,v=t.value;
 if(c==='name')draft.name=v;
 else if(c==='dt'){const x=new Date(v).getTime();if(x>0)draft.ts=x}
 else if(c==='dur')draft.dur=v;
 else if(c==='kg')draft.items[i].sets[j].kg=v;
 else if(c==='rp')draft.items[i].sets[j].reps=v;
 else if(c==='min')draft.items[i].min=v;
 else if(c==='lv')draft.items[i].lvl=+v;
}
document.addEventListener('click',function(ev){
 const t=ev.target.closest?ev.target.closest('[data-ea="open"]'):null;
 if(t&&!draft)open(t.dataset.id);
});
window.summaryV=function(id){
 const h=OLD.apply(this,arguments),r=S.history.find(x=>x.id===id);
 if(!r)return h;
 const btn=`<button class='btn wide ghost' data-ea='open' data-id='${esc(r.id)}'>✏️ Редактировать тренировку</button>`;
 const k=h.lastIndexOf("<button class='btn wide red'");
 return k>=0?h.slice(0,k)+btn+h.slice(k):h+btn;
};
window.FT_EDIT={open:open};
})();
