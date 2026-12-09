/* Capture READY synchronously before Vite's module graph (including the SDK) is evaluated. */
(() => {
  let origin = "";
  try {
    const ref = new URLSearchParams(location.search).get("obrref");
    if (ref) {
      const normalized = ref.replace(/-/g, "+").replace(/_/g, "/");
      const decoded = atob(normalized + "=".repeat((4 - normalized.length % 4) % 4));
      const parts = decoded.split(" ");
      if (parts.length === 2 && /^https?:\/\//.test(parts[0])) origin = parts[0];
    }
  } catch (_) {}
  let pending = null;
  let replayed = false;
  const capture = (event) => {
    if (!origin || event.origin !== origin || event.source !== window.parent) return;
    const data = event.data;
    if (!data || data.id !== "OBR_READY" || !data.data || typeof data.data.ref !== "string" || typeof data.data.userId !== "string") return;
    pending = { data, origin: event.origin };
  };
  window.addEventListener("message", capture);
  window.__OBR_READY_REPLAY__ = () => {
    if (replayed || !pending) return;
    replayed = true;
    const ready = pending;
    pending = null;
    window.dispatchEvent(new MessageEvent("message", { data: ready.data, origin: ready.origin, source: window.parent }));
    window.removeEventListener("message", capture);
  };
})();
