(function(){
const CH=['leverpress','bench','inclinebb','declinebb','pec','crossunder','lateral'];
const _bp=window.buildProgram;window.buildProgram=function(key,P){if(key!=='leha_chest')return _bp(key,P);const p=_bp(key,P);const day=planDay('Грудь Леха (7 тренировка)',CH,P);day.ex.forEach(x=>{if(x.id!=='lateral'){x.sets=5;x.reps='10'}});day.c={id:'treadmill',min:5,lvl:2};p.days=[day];p.name='Грудь Леха';return p};
const _ps=window.progsV;window.progsV=function(){return _ps().split('Неполная: жим лёжа, сведение, махи. Нужны остальные упражнения').join('Рычажный жим, штанга горизонтально, вверх и вниз, сведение в тренажёре и кроссовере, махи: 5×10')};
render();
})();
