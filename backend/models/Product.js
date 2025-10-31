const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  brand: { type: String },
  description: { type: String },
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  addedDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", productSchema);
