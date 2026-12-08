const base=new URL(".",import.meta.url);
(async()=>{
 const parts=await Promise.all([1,2,3,4].map(async i=>{const r=await fetch(new URL(`parte${i}.txt`,base));if(!r.ok)throw Error("Falha ao carregar a ficha");return r.text()}));
 const bin=atob(parts.join(""));const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
 const js=await new Response(stream).text(); const u=URL.createObjectURL(new Blob([js],{type:"text/javascript"}));
 try { await import(u); } finally { URL.revokeObjectURL(u); }
})().catch(e=>{console.error(e);document.body.textContent="Não foi possível carregar a ficha."});