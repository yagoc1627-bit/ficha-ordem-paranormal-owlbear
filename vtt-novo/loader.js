const parts = await Promise.all([1,2,3,4,5].map(async n => { const r = await fetch(`app-part-${n}.txt`); if (!r.ok) throw new Error(`Falha ao carregar parte ${n}`); return r.text(); }));
const url = URL.createObjectURL(new Blob([parts.join("")], {type:"text/javascript"}));
await import(url);
