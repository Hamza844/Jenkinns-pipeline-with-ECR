// ...existing code...
const express = require('express');
const path = require('path') 
const PORT = 3000;

const app = express();

app.get('/', (req, res) => {
    // send an H1 heading as HTML
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api', (req, res) => {
    res.send(`my api is running on ${PORT}`);
});

app.listen(PORT, () => console.log(`server is running on ${PORT}`));
// ...existing code...