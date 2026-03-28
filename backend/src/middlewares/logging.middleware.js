// backend/src/middlewares/logging.middleware.js
const morgan = require('morgan');

// Optional: use custom token for response time
morgan.token('status', (req, res) => res.statusCode);

module.exports = morgan(function (tokens, req, res) {
  return [
    new Date().toISOString(),
    tokens.method(req, res),
    tokens.url(req, res),
    tokens.status(req, res),
    tokens['response-time'](req, res), 'ms'
  ].join(' | ');
});
