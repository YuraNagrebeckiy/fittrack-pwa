(function(){
const PAL=['#8a909b','#f6c48a','#7fb2f0','#a77df2','#ef6a6a'],SKIN='#a9afb9';
const mm=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j]));
const tr=A=>[[A[0][0],A[1][0],A[2][0]],[A[0][1],A[1][1],A[2][1]],[A[0][2],A[1][2],A[2][2]]];
function Mof(r,t){const cs=Math.cos(t),sn=Math.sin(t),R=[[cs,-sn,0],[sn,cs,0],[0,0,1]],D=[[1/(r[0]*r[0]),0,0],[0,1/(r[1]*r[1]),0],[0,0,1/(r[2]*r[2])]];return mm(mm(R,D),tr(R))}
function parts(sex){const f=sex==='f',P=[];const add=(n,m,c,r,t,col)=>P.push({n:n,m:m,c:c,r:r,col:col,M:Mof(r,t||0)});const both=(n,m,c,r,t,col)=>{[-1,1].forEach(s=>add(n+s,m,[c[0]*s,c[1],c[2]],r,(t||0)*s,col))};
add('shadowfix',null,[0,0,0],[0.1,0.1,0.1]);
add('hair',null,f?[0,171,-3]:[0,172,-1.5],f?[9.4,11.2,10.6]:[9.4,9.6,10.2],0,f?'#6a4a38':'#34363c');
if(f)add('pony',null,[0,158,-11],[3.5,11,3.5],0,'#6a4a38');
add('head',null,[0,168,0],[f?8.6:9.2,11,f?9.4:10]);
add('neck',null,[0,153,0],[4.6,7,4.8]);
both('trap','back',[6,147,-4],[7,5,4.5],-0.5);
add('chest0',null,[0,128,0],f?[16,21,9.5]:[19,22,11]);
add('abd0',null,[0,101,0],f?[12.5,17,8.5]:[16,17,9.5]);
add('pelv',null,[0,84,0],f?[17.5,10.5,11.5]:[16,10,10]);
add('shorts',null,[0,81,0],f?[18.2,9,12]:[17,9,11],0,'#2b2d33');
both('shl',null,[f?9.8:9,75,0],[f?9.8:9,10,f?9.8:9],0,'#2b2d33');
both('glut','glutes',[f?9.5:8.5,84,-9],[f?9.5:8.5,9.5,5]);
if(f)both('bust','chest',[7.5,129,9.5],[6.8,6.2,5.5]);else both('pec','chest',[8.8,131,9.5],[9.5,7.5,3.8]);
add('back1','back',[0,131,-9.8],[f?14:16.5,15,3.6]);
add('back2','back',[0,108,-8.6],[f?9:11,10,3.2]);
const za=f?8:9;[108,100,92].forEach((y,i)=>both('abs'+i,'abs',[3.4,y,za],[3.2,3.4,1.9]));
both('obl','abs',[f?11:12.5,100,za-2.5],[3,9,3],0.1);
both('delt','shoulders',[f?19.5:22.5,141.5,0],[f?6.2:7.4,7.4,7]);
const ux=f?24:27;both('uarm',null,[ux,124,0],[f?4.2:4.9,15,f?4.2:4.9],0.12);
both('bi','biceps',[ux+0.3,125,3.4],[3.1,10.5,2.7],0.12);
both('tri','triceps',[ux+0.3,124,-3.4],[3.2,11,2.8],0.12);
both('farm','forearms',[f?27.5:31.5,98,0],[f?3.6:4.3,13.5,f?3.6:4.3],0.08);
both('hand',null,[f?29.5:34,81,0],[3.4,5.2,2.6],0.08);
const tx=f?9.6:9;both('thigh',null,[tx,62,0],[f?9.2:8.6,21,f?9.2:8.6]);
both('qd','quads',[tx,55,f?6.6:6.2],[f?6:5.8,13,3.6]);
both('hm','hams',[tx,58,-6.2],[5.6,15,3.4]);
both('ad','adduct',[f?3.8:3.4,60,1],[2.8,12,4.5]);
both('shin',null,[f?9.6:9.2,25,0],[5.4,19,5.4]);
both('cf','calves',[f?9.6:9.2,28,-3.6],[4.4,12,3.2]);
both('foot',null,[f?9.6:9.2,2.5,4.5],[4,3,9]);
return P}
const cache={};const rgb=h=>cache[h]||(cache[h]=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
const mix=(h,t,k)=>{const c=rgb(h);return 'rgb('+c.map((v,i)=>Math.round(v+(t[i]-v)*k)).join(',')+')'};
const lite=h=>mix(h,[255,255,255],.42),dark=h=>mix(h,[10,12,18],.55);
const V3={a:0.5,tgt:null,autoOn:true,pause:0,drag:false,lx:0,raf:0};
function draw(cv,P,cls){const ctx=cv.getContext('2d'),W=cv.width,H=cv.height;ctx.clearRect(0,0,W,H);const s=H*0.93/184,ox=W/2,oy=H*0.97,ca=Math.cos(V3.a),sa=Math.sin(V3.a);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(ox,oy+2,s*27,s*5,0,0,6.2832);ctx.fill();const Rv=[[ca,0,sa],[0,1,0],[-sa,0,ca]],Rt=tr(Rv);P.map(p=>({p:p,z:-sa*p.c[0]+ca*p.c[2]})).sort((a,b)=>a.z-b.z).forEach(o=>{const p=o.p,Mp=mm(mm(Rv,p.M),Rt);const a=Mp[0][0]-Mp[0][2]*Mp[0][2]/Mp[2][2],b=-(Mp[0][1]-Mp[0][2]*Mp[1][2]/Mp[2][2]),d=Mp[1][1]-Mp[1][2]*Mp[1][2]/Mp[2][2];const h=(a+d)/2,q=Math.sqrt(((a-d)/2)*((a-d)/2)+b*b),l1=h+q,l2=h-q;if(l2<=0)return;const th=0.5*Math.atan2(2*b,a-d),rX=s/Math.sqrt(l1),rY=s/Math.sqrt(l2),cx=ox+(ca*p.c[0]+sa*p.c[2])*s,cy=oy-p.c[1]*s;const col=p.m?PAL[cls[p.m]||0]:(p.col||SKIN);const ct=Math.cos(th),st=Math.sin(th);let gu=(-0.5*ct-0.6*st)/rX,gv=(0.5*st-0.6*ct)/rY;const gl=Math.sqrt(gu*gu+gv*gv)||1;gu=gu/gl*0.45;gv=gv/gl*0.45;ctx.save();ctx.translate(cx,cy);ctx.rotate(th);ctx.scale(rX,rY);const g=ctx.createRadialGradient(gu,gv,0.06,0,0,1.02);g.addColorStop(0,lite(col));g.addColorStop(0.5,col);g.addColorStop(1,dark(col));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,1,0,6.2832);ctx.fill();ctx.restore()})}
function init3d(){cancelAnimationFrame(V3.raf);const cv=document.querySelector('canvas.v3c');if(!cv)return;const cls=JSON.parse(cv.dataset.cls),P=parts(cv.dataset.sex),dpr=Math.min(2,window.devicePixelRatio||1);cv.width=(cv.clientWidth||340)*dpr;cv.height=440*dpr;cv.onpointerdown=e=>{V3.drag=true;V3.lx=e.clientX;V3.tgt=null;try{cv.setPointerCapture(e.pointerId)}catch(x){}};cv.onpointermove=e=>{if(!V3.drag)return;V3.a+=(e.clientX-V3.lx)*0.012;V3.lx=e.clientX};cv.onpointerup=cv.onpointercancel=()=>{V3.drag=false;V3.pause=performance.now()+2500};let last=performance.now();const loop=t=>{if(!document.body.contains(cv))return;const dt=Math.min(50,t-last)/1000;last=t;if(V3.tgt!=null){let d=V3.tgt-V3.a;d=Math.atan2(Math.sin(d),Math.cos(d));V3.a+=d*0.15;if(Math.abs(d)<0.01)V3.tgt=null}else if(V3.autoOn&&!V3.drag&&t>V3.pause)V3.a+=dt*0.7;draw(cv,P,cls);V3.raf=requestAnimationFrame(loop)};V3.raf=requestAnimationFrame(loop)}
window.body=function(sc){const cls={};Object.keys(MU).forEach(k=>cls[k]=Math.min(4,lvl(sc[k]||0)));const sex=ui.model||(S.profile&&S.profile.sex)||'m';return `<div class='v3'><canvas class='v3c' data-cls='${JSON.stringify(cls)}' data-sex='${sex}'></canvas><div class='v3b'><button class='chip' data-a='v3a' data-v='0'>Спереди</button><button class='chip' data-a='v3a' data-v='180'>Сзади</button><button class='chip' data-a='v3a' data-v='auto'>⟳ Авто</button><button class='chip ${sex==='m'?'on':''}' data-a='v3s' data-v='m'>М</button><button class='chip ${sex==='f'?'on':''}' data-a='v3s' data-v='f'>Ж</button></div><div class='mut s' style='text-align:center;margin-top:4px'>Крути модель пальцем влево и вправо</div></div>`};
A.v3a=t=>{const v=t.dataset.v;if(v==='auto'){V3.autoOn=true;V3.tgt=null}else{V3.autoOn=false;V3.tgt=(+v)*Math.PI/180}};
A.v3s=t=>{ui.model=t.dataset.v;keep()};
const MAP=[['#efe0b0','#f6c48a'],['#e6bf62','#7fb2f0'],['#e48a2f','#a77df2'],['#d9531e','#ef6a6a'],['#c1121f','#ef6a6a']];
const rec=h=>MAP.reduce((s,m)=>s.split(m[0]).join(m[1]),h);
const _sum=window.summaryV;window.summaryV=function(id){return rec(_sum(id))};
const _me=window.meV;window.meV=function(){return rec(_me())};
const _r=window.render;window.render=function(){_r();init3d()};
render();
})();
