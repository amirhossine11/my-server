const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Server is online! Port 3000');
});

server.listen(process.env.PORT || 3000, '0.0.0.0');
