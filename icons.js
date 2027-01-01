/* Icônes dessinées pour l'application : traits de 24 x 24, couleur du texte. */
'use strict';
const ICONS={
stock:'<path d="M3.500 8 12 3.500 20.500 8v8.500L12 21l-8.500-4.500z"/><path d="M3.500 8 12 12.500 20.500 8M12 12.500V21M7.700 5.800l8.500 4.500"/>',
basket:'<path d="M3 10h18l-1.800 8.600a1.800 1.800 0 0 1-1.800 1.400H6.600a1.800 1.800 0 0 1-1.800-1.400zM7.500 10l3-6M16.500 10l-3-6M9 13.500v3M12 13.500v3M15 13.500v3"/>',
ask:'<path d="M5 3.500h9.500L19 8v12.500H5zM14 3.500V8.500h5M8.500 12.500h7M8.500 16h4"/>',
bill:'<path d="M5 3.500 7.300 5l2.400-1.500L12 5l2.300-1.500L16.700 5 19 3.500v17L16.700 19l-2.400 1.500L12 19l-2.300 1.500L7.300 19 5 20.500z"/><path d="m8.800 12 2.300 2.300 4.200-4.600"/>',
gear:'<path d="M4 7h8M17 7h3M4 17h3M12 17h8"/><circle cx="14.500" cy="7" r="2.500"/><circle cx="9.500" cy="17" r="2.500"/>',
cloud:'<path d="M7 18.500a4.300 4.300 0 0 1-.6-8.600 5.800 5.800 0 0 1 11-.9 4.800 4.800 0 0 1-.4 9.500z"/>',
sync:'<path d="M4.500 11a7.700 7.700 0 0 1 13.400-4L20 9M20 4v5h-5M19.500 13a7.700 7.700 0 0 1-13.400 4L4 15M4 20v-5h5"/>',
plus:'<path d="M12 5v14M5 12h14"/>',pen:'<path d="m4 20 1-4.500L16 4.500l3.500 3.500L8.500 19zM13.500 7l3.500 3.500"/>',
table:'<path d="M4 4.500h16v15H4zM4 9.500h16M4 14.500h16M10 4.500v15"/>',share:'<path d="M12 15V3.500M7.500 8 12 3.500 16.500 8M5 12.500v8h14v-8"/>',
save:'<path d="M12 3.500V15M7.500 10.500 12 15l4.500-4.500M5 15.500v5h14v-5"/>',chat:'<path d="M4 20.500 5.300 16A8.300 8.300 0 1 1 8.500 19z"/><path d="M8.500 10.500h7M8.500 13.500h4.500"/>',
cam:'<path d="M3.500 7.500h4L9 5h6l1.500 2.500h4v12h-17z"/><circle cx="12" cy="13" r="3.500"/>',img:'<path d="M4 5h16v14H4zM4 16l4.500-4.500L13 16l2.500-2.500L20 17"/><circle cx="15.500" cy="9" r="1.300"/>',
scan:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9.500h8M8 12.500h8M8 15.500h5"/>',hand:'<path d="M4 7h16v10H4zM7.500 10.500h.01M11 10.500h.01M14.500 10.500h.01M8 14h8"/>',
lock:'<path d="M5.500 11h13v9.500h-13zM8.500 11V7.500a3.500 3.500 0 0 1 7 0V11M12 14.500V17"/>',key:'<circle cx="8" cy="15.500" r="4"/><path d="m11 12.500 8.500-8.500M16 7.500l3 3"/>',
bin:'<path d="M4.500 7h15M9 7V4h6v3M6.500 7l1 13.500h9l1-13.500M10.300 11v5.500M13.700 11v5.500"/>',ok:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',find:'<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',back:'<path d="M10.500 5 4 12l6.500 7M4.500 12H20"/>',
/* produits */
oil:'<path d="M10 3h4v4l2.500 3.500V21h-9V10.500L10 7zM7.500 13.500h9M7.500 18h9"/>',tin:'<ellipse cx="12" cy="5.500" rx="6" ry="2"/><path d="M6 5.500v13c0 1.100 2.700 2 6 2s6-.9 6-2v-13M6 10c0 1.100 2.700 2 6 2s6-.9 6-2"/>',
fish:'<path d="M3 12c3-5 9.500-6 13.500-1L21 7.500v9L16.500 13C12.500 18 6 17 3 12zM7.500 11h.01"/>',sack:'<path d="M8 3.500h8L14.500 7h-5zM9.500 7C5 10 4.500 20.500 7 20.500h10c2.500 0 2-10.500-2.500-13.500M9.500 13.500h5"/>',
jar:'<path d="M7.500 3.500h9V7h-9zM8 7c-2 1-2.500 2-2.500 4v9.500h13V11c0-2-.5-3-2.500-4M5.500 12.500h13M5.500 17h13"/>',pasta:'<path d="M6 3.500h12v17H6zM9 8v8.500M12 8v8.500M15 8v8.500M6 6h12"/>',
cube:'<path d="M4 12h7v7H4zM13 12h7v7h-7zM8.500 5h7v7h-7z"/>',cup:'<path d="M5 8h11.500v7a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5zM16.500 10H18a2.300 2.300 0 0 1 0 5h-1.500M9 2.500v2.500M12.500 2.500v2.500"/>',
soap:'<rect x="3.500" y="11" width="17" height="8.500" rx="3.500"/><path d="M8.500 15.300h7"/><circle cx="9" cy="6" r="2"/><circle cx="14.500" cy="5" r="1.300"/>',spray:'<path d="M8.500 9h6v3l1.500 2v6.500H7V14l1.500-2zM9.500 9V5h6l1.500 2.500M19.500 4.500h.01M20.500 7.500h.01"/>',
roll:'<ellipse cx="8.500" cy="8" rx="4.500" ry="4.500"/><circle cx="8.500" cy="8" r="1.300"/><path d="M8.500 3.500H17c2 0 3.500 2 3.500 4.500v12.500H13V8M4 8v7.500c0 2 2 3.500 4.500 3.500H13"/>',
bulb:'<path d="M12 7c-5 2-7.500 5-7.500 8s3 5.500 7.500 5.500 7.500-2.500 7.500-5.500-2.500-6-7.500-8zM12 7V3M12 7c-2.500 4-2.500 9 0 13.500M12 7c2.500 4 2.500 9 0 13.500"/>',leaf:'<path d="M5 19.500C4 9.500 10 4 20 4c0 10-5 16-13.500 14M5 20.500c1.500-5 4.500-8.500 9-11"/>',
corn:'<path d="M12 3c-3 2-4 6-3.500 11.500h7C16 9 15 5 12 3zM8.500 11C5 12 4.500 17 12 21c7.500-4 7-9 3.500-10M12 5v9.500M9 10.500h6"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||ICONS.stock}</svg>`;
const KIND=[[/savon.*(liquide|poudre)|javel|lessive|d[ée]tergent/i,'spray','b'],[/savon|gel|shampo/i,'soap','b'],[/papier|mouchoir/i,'roll','b'],[/huile|vinaigre/i,'oil','y'],[/sardine|poisson|thon/i,'fish','r'],[/tomate|conserve/i,'tin','r'],[/mayo|moutarde|confiture/i,'jar','y'],[/spaghetti|coquillette|p[aâ]tes|macaroni/i,'pasta','y'],[/sucre|cube|bouillon/i,'cube','r'],[/milo|lait|caf[ée]|th[ée]\b/i,'cup','r'],[/ma[iï]s/i,'corn','y'],[/ail\b|oignon|gingembre|[ée]chalote/i,'bulb','g'],[/laurier|persil|l[ée]gume|feuille/i,'leaf','g'],[/riz|farine|couscous|gari|semoule|haricot/i,'sack','y']];
const pic=n=>{const k=KIND.find(k=>k[0].test(n))||[0,'stock','r'];return`<span class="av ${k[2]}">${ic(k[1])}</span>`};
