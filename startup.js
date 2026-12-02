(()=>{
  const started=performance.now(), splash=document.getElementById('splash'), status=document.getElementById('splash-status'), retry=document.getElementById('splash-retry');
  document.getElementById('splash-icon').src=`icons/${document.documentElement.dataset.theme}/icon-192.png`;
  let done=false, finishing=false;
  retry.onclick=()=>location.reload();
  function fail(message){if(done||finishing)return;status.textContent=message;retry.hidden=false;splash.classList.add('waiting');}
  const timeout=setTimeout(()=>fail('โหลดนานกว่าปกติ กำลังรอตรวจสอบข้อมูล…'),15000);
  window.jayStartup={authKnown:false,fail,finish(){if(done||finishing)return;finishing=true;clearTimeout(timeout);setTimeout(()=>{done=true;splash.hidden=true;document.body.classList.remove('booting');},Math.max(0,3000-(performance.now()-started)));}};
})();
