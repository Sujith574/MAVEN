const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(__dirname));

// Import Vercel API handlers
const quizHandler = require('./api/quiz');
const simulateHandler = require('./api/simulate');

// Map Express endpoints to serverless handlers
app.get('/api/quiz', (req, res) => quizHandler(req, res));
app.post('/api/quiz', (req, res) => quizHandler(req, res));
app.get('/api/simulate', (req, res) => simulateHandler(req, res));

// Fallback to index.html for single page layout
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(` Maven Build Automation Server started!`);
    console.log(` Local URL: http://localhost:${PORT}`);
    console.log(`=================================================`);
});
