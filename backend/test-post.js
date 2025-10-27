const http = require('http');

const data = JSON.stringify({ email: 'alice@example.com', password: 'secret123' });

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/user/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => (body += chunk));
  res.on('end', () => {
    console.log('STATUS', res.statusCode);
    console.log('HEADERS', res.headers);
    try {
      console.log('BODY', JSON.parse(body));
    } catch (e) {
      console.log('BODY', body);
    }
    process.exit(0);
  });
});

req.on('error', (e) => {
  console.error('REQ ERR', e.message);
  process.exit(1);
});

req.write(data);
req.end();
