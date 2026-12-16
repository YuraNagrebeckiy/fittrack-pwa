'use strict';
/* Ссылки на технику упражнений: точные страницы (по id, где проверены) и поиск по сайтам-источникам. */
(function(){
if(typeof exInfo!=='function'||typeof EX==='undefined')return;
const OLD=exInfo;
const FP='https://fitpush.ru/exercises/';
const DIRECT={
 dbpress:[['Fit Push',FP+'zhim-ganteley-sidya/']],
 arnold:[['Fit Push',FP+'zhim-arnolda-sidya/']],
 lateral:[['Fit Push',FP+'otvedeniya-ruk-s-gantelyami-v-storony-stoya/']],
 facepull:[['Fit Push',FP+'tyaga-s-verhnego-bloka-k-litsu/']],
 barpress:[['Fit Push',FP+'zhim-so-shtangoy-stoya/']],
 upright:[['Fit Push',FP+'tyaga-shtangi-k-podborodku/']],
 reversefly:[['Fit Push',FP+'otvedeniya-ruk-nazad-v-trenazhere-na-zadnie-delty/']]
};
const CAT={shoulders:['Fit Push: все упражнения на плечи','https://fitpush.ru/exercises/plechi/']};
const q=(site,n)=>'https://yandex.ru/search/?text='+encodeURIComponent('site:'+site+' '+n);
const short=u=>u.replace(/^https?:\/\//,'').replace(/\/$/,'');
function block(e){
 const n=e.n,L=[];
 (DIRECT[e.id]||[]).forEach(x=>L.push([x[0]+': страница упражнения',x[1],short(x[1])]));
 L.push(['Sport-IV: GIF и техника (поиск)',q('sport-iv.ru',n),'sport-iv.ru']);
 if(!DIRECT[e.id])L.push(['Fit Push: видео техники (поиск)',q('fitpush.ru',n),'fitpush.ru']);
 (e.m||[]).forEach(m=>{if(CAT[m]&&!L.some(x=>x[1]===CAT[m][1]))L.push([CAT[m][0],CAT[m][1],short(CAT[m][1])])});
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
