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
 bulgarian:[['Fit Push',FP+'bolgarskiy-vypad-s-gantelyami/']],
 curl:[['Fit Push',FP+'podem-ganteley-na-bitseps-stoya/']],
 hammer:[['Fit Push',FP+'sgibaniya-ruk-s-gantelyami-hvatom-molot-stoya/']],
 barcurl:[['Fit Push',FP+'sgibaniya-ruk-so-shtangoy-stoya/']],
 skull:[['Fit Push',FP+'frantsuzskiy-zhim-lezha/']],
 pushdown:[['Fit Push',FP+'razgibaniya-ruk-s-verhnego-bloka-na-tritseps/']],
 cableoh:[['Fit Push (вариант «в наклоне»)',FP+'razgibaniya-iz-za-golovy-v-verhnem-bloke-v-naklone-s-kanatnoy-rukoyatkoy/']],
 plank:[['Fit Push (планка на локтях)',FP+'planka-na-loktyah/']],
 hangraise:[['Fit Push',FP+'podem-nog-v-vise-na-perekladine/']],
 legraise:[['Fit Push',FP+'podem-nog-v-vise-na-loktyah/']],
 crunch:[['Fit Push (скручивания лёжа на полу)',FP+'skruchivaniya-lezha-na-polu-bez-otryva-poyasnitsy/']],
 mountain:[['Fit Push (вариант «на локтях»)',FP+'alpinist-v-planke-na-loktyah/']],
 pec:[['Fit Push',FP+'svedeniya-ruk-v-babochke/']],
 pulldown:[['Fit Push (широким хватом к груди)',FP+'tyaga-verhnego-bloka-shirokim-hvatom/']],
 bbrow:[['Fit Push',FP+'tyaga-shtangi-v-naklone/']],
 squat:[['Fit Push',FP+'prisedaniya-so-shtangoy-na-spine/']],
 hipthrust:[['Fit Push (мостик со штангой со скамьи)',FP+'yagodichnyy-mostik-so-shtangoy-so-skame-m/']],
 pushup:[['Fit Push (со средней постановкой рук)',FP+'otzhimaniya-so-sredney-postanovkoy-ruk/']],
 declpushup:[['Fit Push (с поднятыми ногами)',FP+'otzhimaniya-s-podnyatymi-nogami/']],
 tbarrow:[['Fit Push (вариант «с упором в пол»)',FP+'tyaga-t-grifa-s-uporom-v-pol/']],
 chestmach:[['Fit Push (блочный тренажёр)',FP+'zhim-v-trenazhere-sidya-na-grud-pered-soboy-blochnyy/']],
 seatedcable:[['Fit Push (узкая рукоять)',FP+'tyaga-gorizontalnogo-bloka/']],
 cablerow1:[['Fit Push (сидя)',FP+'tyaga-gorizontalnogo-bloka-sidya-odnoy-rukoy/']],
 calf:[['Fit Push',FP+'podyomy-na-noski-v-trenazhere/']],
 seatedcalf:[['Fit Push',FP+'podem-na-noski-sidya-v-trenazhere/']],
 frontraise:[['Fit Push',FP+'podyomy-ruk-s-gantelyami-pered-soboy/']],
 hyper:[['Fit Push',FP+'giperekstenziya/']],
 stepup:[['Fit Push (на тумбу)',FP+'zashagivaniya-na-tumbu/']],
 revlunge:[['Fit Push (без отягощения)',FP+'vypady-na-meste-nazad/']],
 assdip:[['Fit Push',FP+'otzhimaniya-ot-brusev-v-gravitrone/']],
 dbpullover:[['Fit Push',FP+'pulover-s-ganteley/']],
 shrug:[['Fit Push',FP+'shragi-s-gantelyami/']],
 goodmorning:[['Fit Push',FP+'naklony-gud-morning/']],
 rdldb:[['Fit Push',FP+'rumynskaya-tyaga-s-gantelyami/']],
 smithsquat:[['Fit Push',FP+'prisedaniya-v-trenazhere-smita/']],
 hacksquat:[['Fit Push (наклонный гакк)',FP+'prisedaniya-v-gakk-trenazhere-naklonnyy/']],
 sldl:[['Fit Push',FP+'rumynskaya-tyaga-po-odnoy-noge-s-gantelyami/']],
 abduct:[['Fit Push',FP+'razvedeniya-nog-v-trenazhere/']],
 squatwide:[['Fit Push',FP+'prisedaniya-so-shtangoy-s-shirokoy-postanovkoy-nog/']]
};
const ALL=['Fit Push: все упражнения на '];
const CAT={shoulders:[ALL[0]+'плечи','https://fitpush.ru/exercises/plechi/'],quads:[ALL[0]+'ноги','https://fitpush.ru/exercises/nogi/'],hams:[ALL[0]+'ноги','https://fitpush.ru/exercises/nogi/'],glutes:[ALL[0]+'ноги','https://fitpush.ru/exercises/nogi/'],biceps:[ALL[0]+'бицепс','https://fitpush.ru/exercises/biceps/'],triceps:[ALL[0]+'трицепс','https://fitpush.ru/exercises/triceps/'],abs:[ALL[0]+'пресс','https://fitpush.ru/exercises/press/'],chest:[ALL[0]+'грудь','https://fitpush.ru/exercises/grud/'],back:[ALL[0]+'спину','https://fitpush.ru/exercises/spina/']};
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
