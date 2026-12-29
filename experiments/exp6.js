const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.get('/', (req, res) => {
    const data = fs.readFileSync(
        path.join(__dirname, 'index.html')
    );
    res.send(data.toString());
});

// About route
app.get('/about', (req, res) => {
    const data = fs.readFileSync(
        path.join(__dirname, 'about.html')
    );
    res.send(data.toString());
});

// Contact route
app.get('/contact', (req, res) => {
    const data = fs.readFileSync(
        path.join(__dirname, 'contact.html')
    );
    res.send(data.toString());
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
