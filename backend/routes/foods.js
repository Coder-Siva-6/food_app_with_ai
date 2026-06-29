const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const Food = require('../models/Food');
const User = require('../models/User');

const router = express.Router();

const optionalAuth = (req, res, next) => {
  const token = req.cookies.token || (req.header('Authorization') && req.header('Authorization').replace('Bearer ', ''));
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
      req.user = decoded.user;
    } catch (e) {
      console.log('Invalid optional token');
    }
  }
  next();
};

router.get('/', optionalAuth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;
    const search = req.query.search;
    const categoryId = req.query.categoryId;

    let userFavorites = [];
    if (req.user) {
      const user = await User.findById(req.user.id);
      if (user) userFavorites = user.favorites || [];
    }

    const matchStage = {};
    if (search) {
      matchStage.title = { $regex: search, $options: 'i' };
    }
    
    // Strict categoryId filtering
    if (categoryId && categoryId !== 'All') {
      if (mongoose.Types.ObjectId.isValid(categoryId)) {
        matchStage.category = new mongoose.Types.ObjectId(categoryId);
      }
    }

    const pipeline = [];
    if (Object.keys(matchStage).length > 0) {
      pipeline.push({ $match: matchStage });
    }

    pipeline.push({
      $addFields: {
        isFavorite: { $in: ['$_id', userFavorites] }
      }
    });

    pipeline.push({
      $sort: {
        isFavorite: -1, // true (1) before false (0)
        orderCount: -1,
        _id: -1
      }
    });

    pipeline.push({ $skip: skip });
    pipeline.push({ $limit: limit });

    // Lookup category details
    pipeline.push({
      $lookup: {
        from: 'categories',
        localField: 'category',
        foreignField: '_id',
        as: 'categoryDetails'
      }
    });
    pipeline.push({
      $addFields: {
        category: { $arrayElemAt: ['$categoryDetails', 0] }
      }
    });
    pipeline.push({ $project: { categoryDetails: 0 } });

    const foods = await Food.aggregate(pipeline);
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
