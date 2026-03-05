const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  getFeaturedProducts,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
  getAdminProducts,
  getStats
} = require('../controllers/productController');
const { isAuthenticated, isAdmin } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

// Public routes - Specific routes must come before generic :id routes
router.get('/featured', getFeaturedProducts);
router.get('/category/:category', getProductsByCategory);
router.get('/stats', getStats);
router.get('/:id', getProduct);

// This route handles /products?category=Lehengas (query param)
router.get('/', getProducts);

// Admin routes
router.get('/admin/all', isAuthenticated, isAdmin, getAdminProducts);
router.post('/', isAuthenticated, isAdmin, upload.array('images', 5), createProduct);
router.put('/:id', isAuthenticated, isAdmin, upload.array('images', 5), updateProduct);
router.delete('/:id', isAuthenticated, isAdmin, deleteProduct);

module.exports = router;
