// Capture the Owlbear handshake while the app bundle is being fetched.
let pendingReady = null;
let expectedOrigin = '';
try {
  const ref = new URLSearchParams(location.search).get('obrref');
  if (ref) {
    const decoded = atob(ref.replace(/-/g, '+').replace(/_/g, '/'));
    expectedOrigin = decoded.split(' ')[0];
  }
} catch (_) {}
const captureReady = event => {
  if (expectedOrigin && event.origin === expectedOrigin && event.source === window.parent && event.data && event.data.id === 'OBR_READY') {
    pendingReady = {data: event.data, origin: event.origin, source: event.source};
  }
};
window.addEventListener('message', captureReady);
const base = new URL('.', import.meta.url);
const timer = setTimeout(() => {
  const loading = document.querySelector('#app .loading');
  if (loading) loading.textContent = 'Não foi possível conectar à sala. Feche e reabra a extensão. Seus dados não foram alterados.';
}, 15000);
(async () => {
  const parts = await Promise.all([1,2,3,4,5,6,7].map(async i => {
    const response = await fetch(new URL(`v4-parte${i}.txt`, base));
    if (!response.ok) throw new Error('Falha ao carregar parte ' + i);
    return response.text();
  }));
  const raw = atob(parts.join(''));
  const bytes = Uint8Array.from(raw, c => c.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  const js = await new Response(stream).text();
  const url = URL.createObjectURL(new Blob([js], {type:'text/javascript'}));
  try {
    await import(url);
    if (pendingReady) window.dispatchEvent(new MessageEvent('message', pendingReady));
  } finally {
    URL.revokeObjectURL(url);
    window.removeEventListener('message', captureReady);
  }
})().catch(error => {
  clearTimeout(timer);
  window.removeEventListener('message', captureReady);
  console.error(error);
  const loading = document.querySelector('#app .loading');
  if (loading) loading.textContent = 'Não foi possível carregar a ficha. Feche e reabra a extensão. Seus dados não foram alterados.';
});
