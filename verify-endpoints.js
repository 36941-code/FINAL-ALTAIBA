const http = require('http');

function testUrl(path) {
  return new Promise((resolve) => {
    http.get(`http://localhost:3000${path}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({ path, statusCode: res.statusCode, length: data.length, contentType: res.headers['content-type'] });
      });
    }).on('error', (err) => {
      resolve({ path, error: err.message });
    });
  });
}

async function runTests() {
  console.log('Testing server endpoints...');
  const paths = [
    '/',
    '/packages.html',
    '/packages',
    '/departures.html',
    '/departures',
    '/ziyarat.html',
    '/ziyarat',
    '/custom-planner.html',
    '/custom-planner',
    '/services.html',
    '/services',
    '/gallery.html',
    '/gallery',
    '/contact.html',
    '/contact',
    '/admin.html',
    '/admin',
    '/phone.html',
    '/phone',
    '/api/content',
    '/assets/css/main.css',
    '/assets/css/components.css',
    '/assets/css/admin.css',
    '/assets/js/data.js',
    '/assets/js/main.js',
    '/assets/js/bg-scroll-animation.js',
    '/assets/js/admin.js',
    '/assets/images/logo.jpg',
    '/assets/images/40-madina-ziyarat-poster.jpg',
    '/assets/images/makkah-hero.jpg',
    '/assets/images/madinah-prophet-mosque.jpg',
    '/assets/images/quba-mosque.jpg',
    '/assets/images/hajj-arafat.jpg',
    '/assets/images/hotel-luxury.jpg',
    '/assets/images/rawdah-sharif.jpg'
  ];

  let hasErrors = false;
  for (const p of paths) {
    const res = await testUrl(p);
    const status = res.statusCode || 'ERR';
    console.log(`[${status}] ${p} (${res.length || 0} bytes, ${res.contentType || res.error})`);
    if (status !== 200) hasErrors = true;
  }
  if (!hasErrors) console.log('\n>>> ALL ENDPOINTS AND ASSETS VERIFIED WITH HTTP 200 OK! <<<');
}

runTests();
