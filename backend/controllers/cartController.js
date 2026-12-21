const Cart = require('../models/Cart');
const Product = require('../models/Product');
const mongoose = require('mongoose');

// Helper to validate product ID
function isValidProductId(productId) {
  return mongoose.Types.ObjectId.isValid(productId);
}

// Helper to validate quantity
function isValidQuantity(quantity) {
  return typeof quantity === 'number' && quantity > 0 && Number.isInteger(quantity);
}

const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Find or create cart for user
    let cart = await Cart.findOne({ user: userId }).populate({
      path: 'items.product',
      select: 'name price description images'
    });
    
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
      await cart.save();
    }
    
    res.status(200).json({
      success: true,
      data: cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching cart'
    });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity, size, color } = req.body;
    const userId = req.user.id;
    
    if (!productId || !quantity || !size || !color) {
      return res.status(400).json({
        success: false,
        message: 'Product ID, quantity, size and color are required'
      });
    }

    if (!isValidProductId(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format'
      });
    }

    if (!isValidQuantity(quantity)) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a positive integer'
      });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
    }

    // Find or create cart for user
    let cart = await Cart.findOne({ user: userId });
    
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }
    
    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(item => 
      item.product.toString() === productId && 
      item.size === size && 
      item.color === color
    );

    if (existingItemIndex !== -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        product: productId,
        quantity: parseInt(quantity),
        size,
        color
      });
    }

    // Calculate totals
    let totalItems = 0;
    let totalPrice = 0;
    
    for (const item of cart.items) {
      const product = await Product.findById(item.product);
      if (product) {
        totalItems += item.quantity;
        totalPrice += item.quantity * product.price;
      }
    }
    
    cart.totalItems = totalItems;
    cart.totalPrice = totalPrice;
    
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Item added to cart',
      data: cart
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors).map(err => err.message).join(', ')
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error adding item to cart'
    });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const productId = req.params.productId;
    const userId = req.user.id;
    
    if (!isValidProductId(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format'
      });
    }
    
    // Find or create cart for user
    let cart = await Cart.findOne({ user: userId });
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }
    
    const itemIndex = cart.items.findIndex(item => 
      item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    // Remove item from cart
    cart.items.splice(itemIndex, 1);
    
    // Recalculate totals
    let totalItems = 0;
    let totalPrice = 0;
    
    for (const item of cart.items) {
      const product = await Product.findById(item.product);
      if (product) {
        totalItems += item.quantity;
        totalPrice += item.quantity * product.price;
      }
    }
    
    cart.totalItems = totalItems;
    cart.totalPrice = totalPrice;
    
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Item removed from cart',
      data: cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error removing item from cart'
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart
};