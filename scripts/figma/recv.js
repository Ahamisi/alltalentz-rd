// Tiny localhost receiver: saves POST bodies to scratchpad/fig/<name>.
const http = require('http'), fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'fig');
http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://www.figma.com');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Access-Control-Allow-Private-Network', 'true');
  if (req.method === 'OPTIONS') return res.end();
  const name = (new URL(req.url, 'http://x').searchParams.get('n') || 'data').replace(/[^\w.-]/g, '_');
  const chunks = [];
  req.on('data', c => chunks.push(c));
  req.on('end', () => { fs.writeFileSync(path.join(dir, name), Buffer.concat(chunks)); res.end('ok ' + name); });
}).listen(3199, '127.0.0.1', () => console.log('listening 3199'));
