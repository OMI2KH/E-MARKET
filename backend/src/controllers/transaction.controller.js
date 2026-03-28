// backend/src/controllers/transaction.controller.js
const Transaction = require('../models/Transaction');
const web3 = require('../services/blockchain.service');

exports.buyToken = async (req, res) => {
  try {
    const { userId, landId, amount } = req.body;

    if (!userId || !landId || !amount) {
      return res.status(400).json({ error: 'Missing required fields: userId, landId, amount' });
    }

    // Blockchain interaction
    const tx = await web3.buyLandToken({ userId, landId, amount });

    // Save transaction record
    const transaction = new Transaction({
      userId,
      landId,
      amount,
      txHash: tx.hash,
      status: tx.status || 'pending'
    });

    await transaction.save();

    res.status(201).json({
      message: 'Transaction successful',
      transaction
    });
  } catch (err) {
    console.error('Buy token error:', err.message);
    res.status(500).json({ error: 'Transaction failed', details: err.message });
  }
};
