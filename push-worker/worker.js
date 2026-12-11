// FitTrack: сервер push-сигнала об окончании отдыха (Cloudflare Worker + Durable Object).
// Приложение шлёт «через N секунд разбуди этот телефон», Durable Object ставит будильник и по его срабатыванию отправляет пустой Web Push (с VAPID-подписью).
// Service worker приложения по такому push показывает уведомление; на экране блокировки и на часах оно появляется само.
const HOSTS=[/(^|\.)push\.apple\.com$/,/(^|\.)googleapis\.com$/,/(^|\.)mozilla\.com$/,/(^|\.)mozaws\.net$/,/(^|\.)windows\.com$/];
const enc=new TextEncoder();
const b64u=buf=>{const a=new Uint8Array(buf);let s='';for(let i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');};
const unb64u=s=>{const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0));};

async function vapid(endpoint,env){
  const head=b64u(enc.encode(JSON.stringify({typ:'JWT',alg:'ES256'})));
  const body=b64u(enc.encode(JSON.stringify({aud:new URL(endpoint).origin,exp:Math.floor(Date.now()/1000)+12*3600,sub:env.VAPID_SUBJECT})));
  const pub=unb64u(env.VAPID_PUBLIC);
  const jwk={kty:'EC',crv:'P-256',x:b64u(pub.slice(1,33)),y:b64u(pub.slice(33,65)),d:env.VAPID_PRIVATE,ext:true};
  const key=await crypto.subtle.importKey('jwk',jwk,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
  const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,enc.encode(head+'.'+body));
  return 'vapid t='+head+'.'+body+'.'+b64u(sig)+', k='+env.VAPID_PUBLIC;
}

export class Rest{
  constructor(ctx,env){this.ctx=ctx;this.env=env;}
  async fetch(req){
    const p=new URL(req.url).pathname,b=await req.json();
    if(p==='/set'){
      await this.ctx.storage.put('ep',b.endpoint);
      await this.ctx.storage.setAlarm(Date.now()+b.delay*1000);
      return new Response('ok');
    }
    if(p==='/cancel'){
      await this.ctx.storage.deleteAlarm();
      return new Response('ok');
    }
    return new Response('no',{status:404});
  }
  async alarm(){
    const ep=await this.ctx.storage.get('ep');
    if(!ep)return;
    const r=await fetch(ep,{method:'POST',headers:{Authorization:await vapid(ep,this.env),TTL:'300',Urgency:'high'}});
    if(r.status===404||r.status===410)await this.ctx.storage.delete('ep');
    else if(r.status>=500)throw new Error('push '+r.status);
  }
}

export default {
  async fetch(req,env){
    const cors={'Access-Control-Allow-Origin':env.ALLOW_ORIGIN,'Access-Control-Allow-Methods':'POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'};
    if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
    if(req.method!=='POST'||req.headers.get('Origin')!==env.ALLOW_ORIGIN)return new Response('forbidden',{status:403,headers:cors});
    let b;
    try{b=await req.json();}catch(e){return new Response('bad json',{status:400,headers:cors});}
    const ep=String(b.endpoint||'');
    let host='';
    try{const u=new URL(ep);if(u.protocol!=='https:')throw 0;host=u.hostname;}catch(e){return new Response('bad endpoint',{status:400,headers:cors});}
    if(!HOSTS.some(r=>r.test(host)))return new Response('endpoint not allowed',{status:403,headers:cors});
    const path=new URL(req.url).pathname;
    if(path!=='/set'&&path!=='/cancel')return new Response('not found',{status:404,headers:cors});
    const stub=env.REST.get(env.REST.idFromName(ep));
    const delay=Math.max(3,Math.min(900,Number(b.delay)||90));
    const r=await stub.fetch('https://do'+path,{method:'POST',body:JSON.stringify({endpoint:ep,delay:delay})});
    return new Response(await r.text(),{status:r.status,headers:cors});
  }
};
