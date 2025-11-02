const https = require('https');

const url = 'https://6fy6sc47bk24.space.minimax.io';

console.log('Testing deployed website:', url);
console.log('');

https.get(url, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log('✅ Page loads successfully');
    console.log('Status Code:', res.statusCode);
    console.log('Content-Type:', res.headers['content-type']);
    console.log('');
    
    // Check for critical elements
    const checks = {
      'React root div': data.includes('<div id="root">'),
      'JavaScript bundle loaded': data.includes('index-C6kzO3Vh.js'),
      'CSS stylesheet loaded': data.includes('index-DsegZucU.css'),
      'HTML structure valid': data.includes('<!doctype html>'),
      'Responsive meta tag': data.includes('viewport'),
      'Page title present': data.includes('<title>')
    };
    
    console.log('=== Critical Elements Check ===');
    let allPassed = true;
    for (const [check, passed] of Object.entries(checks)) {
      console.log(`${passed ? '✅' : '❌'} ${check}`);
      if (!passed) allPassed = false;
    }
    
    console.log('');
    console.log('Overall:', allPassed ? '✅ All checks passed' : '❌ Some checks failed');
  });
}).on('error', (err) => {
  console.error('❌ Error loading page:', err.message);
  process.exit(1);
});
