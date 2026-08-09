const https = require('https');

https.get('https://raw.githubusercontent.com/bibekchandsah/kiitcse/main/1st_Semester_Videos.html', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Fetched length:', data.length);
    
    // Find all hrefs
    const hrefRegex = /href=["']([^"']+)["']/g;
    let match;
    const links = new Set();
    while ((match = hrefRegex.exec(data)) !== null) {
      if (match[1] !== '#' && !match[1].startsWith('assets/')) {
        links.add(match[1]);
      }
    }
    
    console.log('=== ALL EXTERNAL / VIDEO LINKS ===');
    links.forEach(l => console.log(l));

    // Also regex for card titles or subjects
    const cardRegex = /<h[1-6][^>]*>(.*?)<\/h[1-6]>/gi;
    console.log('\n=== HEADINGS / SUBJECTS ===');
    while ((match = cardRegex.exec(data)) !== null) {
      console.log(match[1].replace(/<[^>]+>/g, '').trim());
    }
  });
});
