/* Memory & Bit Map: actual deterministic arithmetic on a conceptual 16-bit VM format.
 * The page must never imply access to OS RAM or CPU execution. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const fields=[{name:'Opcode',key:'opcode',start:0,end:4},{name:'Mode',key:'mode',start:4,end:6},{name:'Register',key:'register',start:6,end:10},{name:'Operand',key:'operand',start:10,end:16}];
const STEPS=[{name:'Intent',desc:'SET R0, #27 — a readable instruction (the value is editable).'},{name:'Encode',desc:'Pack 4 + 2 + 4 + 6 bits into exactly 2 bytes.'},{name:'Buffer',desc:'Copy those 2 bytes into a conceptual RAM buffer. No OS RAM is accessed.'},{name:'Decode',desc:'Rebuild the 16-bit word from the bytes and decode the fields.'},{name:'Execute',desc:'Our educational VM changes one register only if opcode/mode are supported.'},{name:'Verify',desc:'Compare the round-trip word and fields. This checks representation, not message authentication.'}];
const state={word:0x101b,step:0,endian:'big',field:'operand',registers:[0,0,0,0],buffer:null,lastStatus:''};
const bin=(n,bits)=>Number(n>>>0).toString(2).padStart(bits,'0');
const hex=(n,width=2)=>Number(n>>>0).toString(16).toUpperCase().padStart(width,'0');
const decode=(word)=>window.BinBolMemoryCore.unpack(word);
const toBytes=word=>window.BinBolMemoryCore.toBytes(word,state.endian);
const fromBytes=bytes=>window.BinBolMemoryCore.fromBytes(bytes,state.endian);
const fieldForBit=i=>fields.find(f=>i>=f.start&&i<f.end);
function ensureBuffer(){if(!state.buffer)state.buffer=toBytes(state.word);}
function setWord(w){state.word=w&65535;state.step=Math.min(state.step,1);state.buffer=null;state.registers=[0,0,0,0];state.lastStatus='The instruction changed. Store again to update the simulated buffer.';draw();}
function runStage(step){state.step=Math.max(0,Math.min(5,step));if(state.step>=2)ensureBuffer();if(state.step>=4){const d=decode(fromBytes(state.buffer));const result=window.BinBolMemoryCore.execute(fromBytes(state.buffer));state.registers=result.registers;state.lastStatus=result.ok?`Educational VM executed SET R${d.register}, #${d.operand}.`:`${result.reason}. No execution.`;}
 draw();}
function draw(){const b=bin(state.word,16),bits=$('bbBits');if(!bits)return;
 bits.replaceChildren(...[...b].map((bit,i)=>{const btn=document.createElement('button');btn.type='button';btn.textContent=bit;btn.setAttribute('aria-label',`Toggle bit ${15-i}, ${fieldForBit(i).name}, currently ${bit}`);btn.dataset.bit=String(i);btn.dataset.field=fieldForBit(i).key;btn.classList.toggle('bb-field-selected',state.field===fieldForBit(i).key);btn.setAttribute('aria-pressed',String(bit==='1'));return btn}));
 const f=decode(state.word),expected=toBytes(state.word),buffer=state.buffer||[0,0];
 $('bbHex').textContent='0x'+hex(state.word,4);$('bbMeaning').textContent=`${f.opcode===1?'SET':'OP '+f.opcode} R${f.register}, #${f.operand}`;
 $('bbFieldList').replaceChildren(...fields.map(x=>{const btn=document.createElement('button');btn.type='button';btn.dataset.select=x.key;btn.setAttribute('aria-pressed',String(state.field===x.key));const val=f[x.key];btn.textContent=x.name+' · '+val;return btn;}));
 $('bbByteRow').innerHTML=(state.step>=2?buffer:expected).map((n,i)=>`<div class="bb-byte ${state.step===2?'bb-byte-active':''}"><small>+${i} · ${state.step<2?'encoded':'buffer'}</small><b>${hex(n)}</b><small>${bin(n,8)}</small></div>`).join('');
 $('bbRegisterRow').innerHTML=state.registers.map((r,i)=>`<div class="bb-reg ${state.step>=4&&r!==0?'bb-changed':''}">R${i}<b>${r}</b></div>`).join('');
 $('bbEndian').value=state.endian;
 $('bbOperand').value=String(f.operand);
 const stepInfo=STEPS[state.step];$('bbStageLabel').textContent=`${state.step+1}/6 · ${stepInfo.name}`;$('bbExplanation').textContent=stepInfo.desc;
 $('bbSteps').innerHTML=STEPS.map((s,i)=>`<button type="button" data-sim-step="${i}" aria-pressed="${state.step===i}">${i+1}. ${s.name}</button>`).join('');
 const reconstructed=state.buffer?fromBytes(state.buffer):state.word;const valid=reconstructed===state.word;
 $('bbCorrupt').disabled=!state.buffer;
 // Main Lab's operand is shared when the inspected encoding is a supported SET R0.
 const linked=$('operandValue');if(linked&&f.opcode===1&&f.mode===0&&f.register===0&&Number(linked.value)!==f.operand){linked.value=String(f.operand);linked.dispatchEvent(new Event('input',{bubbles:true}));}
 const summary=state.step===5?(valid?'PASS — identical 16 bits':'FAIL — reconstructed bytes differ'):state.step>=4?state.lastStatus:state.step===3?`Decoded fields: OP ${decode(reconstructed).opcode} / Mode ${decode(reconstructed).mode} / R ${decode(reconstructed).register} / IMM ${decode(reconstructed).operand}`:stepInfo.desc;
 $('bbStatus').textContent=summary;
 $('bbLog').textContent=[`Word: 0x${hex(state.word,4)}   ${b.slice(0,4)} | ${b.slice(4,6)} | ${b.slice(6,10)} | ${b.slice(10)}`,`Bytes (${state.endian}-endian): ${expected.map(n=>'0x'+hex(n)).join(' ')}`,`Buffer: ${state.buffer?buffer.map(n=>'0x'+hex(n)).join(' '):'not loaded'}`,`Round-trip: ${state.buffer?(valid?'identical':'mismatch'):'pending'}`].join('\n');
 $('bbNext').disabled=state.step===5;
 }
function init(){const root=$('bbMemoryLab');if(!root)return;
 root.addEventListener('click',e=>{const target=e.target.closest('button');if(!target)return;
 if(target.dataset.bit!==undefined){const i=Number(target.dataset.bit);setWord(state.word^(1<<(15-i)));return}
 if(target.dataset.select){state.field=target.dataset.select;draw();return}
 if(target.dataset.simStep!==undefined){runStage(Number(target.dataset.simStep));return}
 if(target.id==='bbNext'){runStage(state.step+1);return}
 if(target.id==='bbReset'){state.word=0x101b;state.step=0;state.endian='big';state.field='operand';state.registers=[0,0,0,0];state.buffer=null;state.lastStatus='';draw();return}
 if(target.id==='bbStore'){state.buffer=toBytes(state.word);runStage(2);return}
 if(target.id==='bbCorrupt'){ensureBuffer();state.buffer[0]^=1;runStage(5);return}
 });
 $('bbOperand').addEventListener('input',e=>{const n=Math.min(63,Math.max(0,Number(e.target.value)||0));setWord((state.word&~63)|n);});
 $('bbEndian').addEventListener('change',e=>{state.endian=e.target.value;state.buffer=null;state.step=1;state.registers=[0,0,0,0];draw();});
 $('bbOpenLab')?.addEventListener('click',()=>{root.open=true;root.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});});
 draw();
 window.BinBolMemoryLab={getState:()=>JSON.parse(JSON.stringify({...state,decoded:decode(state.word)})),setOperand:n=>setWord((state.word&~63)|(Math.max(0,Math.min(63,n))&63)),runStage};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
