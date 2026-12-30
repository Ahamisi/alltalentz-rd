// Print a readable spec tree from decoded kiwi JSON.
// Usage: node dumpk.js <in.json> [rootGuid e.g. 200:15757] [maxDepth]
const m = require(require('path').resolve(process.argv[2]));
const nodes = m.nodeChanges;
const gid = (g) => g && `${g.sessionID}:${g.localID}`;
const byId = new Map(nodes.map((n) => [gid(n.guid), n]));
const kids = new Map();
for (const n of nodes) {
  const p = n.parentIndex && gid(n.parentIndex.guid);
  if (!p) continue;
  if (!kids.has(p)) kids.set(p, []);
  kids.get(p).push(n);
}
for (const a of kids.values()) a.sort((x, y) => (x.parentIndex.position < y.parentIndex.position ? -1 : 1));

const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase() + (c.a !== undefined && c.a < 0.999 ? `/${+c.a.toFixed(2)}` : '');
function paint(p) {
  if (p.visible === false) return null;
  const op = p.opacity !== undefined && p.opacity < 0.999 ? `@op${+p.opacity.toFixed(2)}` : '';
  if (p.type === 'SOLID') return hex({ ...p.color, a: (p.color.a ?? 1) }) + op;
  if (p.type === 'IMAGE') return `IMG:${p.image && p.image.hash ? Buffer.from(p.image.hash, 'base64').toString('hex').slice(0, 10) : '?'}:${p.imageScaleMode || ''}${op}`;
  if (p.type && p.type.startsWith('GRADIENT')) {
    const t = p.transform;
    return `${p.type.replace('GRADIENT_', '')}(${(p.stops || []).map((s) => `${hex(s.color)}@${+s.position.toFixed(2)}`).join(',')})${t ? ` T[${[t.m00, t.m01, t.m02, t.m10, t.m11, t.m12].map((v) => +v.toFixed(3)).join(',')}]` : ''}${op}`;
  }
  return p.type;
}
const r1 = (v) => (v === undefined ? v : Math.round(v * 10) / 10);
function line(n, ax, ay, depth) {
  const t = n.transform || {};
  const parts = [`${'  '.repeat(depth)}${n.type.slice(0, 4)} '${n.name}' [${gid(n.guid)}] ${r1(ax)},${r1(ay)} ${r1(n.size?.x)}x${r1(n.size?.y)}`];
  if (n.visible === false) parts.push('HIDDEN');
  if (n.opacity !== undefined && n.opacity < 0.999) parts.push(`op${+n.opacity.toFixed(2)}`);
  if (Math.abs(t.m01 || 0) > 1e-3) parts.push(`rot${+(Math.atan2(t.m10, t.m00) * 180 / Math.PI).toFixed(1)}`);
  if (n.stackMode && n.stackMode !== 'NONE') {
    parts.push(`AL:${n.stackMode[0]} gap${r1(n.stackSpacing || 0)} p${r1(n.stackVerticalPadding ?? n.stackPaddingTop ?? 0)},${r1(n.stackPaddingRight ?? n.stackHorizontalPadding ?? 0)},${r1(n.stackPaddingBottom ?? n.stackVerticalPadding ?? 0)},${r1(n.stackHorizontalPadding ?? 0)} ${n.stackPrimaryAlignItems || ''}/${n.stackCounterAlignItems || ''}`);
  }
  if (n.stackPositioning === 'ABSOLUTE') parts.push('ABS');
  const fills = (n.fillPaints || []).map(paint).filter(Boolean);
  if (fills.length && n.type !== 'TEXT') parts.push('fill=' + fills.join('|'));
  const strokes = (n.strokePaints || []).map(paint).filter(Boolean);
  if (strokes.length && n.strokeWeight) parts.push(`stroke=${strokes.join('|')} w${r1(n.strokeWeight)} ${n.strokeAlign || ''}${n.dashPattern?.length ? ` dash${n.dashPattern.join('/')}` : ''}`);
  const rr = [n.rectangleTopLeftCornerRadius, n.rectangleTopRightCornerRadius, n.rectangleBottomRightCornerRadius, n.rectangleBottomLeftCornerRadius];
  if (n.rectangleCornerRadiiIndependent && rr.some((v) => v)) parts.push(`r[${rr.map((v) => r1(v || 0)).join(',')}]`);
  else if (n.cornerRadius) parts.push(`r${r1(n.cornerRadius)}`);
  for (const e of n.effects || []) {
    if (e.visible === false) continue;
    if (e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW') parts.push(`${e.type.slice(0, 5)}(${r1(e.offset?.x || 0)},${r1(e.offset?.y || 0)},${r1(e.radius || 0)},${r1(e.spread || 0)},${hex(e.color)})`);
    else parts.push(`${e.type}(${r1(e.radius)})`);
  }
  if (n.clipsContent === false && kids.has(gid(n.guid)) && n.type === 'FRAME') parts.push('noclip');
  if (n.type === 'TEXT') {
    const c = n.textData?.characters ?? '';
    const lh = n.lineHeight ? (n.lineHeight.units === 'PIXELS' ? r1(n.lineHeight.value) : n.lineHeight.units === 'PERCENT' ? `${r1(n.lineHeight.value)}%` : 'auto') : 'auto';
    const ls = n.letterSpacing ? (n.letterSpacing.units === 'PERCENT' ? `${r1(n.letterSpacing.value)}%` : r1(n.letterSpacing.value)) : 0;
    parts.push(`fill=${fills.join('|')} «${c.replace(/\n/g, '⏎')}» ${n.fontName?.family} ${n.fontName?.style} ${r1(n.fontSize)}/${lh} ls${ls} ${(n.textAlignHorizontal || 'L')[0]}${n.textCase && n.textCase !== 'ORIGINAL' ? ' ' + n.textCase : ''}`);
  }
  if (n.symbolData?.symbolID) parts.push(`→sym ${gid(n.symbolData.symbolID)}`);
  if (n.prototypeInteractions?.length) parts.push('⚡' + n.prototypeInteractions.map((i) => `${i.event?.interactionType || ''}→${(i.actions || []).map((a) => `${a.navigationType || a.connectionType || ''} ${gid(a.transitionNodeID) || ''} ${a.transitionType || ''} ${a.transitionDuration ?? ''}`).join('+')}`).join(';'));
  return parts.join(' ');
}
const maxDepth = +(process.argv[4] || 99);
function walk(n, px, py, depth) {
  const t = n.transform || { m02: 0, m12: 0 };
  const ax = px + (t.m02 || 0), ay = py + (t.m12 || 0);
  console.log(line(n, ax, ay, depth));
  if (depth >= maxDepth) return;
  for (const c of kids.get(gid(n.guid)) || []) walk(c, ax, ay, depth + 1);
}
const rootId = process.argv[3];
if (rootId) {
  const r = byId.get(rootId);
  walk(r, -(r.transform?.m02 || 0), -(r.transform?.m12 || 0), 0);
} else {
  for (const n of nodes) if (n.type === 'CANVAS') { console.log('CANVAS', n.name, gid(n.guid)); for (const c of kids.get(gid(n.guid)) || []) walk(c, 0, 0, 1); }
}
