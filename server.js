const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

http.createServer((req, res) => {
  let filePath = req.url === '/' ? '/index.html' : req.url;
  const full = path.join(__dirname, filePath);
  const ext = path.extname(full);
  const mime = ext === '.html' ? 'text/html'
             : ext === '.css' ? 'text/css'
             : ext === '.js'  ? 'application/javascript'
             : 'text/plain';

  fs.readFile(full, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': mime });
    res.end(data);
  });
}).listen(PORT, () => {
  console.log('Server ishlayapti: http://localhost:' + PORT);
});
0
ul
0
ul
0

