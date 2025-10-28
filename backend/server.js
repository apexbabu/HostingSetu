// backend/server.js
// Simple Express server that serves menu from YAML and static frontend
const express = require('express');
const path = require('path');
const fs = require('fs');
const yaml = require('js-yaml');

const app = express();
const PORT = process.env.PORT || 4000;

// Serve static frontend files
app.use('/', express.static(path.join(__dirname, '..', 'frontend', 'public')));

// API: GET /api/menu -> returns YAML menu as JSON
app.get('/api/menu', (req, res) => {
  try {
    const yamlPath = path.join(__dirname, 'config', 'menu.yaml');
    const file = fs.readFileSync(yamlPath, 'utf8');
    const data = yaml.load(file);
    res.json(data);
  } catch (err) {
    console.error('Failed to read menu.yaml', err);
    res.status(500).json({ error: 'Failed to load menu' });
  }
});

// A simple health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'hostingsetu backend' });
});

// Fallback to index.html for SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log(`Open http://localhost:${PORT}/ in your browser`);
});