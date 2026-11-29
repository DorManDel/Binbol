/* BinBol VM16 reference arithmetic — pure, reusable and offline-testable.
   This is a toy virtual instruction format, not native CPU machine code. */
(function(root){'use strict';
 const range=(name,n,max)=>{if(!Number.isInteger(n)||n<0||n>max)throw new RangeError(`${name} must be an integer 0..${max}`);return n};
 function pack({opcode=1,mode=0,register=0,operand=27}={}){return ((range('opcode',opcode,15)<<12)|(range('mode',mode,3)<<10)|(range('register',register,15)<<6)|range('operand',operand,63))&65535}
 function unpack(word){range('word',word,65535);return {opcode:(word>>>12)&15,mode:(word>>>10)&3,register:(word>>>6)&15,operand:word&63}}
 function toBytes(word,endian='big'){range('word',word,65535);if(!['big','little'].includes(endian))throw new RangeError('Unsupported endianness');return endian==='big'?[(word>>>8)&255,word&255]:[word&255,(word>>>8)&255]}
 function fromBytes(bytes,endian='big'){if(!Array.isArray(bytes)||bytes.length!==2)throw new TypeError('VM16 requires exactly 2 bytes');bytes.forEach((n,i)=>range('byte '+i,n,255));if(!['big','little'].includes(endian))throw new RangeError('Unsupported endianness');return endian==='big'?((bytes[0]<<8)|bytes[1]):((bytes[1]<<8)|bytes[0])}
 function execute(word,initial=[0,0,0,0]){const d=unpack(word),regs=[...initial];if(regs.length!==4||!regs.every(n=>Number.isInteger(n)&&n>=0&&n<=255))throw new TypeError('Four unsigned 8-bit registers required');if(d.opcode!==1||d.mode!==0||d.register>=4)return {ok:false,registers:regs,reason:`Unsupported VM encoding: OP=${d.opcode}, MODE=${d.mode}, REG=${d.register}`};regs[d.register]=d.operand;return {ok:true,registers:regs,decoded:d}}
 function verifyRoundTrip(word,endian='big'){return fromBytes(toBytes(word,endian),endian)===word}
 const api=Object.freeze({pack,unpack,toBytes,fromBytes,execute,verifyRoundTrip});
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 root.BinBolMemoryCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
