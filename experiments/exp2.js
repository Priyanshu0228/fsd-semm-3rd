
const fs = require('fs');

// CREATE
fs.writeFileSync('student.txt', 'Hello Student');

// READ
let data = fs.readFileSync('student.txt', 'utf8');
console.log("File Data:", data);

// UPDATE / APPEND
fs.appendFileSync('student.txt', '\nWelcome to FSD');

// READ UPDATED DATA
data = fs.readFileSync('student.txt', 'utf8');
console.log("Updated Data:", data);

// DELETE
fs.unlinkSync('student.txt');

console.log("File deleted successfully");

