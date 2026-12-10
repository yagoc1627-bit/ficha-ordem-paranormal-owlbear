const pieces=await Promise.all([fetch(new URL("./app-part-1.txt",document.baseURI)).then(r=>{if(!r.ok)throw Error("Falha no arquivo app 1");return r.text()}),fetch(new URL("./app-part-2.txt",document.baseURI)).then(r=>{if(!r.ok)throw Error("Falha no arquivo app 2");return r.text()}),fetch(new URL("./app-part-3.txt",document.baseURI)).then(r=>{if(!r.ok)throw Error("Falha no arquivo app 3");return r.text()}),fetch(new URL("./app-part-4.txt",document.baseURI)).then(r=>{if(!r.ok)throw Error("Falha no arquivo app 4");return r.text()}),fetch(new URL("./app-part-5.txt?v=2",document.baseURI)).then(r=>{if(!r.ok)throw Error("Falha no arquivo app 5");return r.text()})]);
let source=pieces.join("");
source=source.replace("import('./map.js')", "import(new URL('./map.js', document.baseURI).href)");
const moduleUrl=URL.createObjectURL(new Blob([source],{type:"text/javascript"}));
await import(moduleUrl);
setTimeout(()=>URL.revokeObjectURL(moduleUrl),0);
