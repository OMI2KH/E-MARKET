const LandTitle = require('../models/LandTitle');
const axios = require('axios');

exports.getValuation = async (req, res) => {
  try {
    const data = req.body;

    // Call AI valuation service
    const response = await axios.post(`${process.env.AI_SERVICE_URL || 'http://localhost:8000'}/valuation/`, data, {
      timeout: 10000, // 10 seconds timeout
    });

    res.json(response.data);
  } catch (err) {
    console.error('AI valuation error:', err.message);
    res.status(500).json({ error: 'AI service error', details: err.message });
  }
};

exports.createLand = async (req, res) => {
  try {
    const land = new LandTitle(req.body);
    await land.save();
    res.status(201).json({ message: 'Land registered successfully', land });
  } catch (err) {
    console.error('Create land error:', err.message);
    res.status(400).json({ error: 'Failed to create land', details: err.message });
  }
};
