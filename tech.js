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
 reversefly:[['Fit Push',FP+'otvedeniya-ruk-nazad-v-trenazhere-na-zadnie-delty/']],
 bench:[['Fit Push',FP+'zhim-shtangi-lyozha/']],
 dbbench:[['Fit Push',FP+'zhim-ganteley-lezha-na-skame/']],
 inclinedb:[['Fit Push',FP+'zhim-ganteley-lezha-na-naklonnoy-skame/']],
 closebench:[['Fit Push',FP+'zhim-shtangi-lyozha-uzkim-hvatom/']],
 dbrow:[['Fit Push',FP+'tyaga-ganteli-v-naklone-odnoy-rukoy-s-uporom-ob-skamyu/']],
 deadlift:[['Fit Push',FP+'stanovaya-tyaga/']],
 sumodl:[['Fit Push',FP+'stanovaya-tyaga-sumo/']],
 pullup:[['Fit Push (вариант «широким хватом»)',FP+'podtyagivaniya-shirokim-hvatom/']],
 revpd:[['Fit Push',FP+'tyaga-verhnego-bloka-obratnym-hvatom/']],
 closepd:[['Fit Push (параллельный хват)',FP+'tyaga-verhnego-bloka-uzkim-parallelnym-hvatom/']],
 frontsquat:[['Fit Push',FP+'prisedaniya-so-shtangoy-pered-soboy/']],
 legpress:[['Fit Push',FP+'zhim-nogami/']],
 legext:[['Fit Push',FP+'razgibanie-nog/']],
 legcurl:[['Fit Push (вариант «сидя»)',FP+'sgibaniya-nog-sidya/']],
 rdl:[['Fit Push',FP+'rumynskaya-tyaga-so-shtangoy/']],
 lunge:[['Fit Push (выпады на месте)',FP+'vypady-s-gantelyami-vpered-na-meste/']],
 bulgarian:[['Fit Push',FP+'bolgarskiy-vypad-s-gantelyami/']]
};
const CAT={shoulders:['Fit Push: все упражнения на плечи','https://fitpush.ru/exercises/plechi/'],quads:['Fit Push: все упражнения на ноги','https://fitpush.ru/exercises/nogi/'],hams:['Fit Push: все упражнения на ноги','https://fitpush.ru/exercises/nogi/'],glutes:['Fit Push: все упражнения на ноги','https://fitpush.ru/exercises/nogi/']};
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
