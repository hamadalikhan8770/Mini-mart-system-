const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'mini-mart-system.html'));
});

// API Routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Mini-Mart System is running' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║          🏪 Mini-Mart Management System Started 🏪            ║
║                                                                ║
║  Local Server: http://localhost:${PORT}                        ║
║                                                                ║
║  → Open http://localhost:${PORT} in your browser               ║
║  → Press Ctrl+C to stop the server                            ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
    `);
});
