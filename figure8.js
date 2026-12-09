(function(){
const CH=[['leverpress',3,10],['bench',5,10],['inclinebb',3,10],['declinebb',3,10],['pec',3,10],['dbflyinc',3,10],['crosstop',5,10],['crossunder',5,10],['pressbehind',5,10],['lateral',5,10],['altcurl',5,10],['preacher',3,10],['bardips',3,10],['wristext',2,16],['wristcurl',2,16]];
const _bp=window.buildProgram;window.buildProgram=function(key,P){if(key!=='leha_chest')return _bp(key,P);const p=_bp(key,P);const day=planDay('Грудь Леха (7 тренировка)',CH.map(x=>x[0]),P);day.ex.forEach(x=>{const c=CH.find(y=>y[0]===x.id);if(c){x.sets=c[1];x.reps=String(c[2])}});day.c={id:'treadmill',min:5,lvl:2};p.days=[day];p.name='Грудь Леха';return p};
const _ps=window.progsV;window.progsV=function(){return _ps().split('Рычажный жим, штанга горизонтально, вверх и вниз, сведение в тренажёре и кроссовере, махи: 5×10').join('Грудь, плечи, руки и предплечья: 15 упражнений со скриншотов')};
render();
})();
