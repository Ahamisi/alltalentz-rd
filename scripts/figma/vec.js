// Vector network blob → SVG path (centre lines). node vec.js <json> <guid>
const m = require(require('path').resolve(process.argv[2]));
const gid = (g) => g && `${g.sessionID}:${g.localID}`;
const n = m.nodeChanges.find((x) => gid(x.guid) === process.argv[3]);
const blobIdx = n.vectorData.vectorNetworkBlob;
const b = Buffer.from(m.blobs[blobIdx].bytes, 'base64');
let o = 0; const u32 = () => { const v = b.readUInt32LE(o); o += 4; return v; }; const f32 = () => { const v = b.readFloatLE(o); o += 4; return v; };
const nv = u32(), ns = u32(), nr = u32();
const V = []; for (let i = 0; i < nv; i++) { u32(); V.push([f32(), f32()]); }
const S = []; for (let i = 0; i < ns; i++) { u32(); const a = u32(), atx = f32(), aty = f32(), e = u32(), etx = f32(), ety = f32(); S.push({ a, atx, aty, e, etx, ety }); }
// normalizedSize scaling: vector network is in vectorData.normalizedSize space
const ns2 = n.vectorData.normalizedSize, sx = n.size.x / ns2.x, sy = n.size.y / ns2.y;
const p = (x, y) => `${+(x * sx).toFixed(2)} ${+(y * sy).toFixed(2)}`;
let d = '', last = -1;
for (const s of S) {
  const [ax, ay] = V[s.a], [ex, ey] = V[s.e];
  if (s.a !== last) d += `M${p(ax, ay)}`;
  if (s.atx || s.aty || s.etx || s.ety) d += `C${p(ax + s.atx, ay + s.aty)} ${p(ex + s.etx, ey + s.ety)} ${p(ex, ey)}`;
  else d += `L${p(ex, ey)}`;
  last = s.e;
}
console.log(JSON.stringify({ name: n.name, size: n.size, cap: n.strokeCap, join: n.strokeJoin, w: n.strokeWeight, regions: nr, d }));
