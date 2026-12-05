const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const pasteRoutes = require('./routes/pasteRoutes');
const apiLimiter = require('./middleware/rateLimiter');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'https://frontend-mu-eight-jcexxic1vh.vercel.app',
  methods: ['GET', 'POST'],
}));
app.use(express.json({ limit: '150kb' }));
app.use('/api', apiLimiter);
app.use('/api/pastes', pasteRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
