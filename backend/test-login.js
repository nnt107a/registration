const http = require('http');

function run(email, password) {
  return new Promise((resolve) => {
    const data = JSON.stringify({ email, password });
    const options = {
      hostname: '127.0.0.1',
      port: 3000,
      path: '/user/login',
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
        console.log('===', email, password, '=>', res.statusCode);
        try {
          console.log(JSON.parse(body));
        } catch (e) {
          console.log(body);
        }
        resolve();
      });
    });

    req.on('error', (e) => {
      console.error('REQ ERR', e.message);
      resolve();
    });

    req.write(data);
    req.end();
  });
}

(async () => {
  // first attempt with wrong password
  await run('alice@example.com', 'wrongpassword');
  // then correct password
  await run('alice@example.com', 'secret123');
})();
