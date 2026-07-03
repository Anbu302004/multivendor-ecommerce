const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const {
  createOrder, getMyOrders, getSellerOrders,
  updateOrderStatus, getOrderById
} = require('../controllers/orderController');

router.post('/', protect, restrictTo('buyer'), createOrder);
router.get('/my-orders', protect, restrictTo('buyer'), getMyOrders);
router.get('/seller-orders', protect, restrictTo('seller'), getSellerOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/status', protect, restrictTo('seller'), updateOrderStatus);

module.exports = router;