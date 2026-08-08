const https = require('https');
https.get('https://i.pravatar.cc/150?u=aarav', (res) => {
  console.log('aarav:', res.statusCode, res.headers.location);
});
https.get('https://i.pravatar.cc/150?u=rohan', (res) => {
  console.log('rohan:', res.statusCode, res.headers.location);
});
