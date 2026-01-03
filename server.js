// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Allow frontend to call this API (later restrict origin to your Netlify URL)
app.use(
  cors({
    origin: '*',
  })
);

app.use(express.json());

// Use platform port in production, 3001 locally
const PORT = process.env.PORT || 3001;

// In‑memory demo data (example wards)
const wards = [
  { id: 1, name: 'Kilimani', county: 'Nairobi', wei: 0.85, projects: 12 },
  { id: 2, name: 'Embakasi', county: 'Nairobi', wei: 0.65, projects: 8 },
  { id: 3, name: 'Kasarani', county: 'Nairobi', wei: 0.92, projects: 15 },
];

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    wardsCount: wards.length,
    env: process.env.NODE_ENV || 'development',
  });
});

// All wards
app.get('/api/wards', (req, res) => {
  res.json(wards);
});

// WEI rankings
app.get('/api/wei/rankings', (req, res) => {
  const ranked = [...wards].sort((a, b) => b.wei - a.wei);
  res.json({
    top5: ranked.slice(0, 5),
    all: ranked,
  });
});

// Optional root route
app.get('/', (req, res) => {
  res.json({
    message: 'Sanzad WEI backend is running',
    health: '/health',
    rankings: '/api/wei/rankings',
  });
});

app.listen(PORT, () => {
  console.log(`\n🚀 SANZAD WEI LIVE on port ${PORT}`);
  console.log(`📊 Health: http://localhost:${PORT}/health`);
});
