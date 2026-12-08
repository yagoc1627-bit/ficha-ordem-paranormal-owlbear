const parts = await Promise.all(Array.from({length: 4}, async (_, i) => { const r = await fetch(new URL(`obr-sdk-part-${i+1}.txt`, import.meta.url)); if (!r.ok) throw new Error('Falha ao carregar SDK'); return r.text(); }));
const bytes = Uint8Array.from(atob(parts.join('')), c => c.charCodeAt(0));
const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
const code = await new Response(stream).text();
const blob = URL.createObjectURL(new Blob([code], {type: 'text/javascript'}));
let sdk; try { sdk = await import(blob); } finally { URL.revokeObjectURL(blob); }
export const O = sdk.O, w = sdk.w;
