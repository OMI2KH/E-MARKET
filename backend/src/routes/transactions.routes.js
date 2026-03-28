// backend/src/routes/transaction.routes.js
const express = require('express');
const router = express.Router();
const txnCtrl = require('../controllers/transaction.controller');
const auth = require('../middlewares/auth.middleware');

// POST: Buy land token
router.post('/buy', auth, async (req, res, next) => {
  try {
    await txnCtrl.buyToken(req, res);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
