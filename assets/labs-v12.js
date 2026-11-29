/* Scoped research & glyph-container prototypes. Not a codec or encryption. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
function drawXor(){const slider=$('mixSlider'),rows=$('bbXorBits');if(!slider||!rows)return;const n=Number(slider.value)&255,mask=0xA5,mixed=n^mask;const bits=x=>x.toString(2).padStart(8,'0');
 rows.innerHTML=`<div class="bb-xor-row"><span>Input</span><code>${bits(n)}</code><small>0x${n.toString(16).padStart(2,'0').toUpperCase()}</small></div><div class="bb-xor-row"><span>Mask</span><code>${bits(mask)}</code><small>0xA5</small></div><div class="bb-xor-row bb-xor-active"><span>XOR</span><code>${bits(mixed)}</code><small>0x${mixed.toString(16).padStart(2,'0').toUpperCase()}</small></div><div class="bb-xor-row"><span>Undo</span><code>${bits(mixed^mask)}</code><small>same</small></div>`;
}
function initXor(){if(!$('bbXorBits'))return;drawXor();$('mixSlider')?.addEventListener('input',drawXor)}
function initForge(){const box=$('bbGlyphContainer');if(!box)return;const input=$('bbGlyphBg'),value=$('bbGlyphSequence'),preview=$('bbGlyphTiles');const defaults={background:'#071d28',symbols:'◇ ⊕ △ ○'};
 let previous=defaults;try{previous={...defaults,...JSON.parse(localStorage.getItem('binbol:glyph-box:v1')||'{}')}}catch{}
 input.value=previous.background;value.value=previous.symbols;
 function render(){const symbols=[...value.value].filter(x=>!/[\s,;]+/.test(x)).slice(0,4);const bg=input.value;preview.style.backgroundColor=bg;preview.replaceChildren(...symbols.map(c=>{const span=document.createElement('span');span.textContent=c;return span}));$('bbGlyphCount').textContent=`${symbols.length} glyphs · visual container only`;
 try{localStorage.setItem('binbol:glyph-box:v1',JSON.stringify({background:bg,symbols:value.value}))}catch{}
 }
 input.addEventListener('input',render);value.addEventListener('input',render);render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{initXor();initForge()},{once:true});else{initXor();initForge()}
})();
