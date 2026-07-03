const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');

// View all sellers pending approval
exports.getPendingSellers = async (req, res) => {
  try {
    const sellers = await User.find({ role: 'seller', approved: false });
    res.json(sellers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Approve a seller
exports.approveSeller = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.role !== 'seller') {
      return res.status(404).json({ message: 'Seller not found' });
    }
    user.approved = true;
    await user.save();
    res.json({ message: 'Seller approved', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Reject/delete a seller
exports.rejectSeller = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.role !== 'seller') {
      return res.status(404).json({ message: 'Seller not found' });
    }
    await user.deleteOne();
    res.json({ message: 'Seller rejected and removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// View all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// View all orders (platform-wide)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// View all products (platform-wide)
exports.getAllProductsAdmin = async (req, res) => {
  try {
    const products = await Product.find().populate('sellerId', 'name email');
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};