const mongoose = require('mongoose');

const adSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['slider', 'single', 'square'],
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  title: {
    type: String
  },
  link: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Ad', adSchema);