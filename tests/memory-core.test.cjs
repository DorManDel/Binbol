const assert = require('node:assert/strict');
const core = require('../assets/memory-core.js');
assert.equal(core.pack({opcode:1,mode:0,register:0,operand:27}),0x101b);
assert.deepEqual(core.unpack(0x101b),{opcode:1,mode:0,register:0,operand:27});
assert.deepEqual(core.toBytes(0x101b,'big'),[0x10,0x1b]);
assert.deepEqual(core.toBytes(0x101b,'little'),[0x1b,0x10]);
assert.deepEqual(core.execute(0x101b).registers,[27,0,0,0]);
assert.equal(core.execute(0x201b).ok,false);
for(let word=0;word<=65535;word++){
  assert.ok(core.verifyRoundTrip(word,'big'));
  assert.ok(core.verifyRoundTrip(word,'little'));
  assert.equal(core.pack(core.unpack(word)),word);
}
assert.throws(()=>core.pack({operand:64}),RangeError);
assert.throws(()=>core.fromBytes([999,1]),RangeError);
console.log('BinBol VM16: 65,536 exact encodings, big/little endian and unsupported execution tests PASS');
