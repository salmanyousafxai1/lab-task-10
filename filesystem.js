const fs = require('fs');

const content = `Name: IKAY Khan\nRoll Number: 12345\nCourse: Web Technologies`;
fs.writeFileSync('notes.txt', content, 'utf8');
console.log('File written!');

const data = fs.readFileSync('notes.txt', 'utf8');
data.split('\n').forEach(line => console.log(line));

fs.appendFileSync('notes.txt', '\nFavorite Topic: Node.js Modules', 'utf8');
console.log('Text appended!');