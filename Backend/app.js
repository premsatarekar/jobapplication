const express = require('express');
const cors = require('cors');

const applicationRoutes = require('./routes/applicationRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    allowedHeaders: ['Content-Type', 'x-admin-key'],
  })
);
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/applications', applicationRoutes);

app.use(errorHandler);

module.exports = app;
