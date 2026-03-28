const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
  landId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LandTitle',
    required: true
  },
  fraction: {
    type: Number,
    required: true,
    min: 0,
    max: 1
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Token', tokenSchema);
