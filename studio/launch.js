(async function launch() {
  const hosted=location.origin==='https://klimgr.github.io' && location.pathname.startsWith('/delo/');
  function load(src){return new Promise((ok,no)=>{const script=document.createElement('script');script.onload=ok;script.onerror=no;script.src=src;document.head.append(script)})}
  async function verify(url,options){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try{return await fetch(url,{...options,signal:controller.signal})}
    catch{throw Error('Не удалось связаться с сервером. Проверь интернет и повтори вход.')}
    finally{clearTimeout(timer)}
  }
  const owner='2069935414';
  if(hosted){
    const params=new URLSearchParams(location.search);
    const incoming=params.get('t'),fragment=new URLSearchParams(location.hash.slice(1));
    if(fragment.has('tgWebAppData'))sessionStorage.setItem('delo.telegram-session','1');
    const installed=matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const inMini=!incoming && (fragment.has('tgWebAppData') || (!installed && sessionStorage.getItem('delo.telegram-session')==='1'));
    if(inMini && params.has('sawframe') && window.parent!==window){try{if(parent.Telegram?.WebApp)window.Telegram=parent.Telegram}catch{ /* Telegram may embed the app across origins. */ }}
    if(inMini && !window.Telegram?.WebApp)await load('studio/telegram-web-app.js');
    const tg=window.Telegram?.WebApp;
    if(inMini){document.getElementById('app').textContent='Открываем ПЛИНТУС…';tg?.ready()}
    const cookieToken = installed && document.cookie.split('; ').find(item => item.startsWith('plintus_install='))?.slice('plintus_install='.length);
    const token=incoming || localStorage.getItem('delo.token.v1') || cookieToken;
    const signed=tg?.initData;
    if(signed?String(tg.initDataUnsafe?.user?.id)!==owner:!token || token.split('.')[0]!==owner)throw Error('Для первого входа открой «ПЛИНТУС» из своего Telegram.');
    if(signed && sessionStorage.getItem('delo.checked-init')!==signed){
      const res=await verify('https://uizymjtflqoicpnifoue.functions.supabase.co/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'list',initData:signed})});
      if(!res.ok)throw Error('Сервер не подтвердил вход. Открой приложение заново из Telegram.');
      if(!inWorkshop)window.initialOrderList=await res.json();
      sessionStorage.setItem('delo.checked-init',signed);
    }
    if(!signed && token!==localStorage.getItem('delo.verified-token')){
      const res=await verify('https://uizymjtflqoicpnifoue.functions.supabase.co/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'list',token})});
      if(!res.ok)throw Error('Для первого входа нужна действующая личная ссылка и подключение к интернету.');
      if(!inWorkshop)window.initialOrderList=await res.json();
      localStorage.setItem('delo.token.v1',token);localStorage.setItem('delo.verified-token',token);
    }
    if (!signed && token && !inWorkshop) {
      // Only the standalone entry document needs the handoff during installation.
      document.cookie = 'plintus_install=' + (installed ? '' : encodeURIComponent(token)) +
        '; Path=/delo/plintus.html; Secure; SameSite=Strict; Max-Age=' + (installed ? 0 : 3600);
    }
    if(incoming){params.delete('t');history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+location.hash)}
  }
  if(inWorkshop){
    document.body.insertAdjacentHTML('afterbegin','<a class="return" id="returnOrder">‹ К заказам</a>');
    await load('studio/tips.js');
  }
  await load('studio/'+(inWorkshop?'tools':'orders')+'.js');
})().catch(error=>{const message=document.createElement('p');message.style.cssText='max-width:440px;margin:18vh auto;padding:24px';message.textContent=error.message;document.getElementById('app').replaceChildren(message);if(location.hash.includes('tgWebAppData')){const retry=document.createElement('button');retry.className='btn primary';retry.textContent='Повторить вход';retry.onclick=()=>location.reload();message.append(retry)}else{const form=document.createElement('form');form.style.cssText='max-width:400px;margin:auto;padding:16px';form.innerHTML='<label>Личная ссылка для этого устройства<input type="password" required autocomplete="off" placeholder="Вставь личную ссылку" style="width:100%;padding:12px"></label><button class="btn primary">Привязать устройство</button>';if(!new URLSearchParams(location.search).has('t'))message.textContent='Скопируй свою ссылку в Safari на главной ПЛИНТУСА. Для этого удерживай «Моя личная ссылка». Затем вернись сюда и вставь ссылку.';form.onsubmit=e=>{e.preventDefault();try{const u=new URL(form.querySelector('input').value);if(u.origin!==location.origin||!u.searchParams.get('t'))throw Error();location.replace(location.pathname+'?t='+encodeURIComponent(u.searchParams.get('t')))}catch{message.textContent='Нужна личная ссылка ПЛИНТУСА с кнопки «Установить».'}};message.after(form)}});
