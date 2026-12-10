const base=new URL('./',document.baseURI);
const parts=["./app-part01.txt", "./app-part02.txt", "./app-part03.txt", "./app-part04.txt", "./app-part05.txt", "./app-part06.txt", "./app-part07.txt"];
const text=(await Promise.all(parts.map(async p=>{const r=await fetch(new URL(p,base));if(!r.ok)throw Error(`Falha ao carregar ${p}: ${r.status}`);return r.text()}))).join('');
const url=URL.createObjectURL(new Blob([text],{type:'text/javascript'}));
try{await import(url)}finally{URL.revokeObjectURL(url)}
