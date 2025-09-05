const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    storage: Number,
    description: String,
    imageUrl: String,
    sizes: [String],
    inStock: Boolean,
      createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);