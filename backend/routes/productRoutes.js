const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');

// @route   GET /api/products
// @desc    Get all products with optional search and filter
// @access  Public
router.get('/', getProducts);

// @route   GET /api/products/:id
// @desc    Get product by ID
// @access  Public
router.get('/:id', getProductById);

// @route   POST /api/products
// @desc    Create a new product
// @access  Private (Admin only - simplified for demo)
router.post('/', protect, createProduct);

// @route   PUT /api/products/:id
// @desc    Update a product
// @access  Private (Admin only - simplified for demo)
router.put('/:id', protect, updateProduct);

// @route   DELETE /api/products/:id
// @desc    Delete a product
// @access  Private (Admin only - simplified for demo)
router.delete('/:id', protect, deleteProduct);

module.exports = router;
