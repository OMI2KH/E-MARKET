// backend/src/services/aiValuation.service.js
const axios = require('axios');

module.exports = {
  getPrediction: async (data, token) => {
    try {
      const response = await axios.post(
        process.env.AI_SERVICE_URL || 'http://localhost:8000/valuation/',
        data,
        {
          headers: {
            Authorization: `Bearer ${token || ''}`,
            'Content-Type': 'application/json'
          },
          timeout: 10000 // 10 seconds
        }
      );
      return response.data;
    } catch (err) {
      console.error('AI Valuation service error:', err.message);
      throw new Error('Failed to fetch AI valuation: ' + err.message);
    }
  }
};
