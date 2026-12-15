'use strict';
/* Синхронизация истории тренировок с Google Таблицей через Apps Script. Ничего не удаляет без явного удаления тренировки. */
(function(){
if(typeof S==='undefined'||typeof EX==='undefined')return;
const C=()=>{if(!S.sync)S.sync={url:'',key:'',last:0,known:{},del:{}};if(!S.sync.known)S.sync.known={};if(!S.sync.del)S.sync.del={};return S.sync};
const base=r=>r.u||r.end||r.ts||0;
const hm=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())};
let busy=false,retryAt=0,sig='?',msg='',pend=new Set();
const signature=()=>S.history.map(r=>r.id+':'+base(r)).join('|');
function paint(m){if(m!=null)msg=m;const el=document.getElementById('ftsy-st');if(el)el.textContent=msg}
async function run(manual){
 const c=C();if(!c.url||!c.key||busy)return;
 if(!manual&&Date.now()<retryAt)return;
 busy=true;paint('⏳ Синхронизация…');
 try{
  S.history.forEach(r=>{if(!r.u)r.u=base(r)});
  pend.forEach(id=>{if(!S.history.some(r=>r.id===id)){c.del[id]=Date.now();pend.delete(id)}});
  const recs=S.history.filter(r=>!(c.known[r.id]>=r.u)).map(r=>Object.assign({},r,{d:fmtDate(r.ts),items:r.items.map(it=>Object.assign({n:EX[it.id]?EX[it.id].n:it.id},it))}));
  const res=await fetch(c.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({token:c.key,action:'sync',records:recs,deleted:c.del}),redirect:'follow'});
  let j;try{j=await res.json()}catch(e){throw new Error('bad')}
  if(!j||!j.ok)throw new Error(j&&j.error==='auth'?'auth':'srv');
  let ch=0;
  (j.records||[]).forEach(rm=>{
   const i=S.history.findIndex(r=>r.id===rm.id);
   const ru=+rm.u||0;
   if(i>=0&&ru<=base(S.history[i]))return;
   delete rm.d;rm.items=(rm.items||[]).map(it=>{const x=Object.assign({},it);delete x.n;return x});
   if(i>=0)S.history[i]=rm;else S.history.push(rm);
   ch++;
  });
  const dl=j.deleted||{};
  Object.keys(dl).forEach(id=>{
   c.del[id]=Math.max(+c.del[id]||0,+dl[id]||0);
   const i=S.history.findIndex(r=>r.id===id);
   if(i>=0&&(+dl[id]||0)>=base(S.history[i])){S.history.splice(i,1);ch++}
  });
  S.history.forEach(r=>{c.known[r.id]=base(r)});
  c.last=Date.now();save();sig=signature();retryAt=0;
  if(ch&&!S.session)render();
  paint('✅ Синхронизировано в '+hm(c.last)+' · тренировок: '+S.history.length);
 }catch(e){
  retryAt=Date.now()+60000;
  paint(e.message==='auth'?'⚠️ Неверный ключ':e.message==='bad'||e.message==='srv'?'⚠️ Скрипт не ответил: проверь развёртывание (доступ «Все»)':'⚠️ Нет связи, повторю позже. Данные на устройстве целы');
 }finally{busy=false}
}
function parse(u,k){u=(u||'').trim();k=(k||'').trim();const i=u.lastIndexOf('#');if(i>0){k=k||u.slice(i+1);u=u.slice(0,i)}return [u,k]}
function card(){
 const c=C(),on=c.url&&c.key;
 const inp="style='margin:6px 0'";
 return on
  ?`<b>☁️ Google Таблица</b><div class='mut s' id='ftsy-st' style='margin:6px 0'>${esc(msg||('Подключено'+(c.last?' · последняя синхронизация '+hm(c.last):'')))}</div><div class='row'><button class='btn sm' data-sy='now'>Синхронизировать</button><button class='btn sm ghost' data-sy='copy'>Скопировать код</button><button class='btn sm ghost' data-sy='off'>Отключить</button></div><div class='mut s' style='margin-top:6px'>Тренировки отправляются сами после завершения и правок. Код подключения (ссылка + ключ) вставь в поле ссылки на новом устройстве.</div>`
  :`<b>☁️ Google Таблица</b><div class='mut s' style='margin:6px 0'>Автоматическая копия тренировок в таблицу и перенос на другое устройство.</div><input id='ftsy-u' placeholder='Ссылка веб-приложения или код подключения' ${inp}><input id='ftsy-k' placeholder='Ключ (если не в коде)' ${inp}><button class='btn wide' data-sy='on'>Подключить и перенести данные</button><div class='mut s' id='ftsy-st'>${esc(msg)}</div>`;
}
function inject(){
 const a=document.getElementById('app');if(!a||a.querySelector('#ftsy'))return;
 const b=[].slice.call(a.querySelectorAll('button')).find(x=>/Экспорт данных/.test(x.textContent));if(!b)return;
 const d=document.createElement('div');d.id='ftsy';d.className='card';d.innerHTML=card();
 d.addEventListener('click',onClick);d.addEventListener('input',e=>e.stopPropagation());d.addEventListener('change',e=>e.stopPropagation());
 b.parentNode.insertBefore(d,b);
}
function redraw(){const d=document.getElementById('ftsy');if(d)d.innerHTML=card()}
function onClick(ev){
 ev.stopPropagation();
 const t=ev.target.closest?ev.target.closest('[data-sy]'):null;if(!t)return;
 const c=C(),a=t.dataset.sy;
 if(a==='on'){
  const p=parse(document.getElementById('ftsy-u').value,document.getElementById('ftsy-k').value);
  if(!/^https:\/\/script\.google\.com\//.test(p[0])||!p[1]){paint('Нужна ссылка вида https://script.google.com/… и ключ');return}
  c.url=p[0];c.key=p[1];save();redraw();run(true);
 }else if(a==='now')run(true);
 else if(a==='copy'){try{navigator.clipboard.writeText(c.url+'#'+c.key);paint('Код скопирован')}catch(e){prompt('Код подключения',c.url+'#'+c.key)}}
 else if(a==='off'){if(confirm('Отключить синхронизацию? Данные на устройстве и в таблице останутся.')){c.url='';c.key='';save();msg='';redraw()}}
}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest("[data-a='sumdel']");if(t&&t.dataset.id)pend.add(t.dataset.id)},true);
document.addEventListener('ft-history-changed',e=>{const r=S.history.find(x=>x.id===(e.detail&&e.detail.id));if(r){r.u=Date.now();save()}});
if(typeof MutationObserver!=='undefined'&&document.getElementById('app'))new MutationObserver(inject).observe(document.getElementById('app'),{childList:true,subtree:true});
setInterval(()=>{const c=C();if(!c.url)return;if(signature()!==sig||(Date.now()-c.last>300000&&!document.hidden))run()},4000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)run()});
window.addEventListener('online',()=>run());
setTimeout(()=>{inject();run()},1500);
window.FT_SYNC={run:run,card:card,mark:id=>pend.add(id)};
})();
