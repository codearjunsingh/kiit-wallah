const https = require('https');

https.get('https://raw.githubusercontent.com/bibekchandsah/kiitcse/main/1st_Semester_Videos.html', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Look for all video cards / buttons / links
    const lines = data.split('\n');
    lines.forEach((line, idx) => {
      if (line.includes('youtube.com') || line.includes('youtu.be') || line.includes('drive.google') || line.includes('card-title') || line.includes('card-text') || line.includes('btn')) {
        console.log(`L${idx + 1}: ${line.trim()}`);
      }
    });
  });
});
