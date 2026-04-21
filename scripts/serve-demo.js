const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const appPath = path.join(__dirname, '..', 'app', 'index.html');
const host = '127.0.0.1';
const port = 4173;

const server = http.createServer((req, res) => {
  if (req.url !== '/' && req.url !== '/index.html') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  fs.readFile(appPath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Failed to load demo app');
      return;
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
});

server.listen(port, host, () => {
  console.log(`Demo app running at http://${host}:${port}`);
});
