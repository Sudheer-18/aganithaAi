const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const getFrontendUrl = require('./config/frontendUrl');
const pasteRoutes = require('./routes/pasteRoutes');
const apiLimiter = require('./middleware/rateLimiter');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
app.use(helmet());
app.use(cors({
  origin: (origin, callback) => {
    const frontendUrl = getFrontendUrl();
    callback(null, !origin || origin === frontendUrl);
  },
  methods: ['GET', 'POST'],
}));
app.use(express.json({ limit: '150kb' }));
app.use('/api', apiLimiter);
app.use('/api/pastes', pasteRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
