/* Lit les tableaux « PRODUITS / PU / QTE » d'un fichier Excel .xlsx, sur l'appareil. */
'use strict';
const XL=(()=>{
  async function unzip(buf){const v=new DataView(buf),n=buf.byteLength;let e=-1;for(let i=n-22;i>=Math.max(0,n-66000);i--)if(v.getUint32(i,true)===0x06054b50){e=i;break}
    if(e<0)throw new Error('zip');const out={};let p=v.getUint32(e+16,true);
    for(let k=v.getUint16(e+10,true);k--;){if(v.getUint32(p,true)!==0x02014b50)throw new Error('zip');const m=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),us=v.getUint32(p+24,true),nl=v.getUint16(p+28,true),off=v.getUint32(p+42,true),name=new TextDecoder().decode(new Uint8Array(buf,p+46,nl));
      if(us<2e7)out[name]=async()=>{const s=off+30+v.getUint16(off+26,true)+v.getUint16(off+28,true),b=new Blob([new Uint8Array(buf,s,cs)]);return new Response(m?b.stream().pipeThrough(new DecompressionStream('deflate-raw')):b).text()};
      p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true)}return out}
  const xml=t=>new DOMParser().parseFromString(t,'application/xml');
  const all=(n,t)=>[...n.getElementsByTagNameNS('*',t)];
  const text=n=>all(n,'t').filter(t=>t.parentNode.localName!=='rPh').map(t=>t.textContent).join('');
  async function rows(buf){const z=await unzip(buf),S=z['xl/sharedStrings.xml']?all(xml(await z['xl/sharedStrings.xml']()),'si').map(text):[],out=[];
    for(const f of Object.keys(z).filter(k=>/^xl\/worksheets\/[^/]+\.xml$/.test(k)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))){out.push([]);
      for(const r of all(xml(await z[f]()),'row')){const o=[];all(r,'c').forEach((c,i)=>{const ref=(c.getAttribute('r')||'').match(/^[A-Z]+/);const k=ref?[...ref[0]].reduce((s,h)=>s*26+h.charCodeAt(0)-64,0)-1:i,t=c.getAttribute('t'),w=all(c,'v')[0]?.textContent;
          const x=t==='s'?S[+w]:t==='inlineStr'?text(c):t==='str'?w:w==null||w===''||t==='e'?null:+w;if(k<200&&x!=null&&x!=='')o[k]=typeof x==='string'?x.replace(/\s+/g,' ').trim():x});out.push(o)}}
    return out}
  const plain=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
  const num=x=>{if(typeof x==='number')return x>=0?x:null;const n=parseFloat(String(x??'').replace(/\s/g,'').replace(',','.'));return n>=0?n:null};
  const title=s=>s.toLowerCase().replace(/(^|[\s'-])\p{L}/gu,c=>c.toUpperCase());
  function parse(R){const M=[];let cur=null,col=null;
    for(const r of R){const T=r.map(x=>typeof x==='string'?plain(x):'');const k=T.findIndex(t=>/\bMARCHE\b/.test(t)&&!/^TOTA(L|UX)\b/.test(t));
      if(!r.length){col=null;continue}
      if(k>=0&&!T.some(t=>/^(PRODUITS?|DESIGNATIONS?|ARTICLES?)$/.test(t))&&num(r[k+1])==null){const m=r[k].match(/march[eé]\s+(?:de\s+|d['’]\s*)?(.+)$/i);cur={name:title((m?m[1]:r[k]).trim()).slice(0,40),items:[],total:null};M.push(cur);col=null;continue}
      const n=T.findIndex(t=>/^(PRODUITS?|DESIGNATIONS?|ARTICLES?)$/.test(t));
      if(n>=0){const f=re=>T.findIndex((t,i)=>i!==n&&re.test(t));col={n,pu:f(/^(PU|P\.U\.?|PRIX( UNITAIRE)?)$/),q:f(/^(QTES?|QUANTITES?)\.?$/)};if(!cur){cur={name:'',items:[],total:null};M.push(cur)}continue}
      if(!col||!cur)continue;const t=T[col.n]||T.find(Boolean)||'';
      if(/^(SOUS[- ])?TOTA(L|UX)\b/.test(t)){const x=r.slice(col.n+1).map(num).find(x=>x!=null);if(x!=null)cur.total=x;col=null;cur=null;continue}
      const pu=col.pu<0?null:num(r[col.pu]),q=col.q<0?null:num(r[col.q]);if(typeof r[col.n]==='string'&&(pu!=null||q!=null))cur.items.push({name:r[col.n].slice(0,120),pu,qte:q??0})}
    return M.filter(m=>m.items.length)}
  /* Unités proposées d'après le nom, modifiables dans la fiche du produit. */
  const U=[[/1\/4 carton/i,'quart de carton','boîte'],[/carton.*huile|huile.*carton/i,'carton','bidon'],[/huile/i,'bidon','litre'],[/sucre|tomate|sardine/i,'carton','boîte'],[/couscous|coquillette|spaghetti|p[aâ]tes/i,'carton','paquet'],[/mayonnaise|moutarde/i,'pot','pot entamé'],[/milo|lait|caf[eé]/i,'boîte','boîte entamée'],[/bouillon|cube/i,'paquet','cube'],[/savon.*douche/i,'savon','savon entamé'],[/savon.*pain/i,'carton','pain'],[/savon.*poudre/i,'carton','sachet'],[/savon.*liquide/i,'bidon','bidon entamé'],[/papier/i,'lot','rouleau'],[/\briz\b|oignon/i,'sac','kg'],[/\bail\b/i,'lot','tête'],[/gingembre/i,'lot','morceau'],[/ma[iï]s/i,'mesure','mesure entamée'],[/laurier|farine/i,'sachet','sachet entamé'],[/carton/i,'carton','unité']];
  const units=n=>{const u=U.find(u=>u[0].test(n));return{uFull:u?u[1]:'unité',uOpen:u?u[2]:'unité entamée'}};
  return{read:async b=>parse(await rows(b)),parse,units}})();
