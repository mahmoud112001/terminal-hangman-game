const fs = require('fs');
const path = require('path');

function getRandomWord() {
  const filePath = path.join(__dirname, 'words.txt');
  const content = fs.readFileSync(filePath, 'utf8');
  const words = content.split('\n').map(w => w.trim()).filter(Boolean);
  const index = Math.floor(Math.random() * words.length);
  return words[index];
}

module.exports = { getRandomWord };
