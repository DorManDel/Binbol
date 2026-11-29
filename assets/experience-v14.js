/* BinBol v1.4: synchronized discovery, interactive help, compact structure & glyph prototyping.
   Does NOT substitute the conceptual demo for a measured compression codec. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const escape=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const help={
 value:['Value / Operand','The number to place into the selected register. SET R0, #27 assigns decimal 27 to R0. Here the operand field contains six bits, so its range is 0–63.'],
 endian:['Big-endian vs Little-endian','A 16-bit word such as 0x101B occupies two bytes. Big-endian stores 10 1B (most significant first); little-endian stores 1B 10. The word itself does not change.'],
 scenario:['What is a scenario?','Symbolic action runs a tiny educational instruction format. Shared dictionary replaces agreed phrases with IDs that both devices understand. These are different encodings.'],
 stage:['Pipeline steps','Each step shows what BinBol does with the meaning, with the machine representation on the other side. Select a step or use Next.'],
 dictionary:['Shared dictionary','Both computers must have the same dictionary version before sending tokens. Token IDs refer to agreed text; unknown messages are sent as raw UTF-8 in this demonstration.'],
 source:['Known Projects','Choose a familiar source-size example. The number of visual units is mathematical; we do not claim ROM files or byte storage shrink by this amount.'],
 bases:['Number bases','Base-N describes how many token values could be represented. A 16-bit token has 65,536 possible values, but that alone does not compress the file.'],
 benchmark:['Measured comparison','The original 200-byte workload and its measured codec sizes stay fixed. A what-if ID width is a separate theoretical calculation.'],
 bits:['Bitfield, decoder, registers','Edit the sixteen bits, pack them into bytes, select endianness, inspect decoder fields, then execute the supported SET instruction in a safe browser VM.'],
 glyph:['Glyph Container','A glyph is a visual symbol. Colors and backgrounds add visual choices, but do not add free information to a stored byte stream. Each option needs an explicitly defined encoding.']
};
let tip;
function explain(kind,target){const [title,body]=help[kind]||['BinBol', 'An interactive representation of the same information'];if(!tip){tip=document.createElement('div');tip.className='bb-tip-box';tip.setAttribute('role','dialog');tip.setAttribute('aria-label','Explain concept');document.body.append(tip)}
 tip.replaceChildren();const close=document.createElement('button');close.type='button';close.setAttribute('aria-label','Close explanation');close.textContent='×';close.onclick=()=>tip.hidden=true;const strong=document.createElement('strong');strong.textContent=title;const p=document.createElement('p');p.textContent=body;tip.append(close,strong,p);tip.hidden=false;
 const r=target.getBoundingClientRect();tip.style.left=Math.max(12,Math.min(innerWidth-390,r.left))+'px';tip.style.top=Math.max(10,Math.min(innerHeight-195,r.bottom+8))+'px';}
function helpInline(node,kind){if(!node||node.querySelector('.bb-what-help'))return;const b=document.createElement('button');b.type='button';b.className='bb-what-help';b.dataset.explain=kind;b.textContent='?';b.setAttribute('aria-label','Explain '+kind);node.append(b)}
function initHelp(){document.addEventListener('click',e=>{const target=e.target.closest('[data-explain]');if(target){e.preventDefault();e.stopPropagation();explain(target.dataset.explain,target);return}if(tip&&!tip.hidden&&!e.target.closest('.bb-tip-box'))tip.hidden=true},true);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&tip)tip.hidden=true});
 document.querySelectorAll('[data-stage],[data-route],[data-explore-tab]').forEach(x=>{const t=x.textContent.trim();if(t)x.title=t+' — click to explore'});
 helpInline(document.querySelector('#screen-lab .selector-group'),'scenario');helpInline($('screen-explorer')?.querySelector('.v11-block-title'),'source');helpInline($('screen-lab')?.querySelector('.bb-lab-stage-intro'),'stage');}
const PHRASE='player.health -= damage;\n';
function sampleSource(){const input=$('v11MessageInput');if(!input)return;input.value=PHRASE.repeat(8);input.dispatchEvent(new Event('input',{bubbles:true}));}
function toHex(bytes,n=32){return Array.from(bytes.slice(0,n),x=>x.toString(16).padStart(2,'0').toUpperCase()).join(' ')+(bytes.length>n?' …':'')}
function networkTransform(input){const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});const raw=enc.encode(input);let bytes,mode,tokens=0,restored;
 if(input&&input===PHRASE.repeat(input.split(PHRASE).length-1)&&input.endsWith(PHRASE)){
  tokens=input.length/PHRASE.length;
  if(tokens<=250){bytes=new Uint8Array([0x42,0x42,0x01,tokens,...Array.from({length:tokens*2},(_,i)=>i%2===0?0:1)]);mode='Dictionary demo · ID 01';restored=PHRASE.repeat(tokens);}
 }
 if(!bytes){bytes=new Uint8Array(4+raw.length);bytes.set([0x42,0x42,0x00,raw.length&255],0);bytes.set(raw,4);mode='Raw UTF-8 · no matching token';restored=dec.decode(bytes.slice(4));}
 return {raw,bytes,restored,mode,tokens,pass:restored===input};
}
function initNetwork(){const input=$('v11MessageInput'),details=$('v11NetworkFold');if(!input||!details)return;
 const editor=$('v11MessageInput')?.closest('.v11-block')||input.parentNode;
 const mini=document.createElement('div');mini.className='bb-net-actions';mini.innerHTML='<button type="button" id="bbLoadDictionarySample">Load repeated command example</button><button type="button" id="bbNetworkOpen">Open transfer diagram</button><output id="bbNetworkSummary" aria-live="polite"></output>';input.after(mini);
 const box=document.createElement('div');box.className='bb-network-lab';box.id='bbNetworkLab';box.innerHTML=`<div class="bb-network-lab-head"><strong>One message, two computers — inspect every step</strong><small>Local simulation · no network requests</small></div><div class="bb-net-grid"><div class="bb-net-machine" id="bbNetA"><b>Computer A · Sender</b><span id="bbNetAMode">Checks its registry</span><code id="bbNetASource">Source</code></div><div class="bb-net-wire" id="bbNetWire"><span>Encoded packet</span><div class="bb-flow">◈ ⟶ ◈</div><code id="bbNetPacket">—</code></div><div class="bb-net-machine" id="bbNetB"><b>Computer B · Receiver</b><span id="bbNetStatus">Uses same registry</span><code id="bbNetDecoded">—</code></div></div><div class="bb-net-actions"><button type="button" class="bb-accent" id="bbNetPlay">▶ Animate packet</button><button type="button" id="bbNetStep">Next step</button><output id="bbNetMetric" aria-live="polite"></output></div>`;
 details.after(box);
 // The old schematic was static. The synchronized cards above replace it; retain details for source explanation only.
 details.hidden=true;
 let step=0,model;
 function draw(){model=networkTransform(input.value);$('bbNetAMode').textContent=model.mode;$('bbNetASource').textContent=input.value.slice(0,105)||'—';$('bbNetPacket').textContent=toHex(model.bytes,20);$('bbNetDecoded').textContent=model.restored.slice(0,105)||'—';$('bbNetStatus').textContent=model.pass?'Decoded matches input · PASS':'Mismatch · FAIL';$('bbNetMetric').textContent=`${model.raw.length} raw B → ${model.bytes.length} demo packet B · ${model.pass?'PASS':'FAIL'}`;$('bbNetworkSummary').textContent=model.mode+' • '+model.bytes.length+' B teaching frame';highlight(step)}
 function highlight(i){['bbNetA','bbNetWire','bbNetB'].forEach((id,j)=>$(id).classList.toggle('bb-active',j===i))}
 let timer;
 function play(){clearInterval(timer);step=0;draw();timer=setInterval(()=>{step=(step+1)%3;highlight(step);if(step===2)clearInterval(timer)},600)}
 $('bbNetPlay').onclick=play;$('bbNetStep').onclick=()=>{step=(step+1)%3;highlight(step)};
 $('bbLoadDictionarySample').onclick=()=>{sampleSource();step=0;draw()};$('bbNetworkOpen').onclick=()=>box.scrollIntoView({block:'nearest',behavior:'smooth'});
 $('v11ReplayNetwork')?.addEventListener('click',play);input.addEventListener('input',()=>{clearInterval(timer);step=0;draw()});draw();
}
function initLab(){const bar=$('labSteps'),layout=$('screen-lab');if(!bar||!layout)return;
 const label=$('operandBox');if(label)helpInline(label,'value');
 const panel=document.createElement('div');panel.className='bb-inline-bitfield';panel.innerHTML='<span>Live word: <code id="bbCompactWord">0001 00 0000 011011</code></span><button type="button" id="bbShowBits">Inspect bits, bytes & registers ↓</button>';
 const existing=$('advancedDrawer');if(existing){existing.before(panel);const mem=$('bbMemoryLab');$('bbShowBits').onclick=()=>{if(mem){mem.open=!mem.open;if(mem.open)mem.scrollIntoView({block:'nearest',behavior:'smooth'})}};}
 const original=$('operandValue');const memory=$('bbOperand');if(original&&memory){original.addEventListener('input',()=>{const n=Number(original.value)||0;try{window.BinBolMemoryLab?.setOperand(n)}catch{};draw()});}
 const next=$('stageNext');next?.addEventListener('click',draw);bar.addEventListener('click',()=>setTimeout(draw,0));
 function draw(){const n=Number(original?.value||27);$('bbCompactWord').textContent=(0x1000|(n&63)).toString(2).padStart(16,'0').replace(/^(....)(..)(....)(......)$/,'$1 $2 $3 $4');}
 setTimeout(draw,250);
 const titles=['What you want to do','Find the registered glyph','Pack fields into bytes','Store or transmit data','Read the ID and fields','Execute or expand meaning','Render the outcome','Verify reconstructed bytes'];
 new MutationObserver(()=>{bar.querySelectorAll('button').forEach((b,i)=>{b.title=titles[i]||'Inspect stage';b.setAttribute('aria-label',`${i+1}. ${titles[i]||'Stage'}`)})}).observe(bar,{childList:true});
}
function initExplorer(){const root=$('screen-explorer');if(!root)return;
 const art=$('v11ProjectArtwork');if(art){ // user rejected invented project art: leave a clear approval placeholder
  art.classList.add('bb-project-pending');art.textContent='Artwork selection pending';
  const watcher=new MutationObserver(()=>{if(art.querySelector('svg')){art.replaceChildren(document.createTextNode('Artwork selection pending'))}});watcher.observe(art,{childList:true});
 }
 const file=$('v11LocalFile');const pick=$('screen-explorer')?.querySelector('.bb-test-file-button');if(file&&pick)pick.textContent='＋ Analyze a local file';
 const tabs=root.querySelector('.v11-explorer-tabs');if(tabs){const note=document.createElement('p');note.className='bb-explorer-compare-head';note.textContent='Choose a project, or compare bases and measured compression side by side.';tabs.after(note);tabs.querySelectorAll('button').forEach(b=>b.title=b.textContent.trim().includes('Known')?'Example ROM sizes — compare theoretical display units':'Bases and codec benchmarks (different metrics)');}
}
function initResearch(){const root=$('screen-research');if(!root)return;const plan=root.querySelector('[data-section="roadmap"]');if(!plan)return;const details=document.createElement('details');details.className='bb-research-plan';const summ=document.createElement('summary');summ.textContent='Research plan · implemented, planned, unverified';details.append(summ);plan.before(details);details.append(plan);}
function initForge(){const tiles=$('bbGlyphTiles'),bg=$('bbGlyphBg'),sequence=$('bbGlyphSequence'),mode=$('bbGlyphBgMode'),colors=$('bbTileColors');if(!tiles||!bg||!sequence||!mode||!colors)return;
 let own=['#143e43','#203d62','#34264c','#083441'];try{const x=JSON.parse(localStorage.getItem('binbol:forge:tiles:v14')||'[]');if(Array.isArray(x)&&x.length===4)own=x}catch{}
 colors.innerHTML=own.map((c,i)=>`<label>${i+1} <input type="color" data-tile-bg="${i}" value="${c}" aria-label="Background for symbol ${i+1}"></label>`).join('');
 function render(){const individual=mode.value==='individual';colors.hidden=!individual;tiles.classList.toggle('bb-individual',individual);tiles.style.backgroundColor=individual?'transparent':bg.value;tiles.querySelectorAll('span').forEach((s,i)=>{s.style.backgroundColor=individual?own[i%4]:'transparent'});try{localStorage.setItem('binbol:forge:tiles:v14',JSON.stringify(own))}catch{}}
 mode.addEventListener('change',render);bg.addEventListener('input',render);sequence.addEventListener('input',()=>setTimeout(render,0));colors.addEventListener('input',e=>{if(e.target.dataset.tileBg!==undefined){own[Number(e.target.dataset.tileBg)]=e.target.value;render()}});render();
 const grid=$('bbPixelGrid');if(!grid)return;const pixels=Array(64).fill(false);grid.innerHTML=Array.from({length:64},(_,i)=>`<button type="button" data-pixel="${i}" aria-pressed="false" aria-label="Pixel row ${Math.floor(i/8)+1} column ${i%8+1}"></button>`).join('');
 const draw=()=>{grid.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(pixels[i])));$('bbPixelCount').textContent=pixels.filter(Boolean).length+' pixels'};
 grid.addEventListener('click',e=>{const btn=e.target.closest('[data-pixel]');if(!btn)return;const i=Number(btn.dataset.pixel);pixels[i]=!pixels[i];draw()});$('bbPixelClear').onclick=()=>{pixels.fill(false);draw()};$('bbPixelExport').onclick=()=>{const rect=pixels.flatMap((yes,i)=>yes?[`<rect x="${i%8}" y="${Math.floor(i/8)}" width="1" height="1"/>`]:[]).join('');const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges" fill="#48f9d2">${rect}</svg>`;const blob=new Blob([svg],{type:'image/svg+xml'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.download='binbol-custom-glyph.svg';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)};
}
function init(){initHelp();initNetwork();initLab();initExplorer();initResearch();initForge();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
