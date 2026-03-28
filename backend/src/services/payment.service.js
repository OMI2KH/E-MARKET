// backend/src/services/payment.service.js
const stripe = require('stripe')(process.env.STRIPE_SECRET);

module.exports = {
  createPayment: async (amount, token, description = 'E–Land Investment') => {
    try {
      if (!amount || amount <= 0) {
        throw new Error('Invalid amount');
      }
      if (!token) {
        throw new Error('Payment token is required');
      }

      const charge = await stripe.charges.create({
        amount: Math.round(amount * 100), // Stripe expects cents
        currency: 'usd',
        source: token,
        description
      });

      return {
        status: charge.status,
        id: charge.id,
        amount: charge.amount / 100,
        currency: charge.currency
      };
    } catch (err) {
      console.error('Stripe payment error:', err.message);
      throw new Error('Payment processing failed: ' + err.message);
    }
  }
};
