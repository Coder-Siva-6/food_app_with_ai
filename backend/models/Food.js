const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
  },
  rating: {
    type: Number,
    default: 0,
  },
  image: {
    type: String,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
  },
  orderCount: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

foodSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Food', foodSchema);
