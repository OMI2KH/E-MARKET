// backend/src/routes/land.routes.js
const express = require('express');
const router = express.Router();
const landCtrl = require('../controllers/land.controller');
const auth = require('../middlewares/auth.middleware');

// POST: Request valuation from AI service
router.post('/valuation', auth, async (req, res, next) => {
  try {
    // ✅ Placeholder: add validation for req.body (location, areaSize, etc.)
    await landCtrl.getValuation(req, res);
  } catch (err) {
    next(err);
  }
});

// POST: Create a new land title
router.post('/', auth, async (req, res, next) => {
  try {
    // ✅ Placeholder: validate input before saving to DB
    await landCtrl.createLand(req, res);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
