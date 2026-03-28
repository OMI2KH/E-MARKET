// backend/src/routes/user.routes.js
const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/user.controller');

// POST: Register a new user
router.post('/register', async (req, res, next) => {
  try {
    await userCtrl.register(req, res);
  } catch (err) {
    next(err);
  }
});

// POST: Login existing user
router.post('/login', async (req, res, next) => {
  try {
    await userCtrl.login(req, res);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
