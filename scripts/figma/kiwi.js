// Decode Figma clipboard HTML (fig-kiwi) into JSON.
// Usage: node kiwi.js <in.html> <out.json>
const fs = require('fs'), zlib = require('zlib'), { execFileSync } = require('child_process');

class BB {
  constructor(u) { this.u = u; this.i = 0; this.dv = new DataView(u.buffer, u.byteOffset, u.byteLength); }
  byte() { return this.u[this.i++]; }
  bool() { return this.byte() !== 0; }
  vuint() { let r = 0, s = 0, b; do { b = this.byte(); r |= (b & 127) << s; s += 7; } while (b & 128 && s < 35); return r >>> 0; }
  vint() { const v = this.vuint(); return (v & 1) ? ~(v >>> 1) : (v >>> 1); }
  vuint64() { let r = 0n, s = 0n, b; do { b = this.byte(); r |= BigInt(b & 127) << s; s += 7n; } while (b & 128 && s < 70n); return r; }
  vint64() { const v = this.vuint64(); return (v & 1n) ? ~(v >> 1n) : (v >> 1n); }
  vfloat() {
    const first = this.u[this.i];
    if (first === 0) { this.i++; return 0; }
    let bits = this.dv.getUint32(this.i, true); this.i += 4;
    bits = ((bits << 23) | (bits >>> 9)) >>> 0;
    const f = new DataView(new ArrayBuffer(4)); f.setUint32(0, bits, true); return f.getFloat32(0, true);
  }
  str() { const st = this.i; while (this.u[this.i] !== 0) this.i++; const s = Buffer.from(this.u.subarray(st, this.i)).toString('utf8'); this.i++; return s; }
  bytes() { const n = this.vuint(); const b = this.u.subarray(this.i, this.i + n); this.i += n; return Buffer.from(b).toString('base64'); }
}

const KINDS = ['ENUM', 'STRUCT', 'MESSAGE'];
const BUILTIN = { '-1': 'bool', '-2': 'byte', '-3': 'int', '-4': 'uint', '-5': 'float', '-6': 'string', '-7': 'int64', '-8': 'uint64' };

function readSchema(u) {
  const bb = new BB(u), defs = [];
  const n = bb.vuint();
  for (let d = 0; d < n; d++) {
    const name = bb.str(), kind = KINDS[bb.byte()], fc = bb.vuint(), fields = [];
    for (let f = 0; f < fc; f++) fields.push({ name: bb.str(), type: bb.vint(), isArray: bb.bool(), value: bb.vuint() });
    defs.push({ name, kind, fields });
  }
  for (const d of defs) for (const f of d.fields) f.typeName = f.type < 0 ? BUILTIN[f.type] : defs[f.type].name;
  return defs;
}

function decoder(defs) {
  const byName = Object.fromEntries(defs.map(d => [d.name, d]));
  function val(bb, f) {
    switch (f.typeName) {
      case 'bool': return bb.bool();
      case 'byte': return bb.byte();
      case 'int': return bb.vint();
      case 'uint': return bb.vuint();
      case 'float': return bb.vfloat();
      case 'string': return bb.str();
      case 'int64': return Number(bb.vint64());
      case 'uint64': return Number(bb.vuint64());
      default: return dec(bb, byName[f.typeName]);
    }
  }
  function field(bb, f) {
    if (f.isArray) {
      if (f.typeName === 'byte') return bb.bytes();
      const n = bb.vuint(), a = []; for (let i = 0; i < n; i++) a.push(val(bb, f)); return a;
    }
    return val(bb, f);
  }
  function dec(bb, def) {
    if (def.kind === 'ENUM') { const v = bb.vuint(); const f = def.fields.find(x => x.value === v); return f ? f.name : v; }
    const o = {};
    if (def.kind === 'STRUCT') { for (const f of def.fields) o[f.name] = field(bb, f); return o; }
    for (;;) {
      const id = bb.vuint(); if (id === 0) return o;
      const f = def.fields.find(x => x.value === id);
      if (!f) throw new Error(`unknown field ${id} in ${def.name} at ${bb.i}`);
      o[f.name] = field(bb, f);
    }
  }
  return (u, root) => dec(new BB(u), byName[root]);
}

const html = fs.readFileSync(process.argv[2], 'utf8');
const b64 = html.match(/\(figma\)([\s\S]*?)\(\/figma\)/)[1];
const buf = Buffer.from(b64, 'base64');
if (buf.subarray(0, 8).toString() !== 'fig-kiwi') throw new Error('not fig-kiwi');
let off = 12; const chunks = [];
while (off < buf.length) { const len = buf.readUInt32LE(off); chunks.push(buf.subarray(off + 4, off + 4 + len)); off += 4 + len; }
const unpack = (c) => {
  if (c[0] === 0x28 && c[1] === 0xb5 && c[2] === 0x2f && c[3] === 0xfd) return execFileSync('zstd', ['-d', '-c', '-q'], { input: c, maxBuffer: 1 << 30 });
  return zlib.inflateRawSync(c);
};
const defs = readSchema(new Uint8Array(unpack(chunks[0])));
const msg = decoder(defs)(new Uint8Array(unpack(chunks[1])), 'Message');
fs.writeFileSync(process.argv[3], JSON.stringify(msg));
const meta = html.match(/\(figmeta\)([\s\S]*?)\(\/figmeta\)/);
console.log('nodes', (msg.nodeChanges || []).length, 'blobs', (msg.blobs || []).length, meta ? Buffer.from(meta[1], 'base64').toString().slice(0, 200) : '');
