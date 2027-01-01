/* Lecture d'une facture sur l'appareil : image -> texte -> lignes -> rapprochement avec les produits attendus. */
'use strict';
const OCR=(()=>{
  const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const STOP=new Set(['de','du','des','la','le','les','l','d','en','ou','et','a','un','une','carton','cartons','petit','format','lot','sac']);
  const lev=(a,b)=>{let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
  const sim=(a,b)=>{if(a===b)return 1;const m=Math.max(a.length,b.length);if(m<4||/\d/.test(a+b))return 0;const s=1-lev(a,b)/m;return s>=.66?s:0};
  const words=s=>norm(s).replace(/(\d)([a-z])/g,'$1 $2').replace(/([a-z])(\d)/g,'$1 $2').split(' ').filter(Boolean);
  function score(name,text){const t=words(text);let w=words(name).filter(x=>!STOP.has(x)&&x.length>1||/^\d$/.test(x));if(!w.length)w=words(name);
    const k=w.findIndex(x=>!/\d/.test(x));let got=0,sum=0;
    w.forEach((x,i)=>{const p=i===k?3:/\d/.test(x)?.5:1;sum+=p;got+=p*Math.max(0,...t.map(y=>sim(x,y)))});
    return Math.max(0,...(k<0?[1]:t.map(y=>sim(w[k],y))))?got/sum:0}
  /* Toutes les façons de grouper « 2 1 300 2 600 », y compris avec l'espace des milliers. */
  function groups(tok){const out=[];(function go(i,acc){if(out.length>400)return;if(i===tok.length)return void out.push(acc);let s=tok[i].v,j=i;go(i+1,[...acc,{v:+s,i,j:i}]);
      if(/^[1-9]\d{0,2}$/.test(s))while(tok[j+1]&&tok[j+1].glue&&/^\d{3}$/.test(tok[j+1].v)){s+=tok[++j].v;go(j+1,[...acc,{v:+s,i,j}])}})(0,[]);return out}
  function numbers(line){const tok=[];let end=-1;for(const m of line.matchAll(/\d+(?:[.,]\d+)*/g)){let v=m[0];
      v=/^\d{1,3}([.,]\d{3})+$/.test(v)?v.replace(/[.,]/g,''):v.replace(',','.');if(isNaN(+v))continue;
      tok.push({v,glue:end>=0&&/^\s{1,2}$/.test(line.slice(end,m.index)),at:m.index,end:m.index+m[0].length});end=m.index+m[0].length}
    return tok.slice(-7)}
  function amounts(line){const tok=numbers(line);if(!tok.length)return null;let best=null;
    for(const g of groups(tok)){const mt=g[g.length-1];for(let a=0;a<g.length-1;a++)for(let b=a+1;b<g.length-1;b++){const q=g[a].v,p=g[b].v;
        if(q>0&&p>=25&&q<1000&&Math.abs(q*p-mt.v)<.5){const r=(b-a===1?2:0)+(b===g.length-2?4:0)+(mt.v>=1000?1:0)+b/10;if(!best||r>best.r)best={r,qte:q,pu:p,mt:mt.v,sure:true,at:tok[g[a].i].at}}}}
    if(best)return best;
    /* pas de calcul exact : on propose, l'application demandera de relire */
    const g=groups(tok).filter(x=>x[x.length-1].v>=25).sort((a,b)=>a.length-b.length)[0];if(!g)return null;
    const L=g[g.length-1].v,prev=g.length>1?g[g.length-2].v:null;
    if(prev>=25&&prev<=L){const q=g.length>2&&g[g.length-3].v>0&&g[g.length-3].v<1000?g[g.length-3].v:L%prev===0?L/prev:null;return{qte:q,pu:prev,mt:L,sure:false,at:tok[0].at}}
    if(prev>0&&prev<25)return{qte:prev,pu:L/prev>=25&&g.length===2?null:L,mt:L,sure:false,at:tok[0].at};
    return{qte:null,pu:null,mt:L,sure:false,at:tok[0].at}}
  function parse(text,names){const lines=String(text).split(/\n+/).map(s=>s.replace(/[|_[\]{}]/g,' ').replace(/(\d)[oO](?=[\doO\s]|$)/g,'$10').replace(/(\d)[oO]/g,'$10').trim()).filter(Boolean);
    let total=null;const cand=[];
    for(const l of lines){const n=norm(l);
      if(/\b(total|net a payer|montant a payer|somme)\b/.test(n)){if(/prix|designation|produit|quantite/.test(n))continue;const t=numbers(l);if(t.length){const g=groups(t).filter(x=>x[x.length-1].v>=25).sort((a,b)=>a.length-b.length)[0];if(g)total=Math.max(total||0,g[g.length-1].v)}continue}
      if(/\b(tel|telephone|facture|recu|date|rccm|ifu|client|cotonou)\b/.test(n)||/\d{1,2}[/-]\d{1,2}[/-]\d{2,4}/.test(l)||(l.match(/[a-zà-ÿ]/gi)||[]).length<2)continue;
      const a=amounts(l);if(a)cand.push({l,a,k:cand.length})}
    const pairs=[];cand.forEach(c=>names.forEach((n,i)=>{const s=score(n,c.l);if(s>=.55)pairs.push({c,i,s})}));pairs.sort((x,y)=>y.s-x.s);
    const used=new Set(),hit=new Map();for(const p of pairs)if(!used.has(p.i)&&!hit.has(p.c.k)){used.add(p.i);hit.set(p.c.k,p.i)}
    const clean=c=>{let d=c.l.slice(0,c.a.at).trim();if((d.match(/[a-zà-ÿ]/gi)||[]).length<2)d=c.l.replace(/^[\d\s.,x]+/i,'').replace(/[\d\s.,]+$/,'');return d.replace(/[\s:;.,x×=-]+$/i,'')||c.l};
    return{total,lignes:cand.filter(c=>hit.has(c.k)||c.a.sure).map(c=>({ref:hit.get(c.k)??null,designation:clean(c),quantite:c.a.qte,prix_unitaire:c.a.pu,montant:c.a.mt,sur:c.a.sure}))}}
  /* Gris + éclairage égalisé, pour les photos avec des ombres. */
  async function prep(blob){const b=await createImageBitmap(blob),k=Math.min(2.5,2000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);
    const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0,c.width,c.height);const s=document.createElement('canvas');s.width=Math.max(1,c.width>>5);s.height=Math.max(1,c.height>>5);const y=s.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,0,0,s.width,s.height);
    const e=document.createElement('canvas');e.width=c.width;e.height=c.height;const z=e.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(s,0,0,c.width,c.height);
    const I=x.getImageData(0,0,c.width,c.height),d=I.data,m=z.getImageData(0,0,c.width,c.height).data;
    for(let i=0;i<d.length;i+=4){const g=.3*d[i]+.59*d[i+1]+.11*d[i+2],f=.3*m[i]+.59*m[i+1]+.11*m[i+2];d[i]=d[i+1]=d[i+2]=Math.max(0,Math.min(255,(g/Math.max(f,40)-.45)*420))}
    x.putImageData(I,0,0);return c}
  let worker=null,tell=()=>{};
  const script=()=>self.Tesseract?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='ocr/tesseract.min.js';s.onload=ok;s.onerror=()=>{s.remove();no(new Error('script'))};document.head.append(s)});
  async function stop(){const w=worker;worker=null;if(w)try{await(await w).terminate()}catch{}}
  async function read(blobs,names,progress){tell=progress;await script();const u=p=>new URL(p,document.baseURI).href;
    worker??=Tesseract.createWorker('fra',1,{workerPath:u('ocr/worker.min.js'),corePath:u('ocr/tesseract-core-simd-lstm.wasm.js'),langPath:u('ocr'),workerBlobURL:false,logger:m=>m.status==='recognizing text'&&tell(m.progress)});
    const mine=worker;try{const w=await mine;await w.setParameters({tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'});let t='';for(const b of blobs)t+=(await w.recognize(await prep(b))).data.text+'\n';return{...parse(t,names),texte:t}}catch(e){if(worker===mine)await stop();throw e}}
  return{read,parse,stop}})();
if(typeof module!=='undefined')module.exports=OCR;
