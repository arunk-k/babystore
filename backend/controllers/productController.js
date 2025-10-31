const Product = require("../models/Product");

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (err) {
    res.status(500).json({ message: "Error fetching products" })
  }
};

exports.createProduct = async (req, res) => {
  try {
    const data = req.body
    const newProduct = new Product(data)
    const saved = await newProduct.save()
    res.json(saved)
  } catch (err) {
    res.status(500).json({ message: "Error adding product" })
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params
    const updated = await Product.findByIdAndUpdate(id, req.body)
    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: "Error updating product" })
  }
};


exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params
    await Product.findByIdAndDelete(id)
    res.json({ message: "Product deleted successfully" })
  } catch (err) {
    res.status(500).json({ message: "Error deleting product" })
  }
};
