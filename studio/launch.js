(async function launch() {
  const hosted=location.origin==='https://klimgr.github.io' && location.pathname.startsWith('/delo/');
  function load(src){return new Promise((ok,no)=>{const script=document.createElement('script');script.onload=ok;script.onerror=no;script.src=src;document.head.append(script)})}
  const owner='2069935414';
  if(hosted){
    const params=new URLSearchParams(location.search);
    const incoming=params.get('t'),fragment=new URLSearchParams(location.hash.slice(1));
    if(fragment.has('tgWebAppData'))sessionStorage.setItem('delo.telegram-session','1');
    const inMini=!incoming && sessionStorage.getItem('delo.telegram-session')==='1';
    if(inMini)await load('studio/telegram-web-app.js');
    const tg=window.Telegram?.WebApp;
    const token=incoming || localStorage.getItem('delo.token.v1');
    const signed=tg?.initData;
    if(signed?String(tg.initDataUnsafe?.user?.id)!==owner:!token || token.split('.')[0]!==owner)throw Error('Для первого входа открой «ПЛИНТУС» из своего Telegram.');
    if(signed && sessionStorage.getItem('delo.checked-init')!==signed){
      const res=await fetch('https://uizymjtflqoicpnifoue.functions.supabase.co/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'list',initData:signed})});
      if(!res.ok)throw Error('Сервер не подтвердил вход. Открой приложение заново из Telegram.');
      sessionStorage.setItem('delo.checked-init',signed);
    }
    if(!signed && token!==localStorage.getItem('delo.verified-token')){
      const res=await fetch('https://uizymjtflqoicpnifoue.functions.supabase.co/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'list',token})});
      if(!res.ok)throw Error('Для первого входа нужна действующая личная ссылка и подключение к интернету.');
      localStorage.setItem('delo.token.v1',token);localStorage.setItem('delo.verified-token',token);
    }
    if(incoming){params.delete('t');history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+location.hash)}
  }
  if(inWorkshop){
    document.body.insertAdjacentHTML('afterbegin','<a class="return" id="returnOrder">‹ К заказам</a>');
    await load('studio/tips.js');
  }
  await load('studio/'+(inWorkshop?'tools':'orders')+'.js');
})().catch(error=>{const message=document.createElement('p');message.style.cssText='max-width:440px;margin:18vh auto;padding:24px';message.textContent=error.message;document.getElementById('app').replaceChildren(message)});
