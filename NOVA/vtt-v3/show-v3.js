const base=new URL('./',document.baseURI);
async function load(){const chunks=await Promise.all(["./show-v3-part01.txt", "./show-v3-part02.txt", "./show-v3-part03.txt", "./show-v3-part04.txt"].map(async p=>{const r=await fetch(new URL(p,base));if(!r.ok)throw Error(`Falha ao carregar ${p}: ${r.status}`);return r.text()}));const u=URL.createObjectURL(new Blob([chunks.join('')],{type:'text/javascript'}));try{return await import(u)}finally{URL.revokeObjectURL(u)}}
const impl=await load();
export const installShow=(...args)=>impl.installShow(...args);
