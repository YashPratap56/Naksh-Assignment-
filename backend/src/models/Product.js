const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  image: String,
  category: String,
  rating: { type: Number, default: 0 },
  reviews: [{ user: String, rating: Number, comment: String, date: Date }],
  stock: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);
