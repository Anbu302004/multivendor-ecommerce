const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const {
  getPendingSellers, approveSeller, rejectSeller,
  getAllUsers, getAllOrders, getAllProductsAdmin
} = require('../controllers/adminController');

router.use(protect, restrictTo('admin'));

router.get('/sellers/pending', getPendingSellers);
router.put('/sellers/:id/approve', approveSeller);
router.delete('/sellers/:id/reject', rejectSeller);
router.get('/users', getAllUsers);
router.get('/orders', getAllOrders);
router.get('/products', getAllProductsAdmin);

module.exports = router;