const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const authenticateToken = require('../middleware/auth');

// GET /api/v1/cart
router.get('/', authenticateToken, cartController.getCart);

// POST /api/v1/cart/add
router.post('/add', authenticateToken, cartController.addToCart);

// DELETE /api/v1/cart/remove/:productId
router.delete('/remove/:productId', authenticateToken, cartController.removeFromCart);

module.exports = router;