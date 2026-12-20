/* FORJA · registra o service worker e avisa quando há versão nova. */
(() => {
  if (!('serviceWorker' in navigator)) return;
  let recarregando = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (recarregando) return;
    recarregando = true;
    location.reload();
  });
  const aviso = sw => {
    if (document.querySelector('.upd')) return;
    const d = document.createElement('div');
    d.className = 'upd';
    d.setAttribute('role', 'status');
    d.innerHTML = '<span>Nova versão do FORJA disponível.</span><button type="button">Atualizar</button>';
    d.querySelector('button').onclick = () => { d.querySelector('button').disabled = true; sw.postMessage('atualizar'); };
    document.body.appendChild(d);
  };
  addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
      if (reg.waiting && navigator.serviceWorker.controller) aviso(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const n = reg.installing;
        if (!n) return;
        n.addEventListener('statechange', () => {
          if (n.state === 'installed' && navigator.serviceWorker.controller) aviso(n);
        });
      });
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    } catch (e) {}
  });
})();
