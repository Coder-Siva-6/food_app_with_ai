const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  label: {
    type: String,
    required: true,
  },
  icon: {
    type: String, // e.g. "local_pizza"
    required: true,
  }
});

module.exports = mongoose.model('Category', categorySchema);
