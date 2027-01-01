/* Fichier partagé entre appareils (par exemple dans OneDrive). Le navigateur garde l'accès au fichier choisi ; aucun compte n'est demandé. */
'use strict';
const FileLink=(()=>{
  const can=typeof showOpenFilePicker==='function'&&typeof showSaveFilePicker==='function', NAME='gestion-ravit-donnees.json';
  const types=[{description:'Données Gestion Ravit',accept:{'application/json':['.json']}}];
  const idb=(mode,f)=>new Promise((ok,no)=>{const r=indexedDB.open('ravit',1);r.onupgradeneeded=()=>r.result.createObjectStore('h');r.onerror=()=>no(r.error);r.onsuccess=()=>{const t=r.result.transaction('h',mode),q=f(t.objectStore('h'));t.oncomplete=()=>{r.result.close();ok(q.result)};t.onerror=()=>{r.result.close();no(t.error)}}});
  let h=null;
  return{can,get name(){return h?.name||''},get on(){return!!h},
    async load(){if(can)try{h=await idb('readonly',s=>s.get('file'))||null}catch{}return!!h},
    async create(){h=await showSaveFilePicker({suggestedName:NAME,types});await idb('readwrite',s=>s.put(h,'file'))},
    async open(){[h]=await showOpenFilePicker({types,multiple:false});await idb('readwrite',s=>s.put(h,'file'))},
    async forget(){h=null;try{await idb('readwrite',s=>s.delete('file'))}catch{}},
    async allowed(ask){const o={mode:'readwrite'};if(!h.queryPermission)return true;let p=await h.queryPermission(o);if(p!=='granted'&&ask)p=await h.requestPermission(o);return p==='granted'},
    read:async()=>(await h.getFile()).text(),
    async write(t){const w=await h.createWritable();try{await w.write(t);await w.close()}catch(e){try{await w.abort()}catch{}throw e}}}})();
