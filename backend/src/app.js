const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const errorHandler = require('./utils/errorHandler');
require('dotenv').config();
require('./config/db.config');

const userRoutes = require('./routes/user.routes');
const landRoutes = require('./routes/land.routes');
const txnRoutes = require('./routes/transaction.routes');

const app = express();

// Middlewares
app.use(morgan('combined'));
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/lands', landRoutes);
app.use('/api/txns', txnRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json(errorHandler(err));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on ${PORT}`));

module.exports = app;
