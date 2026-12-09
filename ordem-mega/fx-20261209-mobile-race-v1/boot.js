/* Isolated mobile fallback: raw UTF-8 assets with a simple script bootstrap. */
(function () {
  function decodeChunks(parts) {
    if (!Array.isArray(parts) || parts.length === 0) throw new Error("Asset ausente");
    var binary = atob(parts.join(""));
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    if (typeof TextDecoder === "function") return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    var escaped = "";
    for (var j = 0; j < bytes.length; j++) escaped += "%" + bytes[j].toString(16).padStart(2, "0");
    return decodeURIComponent(escaped);
  }
  try {
    var cssParts = window.__FX_RAW_CSS__;
    if (cssParts) {
      var style = document.createElement("style");
      style.textContent = decodeChunks(cssParts);
      document.head.appendChild(style);
    }
    var code = decodeChunks(window.__FX_RAW_APP__);
    var script = document.createElement("script");
    script.textContent = code;
    document.head.appendChild(script);
    // Re-dispatch any READY captured before the app's SDK listener existed.
    if (typeof window.__OBR_READY_REPLAY__ === "function") window.__OBR_READY_REPLAY__();
  } catch (error) {
    console.error(error);
    var app = document.querySelector("#app");
    if (app) app.textContent = "Não foi possível abrir a ficha. Atualize seu navegador e tente novamente.";
  }
})();
