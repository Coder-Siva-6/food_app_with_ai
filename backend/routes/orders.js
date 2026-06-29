const express = require('express');
const Order = require('../models/Order');
const auth = require('../middleware/auth');

const router = express.Router();

// Create order
router.post('/', auth, async (req, res) => {
  const { items, totalAmount } = req.body;
  try {
    const newOrder = new Order({
      user: req.user.id,
      items,
      totalAmount
    });
    const order = await newOrder.save();

    // Increment orderCount for each food item
    const Food = require('../models/Food');
    for (const item of items) {
      await Food.findByIdAndUpdate(item.foodId, { $inc: { orderCount: item.quantity } });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user orders
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).populate('items.foodId');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
