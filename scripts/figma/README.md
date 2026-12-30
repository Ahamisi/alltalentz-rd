# Figma clipboard tools (dev only)

Read exact specs from the Figma file without the REST API (useful while it is rate-limited).
Nothing here runs in the app; no token is needed.

1. `node scripts/figma/recv.js` starts a receiver on 127.0.0.1:3199 that saves POST bodies to `scripts/figma/fig/`.
2. In the Figma tab, patch `DataTransfer.prototype.setData` to keep a copy of `text/html`, select a frame, press Cmd+C,
   then `fetch('http://127.0.0.1:3199/?n=<name>.html', {method: 'POST', body: html})`.
3. `node scripts/figma/kiwi.js fig/<name>.html fig/<name>.json` decodes the fig-kiwi payload (needs the `zstd` CLI).
4. `node scripts/figma/dumpk.js fig/<name>.json <frameId>` prints a spec tree (positions, auto layout, fills, effects, text).
5. `node scripts/figma/vec.js fig/<name>.json <vectorId>` turns a vector network into an SVG path.
6. `node scripts/figma/imgs.js fig/<name>.html` downloads the frame's images (signed links in the clipboard metadata).
7. `python3 -I scripts/figma/tl.py fig/<name>.json` lists the frame's motion timeline (seconds, value, easing).
8. `FIG=fig/<name>.json node scripts/figma/ico.js <symbolId>` prints an icon component as SVG.
9. `node scripts/figma/imgmap.js` lists every image fill per frame with its position, size and crop.

Cmd+A on a page, then Cmd+C, copies all of its frames in one go.

The copy includes the master components of every instance, so instance contents and variants can be dumped by id.
