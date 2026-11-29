/* BinBol v1.1 — additive public examples. Original v0.8 labs and approved Home remain intact. */
(()=>{'use strict';
const q=id=>document.getElementById(id);
const svg={
  blocks:'<svg viewBox="0 0 100 100"><rect x="13" y="13" width="74" height="74" rx="9"/><path d="M13 38h74M13 63h74M38 13v74M63 13v74"/><path d="m27 23 2 2m48 51 2 2"/></svg>',
  mushroom:'<svg viewBox="0 0 100 100"><path d="M18 47c0-24 15-36 32-36s32 12 32 36Z"/><path d="M32 47v19c0 19 36 19 36 0V47"/><path d="M39 53v11m22-11v11"/><circle cx="34" cy="34" r="7"/><circle cx="66" cy="34" r="7"/></svg>',
  ball:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="37"/><path d="M13 50h74"/><circle cx="50" cy="50" r="13"/><circle cx="50" cy="50" r="5"/></svg>',
  rocket:'<svg viewBox="0 0 100 100"><path d="M50 9c15 17 21 33 21 54H29C29 42 35 26 50 9Z"/><path d="M29 50 17 67v13l12-9m42-21 12 17v13l-12-9M42 70l-5 14m13-14v20m8-20 5 14"/><circle cx="50" cy="38" r="9"/></svg>',
  terminal:'<svg viewBox="0 0 100 100"><rect x="10" y="18" width="80" height="64" rx="9"/><path d="m25 40 14 10-14 10m21 0h28M10 31h80"/></svg>',
  file:'<svg viewBox="0 0 100 100"><path d="M28 8h30l19 20v62H28Z"/><path d="M58 8v20h19M39 49h28M39 63h28"/></svg>'
};
const examples=[
 {id:'tetris',name:'Tetris',detail:'Game Boy · sample 32 KiB',size:32768,display:'32 KiB',art:'blocks',label:'Tetris (Game Boy)'},
 {id:'mario',name:'Super Mario Land',detail:'Game Boy · sample 64 KiB',size:65536,display:'64 KiB',art:'mushroom',label:'Super Mario Land'},
 {id:'pokemon',name:'Pokémon Red',detail:'Game Boy · sample 1 MiB',size:1048576,display:'1 MiB',art:'ball',label:'Pokémon Red'},
 {id:'apollo',name:'Apollo AGC',detail:'Fixed memory · 72 KiB',size:73728,display:'72 KiB',art:'rocket',label:'Apollo AGC — fixed rope memory'},
 {id:'linux',name:'Linux kernel',detail:'30.96M LOC · no byte size',size:null,display:'30.96M LOC',art:'terminal',label:'Linux 7.3 — source-code line count'}
];
const fmt=n=>Math.round(n).toLocaleString('en-US');
const pendingCounts=new WeakMap();
const countTo=(node,to)=>{if(!node)return;if(pendingCounts.has(node))cancelAnimationFrame(pendingCounts.get(node));const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced){node.textContent=fmt(to);return}const from=Number(node.dataset.prev??to),t0=performance.now();function tick(now){const d=Math.min(1,(now-t0)/650);node.textContent=fmt(from+(to-from)*(1-Math.pow(1-d,3)));if(d<1)pendingCounts.set(node,requestAnimationFrame(tick));else pendingCounts.delete(node)}node.dataset.prev=to;pendingCounts.set(node,requestAnimationFrame(tick))};
let selected='tetris';
function renderExample(ex){selected=ex.id;
 q('v11Projects').innerHTML=examples.map(e=>`<button type="button" class="v11-project" data-example="${e.id}" aria-pressed="${e.id===selected}"><span class="v11-project-symbol">${svg[e.art]}</span><span><b>${e.name}</b><small>${e.detail}</small></span></button>`).join('');
 q('v11ProjectArtwork').innerHTML=svg[ex.art];q('v11ProjectLabel').textContent=ex.label;
 if(ex.size===null){q('v11ProjectPercent').textContent='Not measured';q('v11Original').textContent=ex.display;q('v11Bits').textContent='—';q('v11Tokens').textContent='—';q('v11ProjectExplanation').textContent='Lines of code are not bytes. Choose a specific source archive to analyze its file size.';q('v11TokenBar').style.width='0%';return;}
 const bits=ex.size*8,tokens=Math.ceil(bits/16),percent=(1-tokens/bits)*100;
 q('v11ProjectPercent').textContent=percent.toFixed(2)+'%';q('v11Original').textContent=ex.display;
 countTo(q('v11Bits'),bits);countTo(q('v11Tokens'),tokens);
 q('v11ProjectExplanation').textContent=`${fmt(bits)} individual binary digits versus ${fmt(tokens)} idealized 16-bit visual tokens. The original ${fmt(ex.size)} bytes do not shrink.`;
 q('v11TokenBar').style.width=(100* tokens/bits).toFixed(2)+'%';
}
function renderLocalFile(file){if(!file)return;const n=file.size,bits=n*8,tokens=Math.ceil(bits/16);
 q('v11Projects').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed','false'));
 q('v11ProjectArtwork').innerHTML=svg.file;q('v11ProjectLabel').textContent=file.name.length>55?file.name.slice(0,50)+'…':file.name;
 q('v11ProjectPercent').textContent=n?(100*(1-tokens/bits)).toFixed(2)+'%':'—';q('v11Original').textContent=fmt(n)+' B';
 countTo(q('v11Bits'),bits);countTo(q('v11Tokens'),tokens);
 q('v11ProjectExplanation').textContent='Only the file size is read locally. The computed count is theoretical, not the actual compressed file size.';
 q('v11TokenBar').style.width=n?(100*tokens/bits).toFixed(2)+'%':'0%';
}
const forms=['◇','⊕','◈','□','△','⌁','⊗','⟐','✦','◉','⊞','◍','✧','⊟','⬡','○'];
const palette=['#49ffbc','#5ce5e4','#68b6fb','#b88bff','#dd8ce4','#6cf7cc','#91fff0','#bfadfa','#78c0ee','#9c9dee','#c7a6ff','#69dbb8','#77d9fa','#bed4fc','#dcc5ff','#a3f7e3'];
function renderMessage(){const node=q('v11MessageInput');if(!node)return;const value=node.value;const bytes=new TextEncoder().encode(value);const decoded=new TextDecoder('utf-8',{fatal:true}).decode(bytes);
 q('v11RawBytes').textContent=fmt(bytes.length)+' B';q('v11GlyphUnits').textContent=fmt(bytes.length);q('v11RoundTrip').textContent=decoded===value?'PASS':'FAIL';
 q('v11HexBytes').textContent=Array.from(bytes.slice(0,60),v=>v.toString(16).padStart(2,'0').toUpperCase()).join(' ')+(bytes.length>60?' …':'') || 'No bytes';
 q('v11GlyphPreview').replaceChildren(...Array.from(bytes.slice(0,44),byte=>{const el=document.createElement('span');el.className='v11-glyph';el.textContent=forms[byte&15];el.style.color=palette[byte>>>4];el.title=`Byte ${byte} / 0x${byte.toString(16).padStart(2,'0').toUpperCase()}`;return el}));
}
function init(){if(!q('v11Projects'))return;renderExample(examples[0]);renderMessage();
 q('screen-explorer').querySelectorAll('[data-explore-tab]').forEach(button=>button.addEventListener('click',()=>{const tab=button.dataset.exploreTab; q('screen-explorer').dataset.exploreTab=tab; q('screen-explorer').querySelectorAll('[data-explore-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));window.scrollTo({top:0,behavior:'instant'});}));
 q('v11Projects').addEventListener('click',e=>{const el=e.target.closest('[data-example]');if(!el)return;const example=examples.find(x=>x.id===el.dataset.example);if(example)renderExample(example)});
 q('v11LocalFile').addEventListener('change',e=>{const file=e.target.files?.[0];if(file)renderLocalFile(file)});
 q('v11MessageInput').addEventListener('input',renderMessage);
 q('v11ReplayNetwork').addEventListener('click',()=>{const el=q('v11Packet');el.style.animation='none';void el.offsetHeight;el.style.animation='';});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.BinBolExamples={renderExample,renderMessage};
})();
