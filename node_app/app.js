const http = require('http');

const port = 3030;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello CSC-519 Team - This is a Node JS App Made by Tilak Satra (UnityID: trsatra)\n');
});

server.listen(port, () => {
  console.log(`Node.js app is running on port ${port}`);
});

