const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus
} = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

// @route   POST /api/orders
// @desc    Create a new order
// @access  Public (can be protected if needed)
router.post('/', [
  body('customerName').notEmpty().withMessage('Customer name is required'),
  body('address').notEmpty().withMessage('Delivery address is required'),
  body('mobile').matches(/^[0-9]{10}$/).withMessage('Please enter a valid 10-digit mobile number'),
  body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('total').isNumeric().withMessage('Total must be a number')
], createOrder);

// @route   GET /api/orders
// @desc    Get all orders
// @access  Private
router.get('/', protect, getOrders);

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', protect, getOrderById);

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private
router.put('/:id/status', protect, updateOrderStatus);

module.exports = router;
