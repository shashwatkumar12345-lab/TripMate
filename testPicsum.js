const https = require('https');
https.get('https://picsum.photos/seed/kerala/800/600', (res) => {
  console.log(res.statusCode);
  console.log(res.headers.location);
});
