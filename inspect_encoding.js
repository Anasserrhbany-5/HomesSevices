const fs = require('fs');
const file = 'frontend/src/pages/HomePage.jsx';
const lines = fs.readFileSync(file, 'utf8').split('\n');
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (l.includes('Ã')) {
    console.log(i+1, l);
    for (let j = 0; j < l.length; j++) {
      if (l[j] === 'Ã') {
        const seq = l.substr(j, 3);
        console.log('  seq', JSON.stringify(seq), Array.from(seq).map(c => c.charCodeAt(0)));
      }
    }
  }
}
