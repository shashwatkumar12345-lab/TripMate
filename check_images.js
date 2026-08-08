const https = require('https');
const fs = require('fs');

const code = fs.readFileSync('src/App.tsx', 'utf-8');
const mapMatch = code.match(/const imageMap: Record<string, string> = {([\s\S]*?)};/);
if (mapMatch) {
  const mapContent = mapMatch[1];
  const urls = [];
  const regex = /'(https:\/\/[^']+)'/g;
  let m;
  while ((m = regex.exec(mapContent)) !== null) {
    urls.push(m[1]);
  }
  
  const uniqueUrls = [...new Set(urls)];
  console.log(`Checking ${uniqueUrls.length} unique URLs...`);
  
  let checked = 0;
  uniqueUrls.forEach(url => {
    https.get(url, (res) => {
      checked++;
      if (res.statusCode !== 200) {
        console.log(`BROKEN [${res.statusCode}]: ${url}`);
      }
      if (checked === uniqueUrls.length) console.log('Done');
    }).on('error', (e) => {
      checked++;
      console.log(`ERROR: ${url} - ${e.message}`);
      if (checked === uniqueUrls.length) console.log('Done');
    });
  });
} else {
  console.log("imageMap not found");
}
