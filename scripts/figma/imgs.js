// Download every image referenced in a clipboard capture: node imgs.js <in.html>
const fs = require('fs');
const h = fs.readFileSync(process.argv[2], 'utf8');
const j = JSON.parse(Buffer.from(h.match(/\(figmeta\)([\s\S]*?)\(\/figmeta\)/)[1], 'base64').toString());
(async () => {
  for (const [hash, url] of Object.entries(j.imageHashes)) {
    const out = `fig/img/${hash}`;
    if (fs.existsSync(out)) continue;
    const r = await fetch(url);
    if (!r.ok) { console.log('fail', hash.slice(0, 10), r.status); continue; }
    fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  }
  console.log('done', Object.keys(j.imageHashes).length);
})();
