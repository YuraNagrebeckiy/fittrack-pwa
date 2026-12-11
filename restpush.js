'use strict';
/* Сигнал об окончании отдыха через Web Push: срабатывает при заблокированном экране, на экране блокировки и на часах.
   Отметили подход галочкой: на сервер уходит «разбуди через N секунд». Сняли галочку или нажали «Стоп»: отмена.
   Адрес сервера и публичный ключ вводятся в приложении (кнопка вверху справа) и хранятся на телефоне. */
(function(){
if(!('serviceWorker' in navigator)||!('PushManager' in window))return;
const LS='ft_rest_s',ON='ft_push_on',KA='ft_push_api',KK='ft_push_key';
const D=window.FT_PUSH||{};
const cfg=()=>({api:(localStorage.getItem(KA)||D.api||'').replace(/\/+$/,''),key:localStorage.getItem(KK)||D.key||''});
const sec=()=>Math.max(15,Math.min(600,+localStorage.getItem(LS)||90));
const on=()=>localStorage.getItem(ON)==='1';
const u8=s=>{const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0));};
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;
function askCfg(){
 const c=cfg();
 const a=prompt('Адрес сервера (Cloudflare Worker), например https://fittrack-push.имя.workers.dev:',c.api);
 if(a===null)return false;
 const k=prompt('Публичный ключ (Public Key):',c.key);
 if(k===null)return false;
 if(!/^https:\/\//.test(a.trim())||k.trim().length<60){alert('Проверьте адрес (должен начинаться с https://) и ключ (длинная строка из генератора).');return false;}
 localStorage.setItem(KA,a.trim());
 localStorage.setItem(KK,k.trim());
 return true;
}
async function sub(create){
 const reg=await navigator.serviceWorker.ready;
 let s=await reg.pushManager.getSubscription();
 if(!s&&create)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(cfg().key)});
 return s;
}
const post=(p,b)=>fetch(cfg().api+p,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b),keepalive:true}).catch(()=>{});
async function start(delay){try{const s=await sub(false);if(s)await post('/set',{endpoint:s.endpoint,delay:delay||sec()});}catch(e){}}
async function stop(){try{const s=await sub(false);if(s)await post('/cancel',{endpoint:s.endpoint});}catch(e){}}
const btn=document.createElement('button');
btn.id='ftpush';
btn.style.cssText='position:fixed;top:calc(env(safe-area-inset-top) + 6px);right:8px;z-index:9999;padding:4px 10px;border-radius:999px;border:1px solid #334155;background:#0f172a;color:#e2e8f0;font-size:12px';
const paint=()=>{btn.textContent=on()?'🔔 Отдых '+sec()+' с':'🔕 Сигнал отдыха';};
btn.onclick=async()=>{
 if(!standalone()){alert('Добавьте FitTrack на экран «Домой» и откройте его с иконки: иначе iPhone не разрешает push.');return;}
 if(on()){
  const v=prompt('Отдых между подходами, секунд.\n0 или пусто: выключить сигнал.\nСлово «сервер»: сменить адрес сервера и ключ.',String(sec()));
  if(v===null)return;
  if(v.trim().toLowerCase()==='сервер'){localStorage.setItem(ON,'0');await stop();if(askCfg()){try{const old=await sub(false);if(old)await old.unsubscribe();}catch(e){}}paint();alert('Нажмите кнопку ещё раз, чтобы включить сигнал с новым сервером.');return;}
  const n=parseInt(v,10);
  if(n>0)localStorage.setItem(LS,String(n));
  else{localStorage.setItem(ON,'0');await stop();}
  paint();
  return;
 }
 try{
  const p=await Notification.requestPermission();
  if(p!=='granted'){alert('Уведомления не разрешены. Включите их: Настройки → Уведомления → FitTrack.');return;}
  if(!cfg().api||!cfg().key){if(!askCfg())return;}
  await sub(true);
  const v=prompt('Отдых между подходами, секунд:',String(sec()));
  const n=parseInt(v,10);
  if(n>0)localStorage.setItem(LS,String(n));
  localStorage.setItem(ON,'1');
  paint();
  alert('Проверка: заблокируйте экран. Через 5 секунд должно прийти уведомление «Отдых закончен».');
  start(5);
 }catch(e){alert('Не удалось включить: '+((e&&e.message)||e));}
};
document.body.appendChild(btn);
paint();
document.addEventListener('click',e=>{
 if(!on())return;
 const t=e.target&&e.target.closest?e.target.closest('[data-a]'):null;
 if(!t)return;
 const a=t.dataset.a;
 if(a==='sd'){
  const i=+t.dataset.i,j=+t.dataset.j;
  setTimeout(()=>{try{const s=S.session.items[i].sets[j];if(s&&s.done)start();else stop();}catch(x){}},60);
 }else if(a==='stop'||a==='cancel'){stop();}
});
})();
