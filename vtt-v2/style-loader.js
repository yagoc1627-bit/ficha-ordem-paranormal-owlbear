const names=Array.from({length:3},(_,i)=>`style-part-${i+1}.css`);
const css=await Promise.all(names.map(name=>fetch(new URL(`./${name}`,document.baseURI)).then(r=>{if(!r.ok)throw Error(`Falha ao carregar ${name}`);return r.text()})));
const style=document.createElement("style");style.dataset.vtt="mesa-sombria-v2";style.textContent=css.join("");document.head.append(style);
