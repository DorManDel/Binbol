/* BinBol Site Template v0.8 — static, local-first, no external dependencies.
   This is a design/education shell, not a replacement for BNB1/BND1 or the restricted VM.
   Research measurements are fixed documented example results; illustrative views are labeled.
*/
(()=>{'use strict';
const $=id=>document.getElementById(id), $$=sel=>Array.from(document.querySelectorAll(sel));
const encodeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICON={intent:'i-book',select:'i-spark',encode:'i-bits',send:'i-link',decode:'i-chip',resolve:'i-play',render:'i-eye',verify:'i-check'};
const themeDefault={mint:'#43ffc2',cyan:'#50dfee',violet:'#bc93ff',background:'#04090e',glassBlur:15,glassAlpha:46,rainDensity:58,rainSpeed:55,reduceMotion:false};
const presetBank={aurora:{mint:'#43ffc2',cyan:'#50dfee',violet:'#bc93ff',background:'#04090e'},matrix:{mint:'#3cff83',cyan:'#52edce',violet:'#78dbac',background:'#020a08'},ice:{mint:'#a9f6f8',cyan:'#80caff',violet:'#b2c6f4',background:'#050b18'},violet:{mint:'#a9a0ff',cyan:'#86d4ff',violet:'#e0a2ff',background:'#0a0715'}};
const state={route:'home',story:0,step:0,labView:'meaning',scenario:'action',operand:27,shape:0,color:0,theme:{...themeDefault},glyphs:[],sections:{},heroTagline:null,heroSubtitle:null,devUnlocked:new URLSearchParams(location.search).has('dev')};
function safeStorageGet(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
function saveStorage(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{toast('Storage disabled — use Export instead.')}}
function toast(message){const t=$('toast');t.textContent=message;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2300)}
function download(filename,text,mime='application/json'){const blob=new Blob([text],{type:mime});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200)}
function route(name){if(name==='home'){location.href='index.html';return}if(name==='dev'&&!state.devUnlocked){toast('Developer studio is in local dev mode (?dev=1).');return}if(!$("screen-"+name))name='discover';state.route=name;$$('.screen').forEach(s=>s.classList.toggle('active',s.dataset.screen===name));$$('[data-route]').forEach(b=>{b.classList.toggle('active',b.dataset.route===name);if(b.classList.contains('nav-item'))b.setAttribute('aria-current',b.dataset.route===name?'page':'false')});try{history.replaceState(null,'',location.pathname+location.search+'#'+name)}catch{}window.scrollTo({top:0,behavior:'instant'});if(name==='discover')animateCounts();if(name==='research')hashUpdate();if(name==='dev')renderDev();}
// The original binary + glyph letters are copied inline by the build step. Safe if files are absent.
function initLogo(){const targetBin=$('binLogo'),targetBol=$('bolLogo');const a=$('svgBinTemplate'),b=$('svgBolTemplate');if(a)targetBin.innerHTML=a.innerHTML;if(b)targetBol.innerHTML=b.innerHTML;}
const story=[
 {title:'Start with a message.',text:'Imagine eight lines of the same command. We want both computers to understand exactly what those lines mean.',label:'Compose',visual:'<div class="big-diagram">player.health <span class="visual-focus">-=</span> damage;</div>'},
 {title:'Give the repetition an identity.',text:'A shared dictionary can assign a short ID to a known phrase. Both endpoints must know the same definition and version.',label:'Define',visual:'<div class="diagram-packets"><i>phrase</i><svg><use href="#i-arrow"/></svg><i>ID 01</i></div>'},
 {title:'Pack it into bytes.',text:'For this documented case, eight 2-byte references plus a 7-byte header form a 23-byte payload. The pre-shared dictionary cost is not included.',label:'Encode',visual:'<div class="diagram-packets"><i>42 4E 42 31</i><i>01 01 01 01…</i></div>'},
 {title:'Send it. Or save it.',text:'The decoder receives bytes, not glowing symbols. Transport is conceptual in this site — no real network connection is made.',label:'Transfer',visual:'<div class="diagram-packets"><i>A</i><svg><use href="#i-link"/></svg><i>23 B</i><svg><use href="#i-arrow"/></svg><i>B</i></div>'},
 {title:'Rebuild and verify.',text:'With the matching registry, computer B expands the IDs, restores the UTF-8 message and checks whether every byte matches the original.',label:'Verify',visual:'<div class="diagram-packets"><i>01</i><svg><use href="#i-arrow"/></svg><i>original text</i><span class="symbol-bubble">✓</span></div>'}
];
function renderStory(){let s=story[state.story];$('storySteps').innerHTML=story.map((x,i)=>`<button aria-label="Story step ${i+1}: ${x.label}" data-story="${i}" class="${state.story===i?'active':i<state.story?'complete':''}"></button>`).join('');$('storyStepLabel').textContent=`STEP ${String(state.story+1).padStart(2,'0')} / 05`;$('storyVisual').innerHTML=s.visual;$('storyTitle').textContent=s.title;$('storyText').textContent=s.text;$('storyPrev').disabled=state.story===0;$('storyNext').innerHTML=state.story===4?'Start again <svg><use href="#i-reset"/></svg>':'Next step <svg><use href="#i-arrow"/></svg>'}
let countStarted=false;function animateCounts(){if(countStarted)return;countStarted=true;const node=$('storyPct').querySelector('[data-count]');if(!node)return;const target=Number(node.dataset.count);if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||state.theme.reduceMotion){node.textContent=target.toFixed(1);return}const t0=performance.now();function tick(t){const progress=Math.min(1,(t-t0)/1200);const val=(1-(1-progress)**4)*target;node.textContent=val.toFixed(1);if(progress<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}
const labStages=[
 {id:'intent',title:'Intent',short:'What do you want to express?',status:'SOURCE',evidence:'Input interpretation',desc:'Start with the exact meaning — not a bytecode shape.'},
 {id:'select',title:'Symbol',short:'Which definition matches?',status:'LOOKUP',evidence:'Registry concept',desc:'A symbol is a human-friendly view linked to a named meaning.'},
 {id:'encode',title:'Encode',short:'How do bits represent it?',status:'PACKED',evidence:'Computed encoding',desc:'A defined binary format selects how IDs and fields are stored.'},
 {id:'send',title:'Transfer',short:'Which bytes move?',status:'BYTES',evidence:'Simulated transport',desc:'Bytes can be stored or sent. Their actual length includes headers and dictionary policy.'},
 {id:'decode',title:'Decode',short:'How is the identity restored?',status:'DECODER',evidence:'Computed fields',desc:'The receiving side interprets exactly the same format and registry version.'},
 {id:'resolve',title:'Resolve',short:'What happens with meaning?',status:'RESULT',evidence:'Restricted VM or expansion',desc:'Execute a registered operation or reconstruct a known phrase.'},
 {id:'render',title:'Display',short:'What does a person see?',status:'VIEW',evidence:'Visual only',desc:'Show glyphs or readable text without changing the underlying binary identity.'},
 {id:'verify',title:'Verify',short:'Does it reconstruct correctly?',status:'CHECK',evidence:'Exact round-trip (example)',desc:'Compare the decoded information to the original input; reject mismatched registry versions.'}
];
function encodeWord(n){return (1<<12)|(n&63)}
function labValues(){const s=labStages[state.step],op=state.operand,w=encodeWord(op),hex=w.toString(16).padStart(4,'0').toUpperCase(),binary=w.toString(2).padStart(16,'0'),group=`${binary.slice(0,4)} ${binary.slice(4,6)} ${binary.slice(6,10)} ${binary.slice(10)}`;
 if(state.scenario==='action'){
 const action=[
 ['SET R0, #'+op,'A request to assign a value.','SET · registered command','Instruction not yet encoded','Source string','R0 pending'],
 ['◇ = SET','Glyph selected from the known SET definition.','Registered symbol: ◇','Opcode 1, register R0','Field selection','R0 pending'],
 ['0x'+hex,'SET R0, #'+op+' becomes 16 bits in the educational VM.','16-bit opcode / operand',group,'Packed word','R0 pending'],
 ['Instruction stored','A two-byte representation is ready for a buffer.','2-byte conceptual copy',hex.slice(0,2)+' '+hex.slice(2),'Bytes (big-endian)','R0 pending'],
 ['SET R0, #'+op,'The decoded fields match the original packed word.','Decode exact',`OP=1  MODE=0  REG=0  IMM=${op}`,'Decoder','R0 pending'],
 ['R0 ← '+op,'The restricted VM assigns the value to a register.','Restricted VM output',hex.slice(0,2)+' '+hex.slice(2),'VM bytes','R0 = '+op],
 ['◇  →  SET','Two human-readable views of one registered action.','Symbol/Source view',binary,'Underlying bits','R0 = '+op],
 ['PASS ✓','Decode(Encode(fields)) reconstructs the exact fields.','Exact field round-trip',group,'Compared bits','R0 = '+op]
 ];return {s,meaning:action[state.step][0],desc:action[state.step][1],symbol:action[state.step][2],machine:action[state.step][3],label:action[state.step][4],reg:action[state.step][5],bytes:hex.slice(0,2)+' '+hex.slice(2),word:w,binary};
 }
 const stages=[
 ['8 repeated lines','Original UTF-8 message is 200 bytes.','Text source','8 × 25 B = 200 B','Original bytes','Not applicable'],
 ['ID 01','The shared dictionary maps a known phrase to ID 01.','Dictionary v1','01 → known phrase','Registry identity','Not applicable'],
 ['8 references','Each known occurrence uses a 2-byte token reference in the measured BNB1 case.','Pre-shared entry','7 B header + 16 B refs','23 B total','Not applicable'],
 ['Packet ready','Computer A prepares the documented BNB1 23-byte packet.','Shared dictionary assumed','BNB1 | payload 16 B','Conceptual transfer','Not applicable'],
 ['Registry matched','Computer B uses the same dictionary version to decode the token IDs.','Exact known entries','01 × 8','Decoder lookup','Not applicable'],
 ['Original text','The receiver reconstructs the 200 UTF-8 source bytes.','Literal expansion','200 B recovered','Expanded bytes','Not applicable'],
 ['Readable command','The glyph ID may be rendered as code or a visual symbol.','Human-facing representation','01 ↔ player.health -= …','Bytes unchanged','Not applicable'],
 ['PASS ✓','The decoded 200 bytes match the original in the documented round-trip test.','Exact byte comparison','200 B ↔ 200 B','Round-trip','Not applicable']
 ];return {s,meaning:stages[state.step][0],desc:stages[state.step][1],symbol:stages[state.step][2],machine:stages[state.step][3],label:stages[state.step][4],reg:stages[state.step][5],bytes:state.step>2?'23 B packet':'01 / text',word:0x0101,binary:'0000000100000001'};
}
function renderLab(){const v=labValues();$('dualGrid').dataset.view=state.labView;$$('[data-lab-view]').forEach(b=>b.classList.toggle('selected',b.dataset.labView===state.labView));$('labSteps').innerHTML=labStages.map((s,i)=>`<button data-stage="${i}" class="${state.step===i?'active':''}" aria-current="${state.step===i?'step':'false'}" title="${s.short}"><svg><use href="#${ICON[s.id]}"/></svg><span>${i+1}. ${s.title}</span></button>`).join('');$('meaningLabel').textContent=v.s.short;$('meaningValue').textContent=v.meaning;$('meaningDescription').textContent=v.desc;$('glyphLabel').textContent=v.symbol;$('meaningStatus').textContent=v.s.status;$('liveGlyph').textContent=state.scenario==='action'?'◇':'◎';$('machineStatus').textContent=state.scenario==='action'?'16-bit VM':'BNB1 format';$('machineLabel').textContent=v.label;$('machineValue').textContent=v.machine;$('machineDescription').textContent=v.s.desc;$('machineBytes').textContent=v.bytes;$('machineRegister').textContent=v.reg;$('stageOrdinal').textContent=`STAGE ${String(state.step+1).padStart(2,'0')} / 08`;$('stageSummary').textContent=v.s.short;$('stageTruth').textContent=v.s.evidence;$('stagePrev').disabled=state.step===0;$('stageNext').innerHTML=state.step===7?'Replay <svg><use href="#i-reset"/></svg>':'Next stage <svg><use href="#i-arrow"/></svg>';$('operandBox').hidden=state.scenario!=='action';$('scenarioEvidence').textContent=state.scenario==='action'?'EDUCATIONAL VM':'DOCUMENTED BNB1 EXAMPLE';$$('[data-scenario]').forEach(b=>b.classList.toggle('selected',b.dataset.scenario===state.scenario));renderBitRibbon(v.word)}
function renderBitRibbon(w){const binary=w.toString(2).padStart(16,'0');$('bitRibbon').innerHTML=binary.split('').map((bit,i)=>`<span class="${i<4?'op':i<6?'mode':i<10?'reg':'operand'}" title="Bit ${15-i}">${bit}</span>`).join('');$('decodedFields').textContent=state.scenario==='action'?`OP=1 · MODE=0 · REG=0 · IMM=${state.operand}`:'BNB1 ≠ 16-bit VM format. These bits illustrate ID 01 only.'}
// Number base explorer, counts of display units (not file bytes).
function updateBases(){const size=Math.max(1,Math.min(1000000,Number($('bytesInput').value)||1));const base=Number($('baseSelect').value),bits=size*8;
 const units=base===64?4*Math.ceil(size/3):Math.ceil(bits/Math.log2(base));const reduction=100*(1-units/bits);
 $('binaryDigits').textContent=bits.toLocaleString('en-US');$('baseUnits').textContent=units.toLocaleString('en-US');$('baseLabel').textContent=`Base${base.toLocaleString('en-US')}`;$('visualPercent').textContent=`${reduction.toFixed(2)}% fewer display units`;$('baseMeter').style.width=Math.max(1,100*units/bits)+'%';
 $('baseCaveat').textContent=base===64?'Base64 uses 4-character groups and padding, so this is the actual character count for padded Base64. It is text encoding, not compression.':base===65536?'Theoretical 16-bit visual tokens; final odd-byte handling, mapping and Unicode storage require an explicit format. This is not compression.':'Theoretical number of base-'+base+' visual units at this bit width, assuming ideal packing. It does not show encoded storage size.';
}
const benchmark=[['Raw UTF-8',200,'raw'],['BinBol · shared',23,'shared'],['BinBol · embedded',52,''],['gzip',48,''],['Brotli',33,''],['Zstandard',45,'']];
function renderBenchmark(){$('benchmarkBars').innerHTML=benchmark.map(([label,bytes,type])=>`<div class="benchmark-item ${type}"><span class="benchmark-label">${encodeHtml(label)}</span><div class="bar-line"><i style="--bar-pct:${(bytes/200)*100}%"></i></div><strong>${bytes} B</strong></div>`).join('')}
// Glyph Forge authoring. This is local display design, NOT registered protocol encoding.
const shapes=['◇','○','△','□','✕','⊕','✦','⬡','∿','◈','⊗','◎','▽','⋈','⊞','⟐'];
const palette=['#48f9c6','#59e7f1','#85b1ff','#b68cff','#e38aff','#ff9fb7','#f9b87c','#f4db7c','#a1f6ac','#81d4b5','#a9f1ff','#d1ecff','#d1b8ff','#f4bedd','#f4f7ff','#9aaebb'];
function renderForgePicker(){$('shapeGrid').innerHTML=shapes.map((s,i)=>`<button data-shape="${i}" class="${i===state.shape?'active':''}" aria-label="Shape ${i+1}: ${encodeHtml(s)}">${encodeHtml(s)}</button>`).join('');$('colorGrid').innerHTML=palette.map((c,i)=>`<button data-color="${i}" style="background:${c}" class="${i===state.color?'active':''}" aria-label="Color ${i+1}"></button>`).join('');$('glyphPreview').textContent=shapes[state.shape];$('glyphPreview').style.color=palette[state.color];$('glyphMeta').textContent=`ID ${Math.max(0,Number($('glyphId').value)||0)} · shape ${state.shape+1} · color ${state.color+1}`}
function renderGlyphList(){$('glyphList').innerHTML=state.glyphs.length?state.glyphs.map((g,i)=>`<div class="glyph-entry"><span class="glyph-icon" style="color:${palette[g.color]}">${encodeHtml(shapes[g.shape])}</span><div><strong>${encodeHtml(g.name)}</strong><small>ID ${g.id} · shape ${g.shape+1} · color ${g.color+1}</small></div><button data-delete-glyph="${i}" title="Delete custom glyph" aria-label="Delete ${encodeHtml(g.name)}">×</button></div>`).join(''):'<p class="empty-state">Your custom glyphs will appear here.</p>'}
// Hashing is Web Crypto where available. Never substitute a fake digest.
let hashReq=0;
// SHA-256 FIPS 180-4 fallback for offline/content:// previews (not a new cryptographic scheme).
const SHA_K=[
0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function sha256Offline(text){
 const src=new TextEncoder().encode(text),l=src.length,bytes=new Uint8Array(Math.ceil((l+9)/64)*64);
 bytes.set(src);bytes[l]=0x80;const bits=BigInt(l)*8n;const v=new DataView(bytes.buffer);
 v.setUint32(bytes.length-8,Number((bits>>32n)&0xffffffffn),false);v.setUint32(bytes.length-4,Number(bits&0xffffffffn),false);
 const h=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
 const rot=(x,n)=>((x>>>n)|(x<<(32-n)))>>>0;
 for(let at=0;at<bytes.length;at+=64){const w=new Uint32Array(64);for(let i=0;i<16;i++)w[i]=v.getUint32(at+i*4,false);
 for(let i=16;i<64;i++){const a=w[i-15],b=w[i-2];const s0=rot(a,7)^rot(a,18)^(a>>>3);const s1=rot(b,17)^rot(b,19)^(b>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0;}
 let [a,b,c,d,e,f,g,t]=h;
 for(let i=0;i<64;i++){const s1=rot(e,6)^rot(e,11)^rot(e,25);const ch=(e&f)^((~e)&g);const temp1=(t+s1+ch+SHA_K[i]+w[i])>>>0;const s0=rot(a,2)^rot(a,13)^rot(a,22);const maj=(a&b)^(a&c)^(b&c);const temp2=(s0+maj)>>>0;t=g;g=f;f=e;e=(d+temp1)>>>0;d=c;c=b;b=a;a=(temp1+temp2)>>>0;}
 const out=[a,b,c,d,e,f,g,t];for(let i=0;i<8;i++)h[i]=(h[i]+out[i])>>>0;}
 const result=[];for(let i=0;i<8;i++)for(let shift=24;shift>=0;shift-=8)result.push((h[i]>>>shift)&255);return result;
}
const hashString=async value=>{if(globalThis.crypto?.subtle){const buffer=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));return [...new Uint8Array(buffer)]}return sha256Offline(value)};
const toHex=arr=>arr.map(x=>x.toString(16).padStart(2,'0')).join('');
const countSetBits=byte=>{let v=byte,n=0;while(v){n+=v&1;v>>>=1}return n};
async function hashUpdate(){const raw=$('hashInput').value,n=++hashReq;try{const [a,b]=await Promise.all([hashString(raw),hashString(raw+'!')]);if(n!==hashReq)return;$('shaOutput').textContent=toHex(a);$('shaChanged').textContent=toHex(b);const diff=a.reduce((sum,byte,i)=>sum+countSetBits(byte^b[i]),0);$('hashDifference').textContent=`${diff} of 256 digest bits differ in this pair. This is an example, not a security guarantee.`}catch{$('shaOutput').textContent='Hash calculation unavailable';$('shaChanged').textContent='—'}}
function updateMix(){const byte=Number($('mixSlider').value),scramble=byte^0xA5;$('mixRaw').textContent=byte.toString(16).toUpperCase().padStart(2,'0');$('mixOutput').textContent=scramble.toString(16).toUpperCase().padStart(2,'0');$('mixRestored').textContent=(scramble^0xA5).toString(16).toUpperCase().padStart(2,'0')}
const road=[['Encoding & glyph renderer','done'],['Dictionary registry / recipes','done'],['Exact round-trip examples','done'],['Robust multi-token profiler','planned'],['Fair compression benchmarking','planned'],['Physical CPU / RAM validation','planned'],['AEAD protected transport','future']];
function renderRoadmap(){$('roadmapChips').innerHTML=road.map(([name,status])=>`<span class="${status==='done'?'done':''}" title="${status}">${status==='done'?'✓ ':''}${encodeHtml(name)}</span>`).join('')}
function applyTheme(){const t=state.theme;for(const name of ['mint','cyan','violet','background'])document.documentElement.style.setProperty('--'+name,t[name]);document.documentElement.style.setProperty('--glass-blur',`${Number(t.glassBlur)}px`);document.documentElement.style.setProperty('--glass-alpha',(Number(t.glassAlpha)/100).toFixed(2));$$('[data-theme]').forEach(el=>el.value=t[el.dataset.theme]);$$('[data-setting]').forEach(el=>{if(el.type==='checkbox')el.checked=Boolean(t[el.dataset.setting]);else el.value=t[el.dataset.setting]});}
function showSettings(open){$('settingsPanel').classList.toggle('open',open);$('settingsPanel').setAttribute('aria-hidden',String(!open));$('panelBackdrop').hidden=!open;if(open)$('settingsClose').focus()}
function presetSave(){const name=$('presetName').value.trim()||'My BinBol';const all=safeStorageGet('binbol:site:presets')||{};all[name]=getConfig();saveStorage('binbol:site:presets',all);refreshPresetList();toast(`Saved variation: ${name}`)}
function refreshPresetList(){const all=safeStorageGet('binbol:site:presets')||{};$('savedPresets').innerHTML='<option value="">Choose preset</option>'+Object.keys(all).map(k=>`<option value="${encodeHtml(k)}">${encodeHtml(k)}</option>`).join('')}
function getConfig(){return {schema:'binbol.site.v0.8',name:'BinBol template',theme:structuredClone(state.theme),sections:{...state.sections},hero:{tagline:state.heroTagline,subtitle:state.heroSubtitle},glyphs:structuredClone(state.glyphs)}}
function applyConfig(c){if(!c||c.schema!=='binbol.site.v0.8')throw Error('Incompatible preset version');if(c.theme&&typeof c.theme==='object')for(const k in themeDefault){const value=c.theme[k];if(['mint','cyan','violet','background'].includes(k)){if(/^#[\da-fA-F]{6}$/.test(String(value)))state.theme[k]=value}else if(k==='reduceMotion')state.theme[k]=Boolean(value);else if(Number.isFinite(Number(value)))state.theme[k]=Math.min(100,Math.max(0,Number(value)))}state.sections=(c.sections&&typeof c.sections==='object')?{...c.sections}:{};state.glyphs=Array.isArray(c.glyphs)?c.glyphs.filter(g=>Number.isInteger(g.id)&&g.id>=0&&g.id<=65535&&g.shape>=0&&g.shape<16&&g.color>=0&&g.color<16&&typeof g.name==='string').slice(0,200):[];state.heroTagline=c.hero?.tagline||null;state.heroSubtitle=c.hero?.subtitle||null;applyTheme();applySections();applyHeroCopy();renderGlyphList();toast('Preset applied')}
function applySections(){$$('[data-section]').forEach(el=>{el.hidden=state.sections[el.dataset.section]===false})}
function applyHeroCopy(){if(state.heroTagline){$('screen-home').querySelector('h1').textContent=state.heroTagline}$('screen-home').querySelector('.hero-subtitle').textContent=state.heroSubtitle||'Encode the meaning. Visualize the bits.';$('heroCopyInput').value=state.heroTagline||'From Binary to Symbol';$('heroSubInput').value=state.heroSubtitle||'Encode the meaning. Visualize the bits.'}

const references=[
  ['Matrix Master','Rain: depth, speed, glyphs','used','https://matrix.logic-wire.de/'],
  ['Liquid Glass','Shared panels and settings','prototype','https://freedesignmd.com/components/liquid-glass'],
  ['Count-up Stats','Animated benchmark numbers','used','https://freedesignmd.com/components/count-up-stats'],
  ['Glass Slider','Advanced tactile sliders','planned','https://freedesignmd.com/components/glass-slider'],
  ['Dither Logo','Binary → glyph animation','planned','https://freedesignmd.com/components/dither-logo'],
  ['Floating Capsule Nav','Site routing and mobile dock','used','https://freedesignmd.com/components'],
  ['Hover Transitions','CTA spotlight hover','prototype','https://freedesignmd.com/components'],
  ['Spec Sheet','Register & decoder inspector','prototype','https://freedesignmd.com/r/spec-sheet.json'],
  ['Text Reveal','Guided narrative transitions','planned','https://freedesignmd.com/components'],
  ['Magnetic Cursor Grid','Project explorer cards','planned','https://freedesignmd.com/components'],
  ['Zoom Parallax','Future project stories','planned','https://freedesignmd.com/components'],
  ['Hero Climate Data','Illustrated metrics layout','inspiration','https://freedesignmd.com/components']
];
function renderReferences(){const holder=$('referenceCards');if(!holder)return;holder.innerHTML=references.map(([name,where,status,url])=>`<article class="reference-card ${status==='used'?'used':''}"><b>${encodeHtml(name)}</b><span>${status.toUpperCase()}</span><small>${encodeHtml(where)}</small><a target="_blank" rel="noopener noreferrer" href="${encodeHtml(url)}">Reference ↗</a></article>`).join('')}

function renderDev(){const sections=[['hero','Home / hero glass'],['story','Discover / guided tour'],['lab-meaning','Lab / BinBol view'],['lab-machine','Lab / machine view'],['bases','Explorer / bases'],['benchmark','Explorer / measured benchmark'],['forge-editor','Forge / glyph editor'],['hashing','Research / SHA-256'],['scramble','Research / reversible mixing'],['roadmap','Research / milestones']];$('devSections').innerHTML=sections.map(([k,label])=>`<label class="dev-toggle">${label}<input type="checkbox" data-toggle-section="${k}" ${state.sections[k]===false?'':'checked'}></label>`).join('')}
function loadLocal(){if(window.__BINBOL_SITE_PRESET__){try{applyConfig(window.__BINBOL_SITE_PRESET__);return}catch{}}const stored=safeStorageGet('binbol:site:config');if(stored?.schema==='binbol.site.v0.8')try{applyConfig(stored)}catch{}const g=safeStorageGet('binbol:site:glyphs');if(Array.isArray(g)&&!state.glyphs.length)state.glyphs=g;}

async function exportStandalone(){
 try{
   showSettings(false);
   const cssNode=document.querySelector('style[data-binbol-app]');
   const jsNode=document.querySelector('script[data-binbol-app]');
   const cssExtraNode=document.querySelector('style[data-binbol-enhancements]');
   const jsExtraNode=document.querySelector('script[data-binbol-enhancements]');
   const css=cssNode?.textContent||await (await fetch('assets/app.css')).text();
   const js=jsNode?.textContent||await (await fetch('assets/app.js')).text();
   const cssExtra=cssExtraNode?.textContent||await (await fetch('assets/enhancements.css')).text();
   const jsExtra=jsExtraNode?.textContent||await (await fetch('assets/enhancements.js')).text();
   if(!css||!js||!cssExtra||!jsExtra)throw Error('Could not load source files');
   let html='<!doctype html>\n'+document.documentElement.outerHTML;
   html=html.replace(/<link rel="stylesheet" href="assets\/app.css">/,'<style data-binbol-app>'+css+'</style>');
   html=html.replace(/<script src="assets\/app.js" defer><\/script>/,'<script data-binbol-app>'+js+'<\/script>');
   html=html.replace(/<link rel="stylesheet" href="assets\/enhancements.css">/,'<style data-binbol-enhancements>'+cssExtra+'</style>');
   html=html.replace(/<script src="assets\/enhancements.js" defer><\/script>/,'<script data-binbol-enhancements>'+jsExtra+'<\/script>');
   // On an already-standalone file, replace existing inline CSS/JS with current source.
   if(!html.includes('data-binbol-app'))throw Error('Cannot bundle page');
   html=html.replace(/(<script data-binbol-app(?:="")?>)/,'<script>window.__BINBOL_SITE_PRESET__ = '+JSON.stringify(getConfig()).replace(/</g,'\\u003c')+';<\/script>$1');
   const favicon=document.querySelector('link[rel="icon"]')?.href||'';
   if(favicon.startsWith('data:'))html=html.replace('href="assets/favicon.svg"','href="'+favicon+'"');
   download('BinBol-Custom-Site.html',html,'text/html');toast('Standalone site code exported');
 }catch(err){toast('Could not export standalone here; download the full source ZIP instead.');}
}

function bind(){document.addEventListener('click',e=>{const nav=e.target.closest('[data-route]');if(nav){route(nav.dataset.route);return}const go=e.target.closest('[data-go]');if(go){route(go.dataset.go);return}const st=e.target.closest('[data-story]');if(st){state.story=Number(st.dataset.story);renderStory();return}const s=e.target.closest('[data-stage]');if(s){state.step=Number(s.dataset.stage);renderLab();return}const shape=e.target.closest('[data-shape]');if(shape){state.shape=Number(shape.dataset.shape);renderForgePicker();return}const color=e.target.closest('[data-color]');if(color){state.color=Number(color.dataset.color);renderForgePicker();return}const del=e.target.closest('[data-delete-glyph]');if(del){state.glyphs.splice(Number(del.dataset.deleteGlyph),1);saveStorage('binbol:site:glyphs',state.glyphs);renderGlyphList();return}});
 $('storyPrev').onclick=()=>{state.story=Math.max(0,state.story-1);renderStory()};$('storyNext').onclick=()=>{state.story=(state.story+1)%story.length;renderStory()};$$('[data-lab-view]').forEach(b=>b.onclick=()=>{state.labView=b.dataset.labView;renderLab()});$('stagePrev').onclick=()=>{state.step=Math.max(0,state.step-1);renderLab()};$('stageNext').onclick=()=>{state.step=(state.step+1)%labStages.length;renderLab()};$$('[data-scenario]').forEach(b=>b.addEventListener('click',()=>{state.scenario=b.dataset.scenario;state.step=0;renderLab()}));$('operandValue').addEventListener('input',e=>{state.operand=Math.min(63,Math.max(0,Number(e.target.value)||0));renderLab()});$('explainFormat').onclick=()=>{$('advancedDrawer').open=true;toast('The VM bitfield uses 4+2+4+6 = 16 bits.');$('advancedDrawer').scrollIntoView({block:'nearest',behavior:'smooth'})};$('bytesInput').addEventListener('input',updateBases);$('baseSelect').addEventListener('change',updateBases);$('glyphId').addEventListener('input',renderForgePicker);
 $('saveGlyph').onclick=()=>{const id=Number($('glyphId').value),name=$('glyphMeaning').value.trim();if(!name||!Number.isInteger(id)||id<0||id>65535){toast('Enter a name and an ID from 0–65535.');return}if(state.glyphs.some(g=>g.id===id)){toast('That ID is already defined in your local dictionary.');return}state.glyphs.push({name,id,shape:state.shape,color:state.color});saveStorage('binbol:site:glyphs',state.glyphs);renderGlyphList();toast('Glyph added to local dictionary')};$('exportGlyphs').onclick=()=>download('binbol-glyph-registry.json',JSON.stringify({schema:'binbol.glyph.v1',entries:state.glyphs},null,2));$('hashInput').addEventListener('input',hashUpdate);$('mixSlider').addEventListener('input',updateMix);
 $('settingsOpen').onclick=()=>showSettings(true);$('settingsClose').onclick=()=>showSettings(false);$('panelBackdrop').onclick=()=>showSettings(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')showSettings(false);if(e.ctrlKey&&e.shiftKey&&e.key.toLowerCase()==='b'){state.devUnlocked=true;route('dev')}});$$('[data-preset]').forEach(b=>b.onclick=()=>{state.theme={...state.theme,...presetBank[b.dataset.preset]};applyTheme();toast(`Theme: ${b.textContent}`)});$$('[data-theme]').forEach(el=>el.oninput=()=>{state.theme[el.dataset.theme]=el.value;applyTheme()});$$('[data-setting]').forEach(el=>el.oninput=()=>{state.theme[el.dataset.setting]=el.type==='checkbox'?el.checked:Number(el.value);applyTheme()});$('savePreset').onclick=presetSave;$('savedPresets').onchange=e=>{const cfg=(safeStorageGet('binbol:site:presets')||{})[e.target.value];if(cfg)applyConfig(cfg)};$('exportConfig').onclick=()=>download('binbol-site-preset.json',JSON.stringify(getConfig(),null,2));$('exportStandalone').onclick=exportStandalone; $('exportCss').onclick=()=>download('binbol-theme.css',`:root {\n  --mint: ${state.theme.mint};\n  --cyan: ${state.theme.cyan};\n  --violet: ${state.theme.violet};\n  --background: ${state.theme.background};\n  --glass-blur: ${state.theme.glassBlur}px;\n  --glass-alpha: ${(state.theme.glassAlpha/100).toFixed(2)};\n}\n`,'text/css');$('importConfig').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const c=JSON.parse(await f.text());applyConfig(c)}catch(err){toast('Cannot import: invalid JSON or unsupported schema')}e.target.value=''};$('devAccess').onclick=()=>{state.devUnlocked=true;showSettings(false);route('dev')};document.addEventListener('change',e=>{if(e.target.matches('[data-toggle-section]')){state.sections[e.target.dataset.toggleSection]=e.target.checked;applySections();saveStorage('binbol:site:config',getConfig())}});$('devApplyCopy').onclick=()=>{state.heroTagline=$('heroCopyInput').value.trim().slice(0,90);state.heroSubtitle=$('heroSubInput').value.trim().slice(0,140);applyHeroCopy();saveStorage('binbol:site:config',getConfig());toast('Hero text updated')};$('devExport').onclick=()=>download('binbol-site-preset.json',JSON.stringify(getConfig(),null,2));
 $$('[data-spot]').forEach(el=>el.addEventListener('pointermove',event=>{const r=el.getBoundingClientRect();el.style.setProperty('--px',(event.clientX-r.left)+'px');el.style.setProperty('--py',(event.clientY-r.top)+'px')}));
}
function rainEngine(){const c=$('matrixCanvas'),ctx=c.getContext('2d',{alpha:true});if(!ctx)return;let drops=[],width=0,height=0,dpr=1,raf=0,last=0;const glyphs='010101001011◇◎⟐⊕✦□';function resize(){width=window.innerWidth;height=window.innerHeight;dpr=Math.min(1.5,window.devicePixelRatio||1);c.width=Math.round(width*dpr);c.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);let step=width<650?25:29;drops=Array.from({length:Math.ceil(width/step)},(_,i)=>({x:i*step+Math.random()*9,y:Math.random()*height,speed:.7+Math.random()*1.7,t:Math.floor(Math.random()*glyphs.length)}))}resize();window.addEventListener('resize',resize,{passive:true});function draw(now){raf=requestAnimationFrame(draw);const reduced=state.theme.reduceMotion||window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(document.hidden)return;if(reduced&&last>0)return;const speed=state.theme.rainSpeed/50;if(now-last<42)return;last=now;ctx.fillStyle=reduced?'#030b0e':'rgba(3,9,14,.20)';ctx.fillRect(0,0,width,height);ctx.font=(width<650?'15px':'18px')+' ui-monospace,Consolas,monospace';const density=state.theme.rainDensity/100;drops.forEach((o,i)=>{if((i/drops.length)>density*1.15)return;let ch=glyphs[(o.t+Math.floor(now/100))%glyphs.length];ctx.fillStyle=i%7===0?state.theme.cyan:i%12===0?state.theme.violet:state.theme.mint;ctx.shadowColor=ctx.fillStyle;const trail=width<650?8:11;for(let j=trail-1;j>=0;j--){const yy=o.y-j*21;if(yy<0||yy>height+15)continue;ctx.globalAlpha=Math.pow(1-j/trail,1.6)*(j===0?.76:.40);ctx.shadowBlur=j===0&&i%5===0?12:0;ctx.fillText(glyphs[(o.t+j*3)%glyphs.length],o.x,yy)}if(!reduced){o.y+=(4+o.speed*3)*speed;if(o.y>height+trail*21)o.y=-40;o.t=(o.t+1)%glyphs.length}});ctx.globalAlpha=1;ctx.shadowBlur=0}raf=requestAnimationFrame(draw);return()=>cancelAnimationFrame(raf)}
function init(){initLogo();loadLocal();applyTheme();renderStory();renderLab();updateBases();renderBenchmark();renderForgePicker();renderGlyphList();renderRoadmap();renderReferences();updateMix();bind();refreshPresetList();applySections();applyHeroCopy();rainEngine();const initial=(location.hash||'').replace(/^#/,'');route(initial==='dev'&&!state.devUnlocked?'discover':initial||'discover')}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.BinBolTemplate={getConfig,route,labValues,encodeWord};
})();
