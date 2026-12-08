require('dotenv').config();

const express = require('express');

const app = express();

// Custom middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date()}`);
    next();
});

const PORT = process.env.PORT || 3000;

// JSON parsing
app.use(express.json());

// Serve static HTML files
app.use(express.static('public'));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// POST /user
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).send('Name and email are required');
    }

    res.send(`Hello, ${name}!`);
});

// GET /user/:id
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;

    res.send(`User ${userId} profile`);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});