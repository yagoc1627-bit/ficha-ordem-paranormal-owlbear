const base=new URL('./',document.baseURI);
async function load(){const chunks=await Promise.all(["./map-part01.txt", "./map-part02.txt", "./map-part03.txt", "./map-part04.txt", "./map-part05.txt", "./map-part06.txt"].map(async p=>{const r=await fetch(new URL(p,base));if(!r.ok)throw Error(`Falha ao carregar ${p}: ${r.status}`);return r.text()}));const u=URL.createObjectURL(new Blob([chunks.join('')],{type:'text/javascript'}));try{return await import(u)}finally{URL.revokeObjectURL(u)}}
const impl=await load();
export const createMap=(...args)=>impl.createMap(...args);
export const worldToScreen=(...args)=>impl.worldToScreen(...args);
export const screenToWorld=(...args)=>impl.screenToWorld(...args);
export const raySegmentDistance=(...args)=>impl.raySegmentDistance(...args);
export const visibilityPolygon=(...args)=>impl.visibilityPolygon(...args);
