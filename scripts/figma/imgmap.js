// List every image fill per top-level frame, instance overrides included: node imgmap.js <in.json>
const m = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'));
const gid = (g) => g && `${g.sessionID}:${g.localID}`;
const byId = new Map(m.nodeChanges.map((n) => [gid(n.guid), n])), kids = new Map();
const byKey = new Map(m.nodeChanges.map((n) => [gid(n.overrideKey) || gid(n.guid), n]));
for (const n of m.nodeChanges) { const p = n.parentIndex && gid(n.parentIndex.guid); if (p) (kids.get(p) || kids.set(p, []).get(p)).push(n); }
const hx = (h) => Buffer.from(h, 'base64').toString('hex');
const imgs = (ps) => (ps || []).filter((p) => p.type === 'IMAGE' && p.visible !== false && p.image?.hash);
const out = [];
// ov: list of {path:[ids], o} still relative to the current instance scope
function walk(n, root, path, ov, vis, px = 0, py = 0) {
  if (path.seen || path.length > 1) { px += n.transform?.m02 || 0; py += n.transform?.m12 || 0; }
  const key = gid(n.overrideKey) || gid(n.guid);
  const mine = ov.filter((x) => x.path.length === 1 && x.path[0] === key).map((x) => x.o);
  let fills = n.fillPaints, sym = n.symbolData?.symbolID, v = n.visible, size = n.size;
  for (const o of mine.reverse()) { if (o.fillPaints) fills = o.fillPaints; if (o.overriddenSymbolID) sym = o.overriddenSymbolID; if (o.visible !== undefined) v = o.visible; if (o.size) size = o.size; }
  vis = vis && v !== false;
  const p = path.length === 1 && path[0] === n.name && !path.seen ? Object.assign([n.name], { seen: 1 }) : [...path, n.name];
  for (const f of imgs(fills)) out.push({ x: Math.round(px), y: Math.round(py), root, hash: hx(f.image.hash), node: gid(n.guid), path: p.join(' / '), w: Math.round(size?.x), h: Math.round(size?.y), mode: f.imageScaleMode, t: f.transform, vis, r: n.cornerRadius });
  for (const c of kids.get(gid(n.guid)) || []) walk(c, root, p, ov, vis, px, py);
  if (n.type === 'INSTANCE' && sym) {
    const s = byId.get(gid(sym));
    const inner = ov.filter((x) => x.path.length > 1 && x.path[0] === key).map((x) => ({ path: x.path.slice(1), o: x.o }));
    const own = (n.symbolData?.symbolOverrides || []).map((o) => ({ path: (o.guidPath?.guids || []).map(gid), o }));
    if (s) { for (const f of imgs(s.fillPaints)) if (!fills) out.push({ x: Math.round(px), y: Math.round(py), root, hash: hx(f.image.hash), node: gid(s.guid), path: p.join(' / '), w: Math.round(size?.x), h: Math.round(size?.y), mode: f.imageScaleMode, t: f.transform, vis });
      for (const c of kids.get(gid(s.guid)) || []) walk(c, root, p, [...inner, ...own], vis, px, py); }
  }
}
for (const c of m.nodeChanges.filter((n) => n.type === 'CANVAS' && !n.internalOnly)) for (const r of kids.get(gid(c.guid)) || []) walk(r, `${r.name} [${gid(r.guid)}]`, [r.name], [], true);
require('fs').writeFileSync(process.argv[2].replace('.json', '.map.json'), JSON.stringify(out));
const by = {};
for (const o of out) { const k = o.root; (by[k] ||= new Map()); const kk = o.hash + o.path; const e = by[k].get(kk) || { ...o, n: 0 }; e.n++; by[k].set(kk, e); }
for (const [r, mp] of Object.entries(by)) { console.log('\n## ' + r); for (const o of mp.values()) console.log(o.hash.slice(0, 8), `${o.w}x${o.h}`, o.mode, o.vis ? '' : 'HIDDEN', `x${o.n}`, o.path.slice(-110)); }
