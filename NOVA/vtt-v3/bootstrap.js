const base=new URL(./,document.baseURI);
const parts=[./shell-part01.txt, ./shell-part02.txt];
const shell=(await Promise.all(parts.map(async p=>{const r=await fetch(new URL(p,base));if(!r.ok)throw Error(`Falha ao carregar ${p}: ${r.status}`);return r.text()}))).join();
document.body.innerHTML=shell;
await import(new URL(./app.js,document.baseURI).href);
