'use strict';
/* Ссылки на технику упражнений: точные страницы (где проверены) и поиск по сайтам-источникам. */
(function(){
if(typeof exInfo!=='function'||typeof EX==='undefined')return;
const OLD=exInfo;
const norm=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,' ').trim();
const DIRECT={
 'жим гантелей сидя':[['Fit Push','https://fitpush.ru/exercises/zhim-ganteley-sidya/']],
 'жим гантелей сидя с подъемом':[['Fit Push','https://fitpush.ru/exercises/zhim-ganteley-sidya-s-podyomom/']],
 'жим арнольда сидя':[['Fit Push','https://fitpush.ru/exercises/zhim-arnolda-sidya/']]
};
const CAT={shoulders:['Fit Push: все упражнения на плечи','https://fitpush.ru/exercises/plechi/']};
const q=(site,n)=>'https://yandex.ru/search/?text='+encodeURIComponent('site:'+site+' '+n);
function block(e){
 const n=e.n,k=norm(n),L=[];
 (DIRECT[k]||[]).forEach(x=>L.push([x[0]+': страница упражнения',x[1],x[1].replace(/^https?:\/\//,'').replace(/\/$/,'')]));
 L.push(['Sport-IV: GIF и техника (поиск)',q('sport-iv.ru',n),'sport-iv.ru']);
 L.push(['Fit Push: видео техники (поиск)',q('fitpush.ru',n),'fitpush.ru']);
 (e.m||[]).forEach(m=>{if(CAT[m]&&!L.some(x=>x[1]===CAT[m][1]))L.push([CAT[m][0],CAT[m][1],CAT[m][1].replace(/^https?:\/\//,'').replace(/\/$/,'')])});
 return `<div class='tech' style='margin-top:8px'><p class='mut s' style='margin:4px 0'><b>🎬 Видео и GIF техники</b></p>`
  +L.map(x=>`<p class='s' style='margin:4px 0'><a href='${x[1]}' target='_blank' rel='noopener' style='color:var(--a)'>${x[0]}</a><br><span class='mut'>Источник: ${x[2]}</span></p>`).join('')+`</div>`;
}
window.exInfo=function(e){
 const h=OLD.apply(this,arguments);
 if(typeof h!=='string'||!e)return h;
 const i=h.lastIndexOf('</div>');
 return i<0?h+block(e):h.slice(0,i)+block(e)+h.slice(i);
};
})();
