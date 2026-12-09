const s=e=>String(e??"").replace(/[&<>\"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);function r(){return`<main class="shell">
    <header class="topbar"><div class="brand-mark" aria-hidden="true">▶</div><div><p class="eyebrow">FERRAMENTA DA SALA</p><h1>Cinema de Sala</h1></div><span id="connection-pill" class="connection-pill" role="status">Conectando…</span></header>
    <p class="intro">Compartilhe um vídeo ou uma imagem com quem está nesta sala.</p>
    <form id="presentation-form" novalidate>
      <label class="field-label" for="source-type">O que vamos exibir?</label>
      <select id="source-type" name="sourceType">
        <option value="youtube">Vídeo do YouTube</option>
        <option value="drive">Arquivo do Google Drive</option>
        <option value="video">Link direto de vídeo MP4 / WebM</option>
        <option value="image">Link de imagem HTTPS</option>
      </select>
      <label class="field-label" for="source-url">Link compartilhável</label>
      <input id="source-url" name="sourceUrl" type="url" inputmode="url" autocomplete="url" placeholder="Cole aqui o link HTTPS" required aria-describedby="url-help" />
      <p id="url-help" class="hint">No Drive, ajuste o acesso para “qualquer pessoa com o link”.</p>
      <button id="pick-image" class="button button-secondary" type="button"><span aria-hidden="true">▧</span> Escolher imagem da biblioteca Owlbear</button>
      <label class="field-label" for="presentation-title">Título <span class="optional">(opcional)</span></label>
      <input id="presentation-title" name="title" type="text" maxlength="100" placeholder="Ex.: A pista encontrada" />
      <p id="form-message" class="form-message" role="status" aria-live="polite"></p>
      <button id="present-button" class="button button-primary" type="submit" disabled>Apresentar para a sala</button>
      <button id="close-button" class="button button-quiet" type="button" hidden>Encerrar apresentação para todos</button>
    </form>
    <aside class="note-card"><strong>Sem truques de sincronização:</strong> cada participante pode precisar tocar em reproduzir. Reprodução automática e sincronismo entre telas não são garantidos.</aside>
    <p class="privacy-note">Links e conteúdo precisam estar acessíveis aos participantes. Imagens locais do aparelho não são enviadas como mídia compartilhada.</p>
  </main>`}function l(e){const a=s((e==null?void 0:e.title)||"Apresentação"),t=s((e==null?void 0:e.src)||"");let o;return(e==null?void 0:e.kind)==="image"?o=`<img class="media-image" src="${t}" alt="${a}" />`:(e==null?void 0:e.kind)==="video"?o=`<video class="media-video" src="${t}" controls playsinline preload="metadata" aria-label="${a}"></video>`:(e==null?void 0:e.kind)==="youtube"||(e==null?void 0:e.kind)==="drive"?o=`<iframe class="media-frame" src="${t}" title="${a}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:o='<p class="viewer-error" role="alert">Não foi possível abrir esta apresentação.</p>',`<section class="viewer-shell" aria-label="${a}"><header class="viewer-heading"><span class="viewer-dot" aria-hidden="true"></span><h1>${a}</h1></header><div class="media-stage">${o}</div><p class="viewer-tip">Se não começar, toque em reproduzir no próprio player.</p></section>`}export{l as a,r as b};
