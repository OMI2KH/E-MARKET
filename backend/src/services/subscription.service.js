// backend/src/services/subscription.service.js
const stripe = require('stripe')(process.env.STRIPE_SECRET);

module.exports = {
  createSubscription: async (userId, priceId) => {
    try {
      if (!userId) throw new Error('User ID is required');
      if (!priceId) throw new Error('Price ID is required for subscription');

      // TODO: Retrieve or create Stripe Customer for this user
      const customer = await stripe.customers.create({
        metadata: { userId }
      });

      // Create subscription
      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{ price: priceId }],
        expand: ['latest_invoice.payment_intent'],
        metadata: { userId }
      });

      return {
        subscriptionId: subscription.id,
        status: subscription.status,
        clientSecret: subscription.latest_invoice.payment_intent.client_secret
      };
    } catch (err) {
      console.error('Stripe subscription error:', err.message);
      throw new Error('Failed to create subscription: ' + err.message);
    }
  }
};
