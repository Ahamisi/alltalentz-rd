// Download every image referenced in a clipboard capture: node imgs.js <in.html>
const fs = require('fs');
const h = fs.readFileSync(process.argv[2], 'utf8');
const j = JSON.parse(Buffer.from(h.match(/\(figmeta\)([\s\S]*?)\(\/figmeta\)/)[1], 'base64').toString());
const todo = Object.entries(j.imageHashes);
async function worker() {
  for (let e; (e = todo.pop()); ) {
    const [hash, url] = e, out = `fig/img/${hash}`;
    if (fs.existsSync(out)) continue;
    const r = await fetch(url);
    if (!r.ok) { console.log('fail', hash.slice(0, 10), r.status); continue; }
    fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  }
}
Promise.all(Array.from({ length: 8 }, worker)).then(() => console.log('done', Object.keys(j.imageHashes).length));
