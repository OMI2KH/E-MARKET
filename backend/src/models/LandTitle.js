const mongoose = require('mongoose');

const landSchema = new mongoose.Schema({
  location: {
    type: String,
    required: true,
    trim: true
  },
  areaSize: {
    type: Number,
    required: true,
    min: 1
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tokenId: {
    type: String,
    unique: true,
    sparse: true
  },
  value: {
    type: Number,
    required: true,
    min: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('LandTitle', landSchema);
