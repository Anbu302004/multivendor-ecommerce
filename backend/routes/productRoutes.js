const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const {
  getAllProducts, getProductById, createProduct,
  updateProduct, deleteProduct, getMyProducts
} = require('../controllers/productController');

router.get('/', getAllProducts);
router.get('/my-products', protect, restrictTo('seller'), getMyProducts);
router.get('/:id', getProductById);
router.post('/', protect, restrictTo('seller'), createProduct);
router.put('/:id', protect, restrictTo('seller'), updateProduct);
router.delete('/:id', protect, restrictTo('seller'), deleteProduct);

module.exports = router;