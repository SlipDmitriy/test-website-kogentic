import React from 'react';
import Cart from '../components/Cart';
import { motion } from 'framer-motion';

const CartPage = ({ cartItems, removeFromCart, updateQuantity }) => {
  return (
    <motion.div 
      className="cart-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Shopping Cart
      </motion.h1>
      <Cart 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />
    </motion.div>
  );
};

export default CartPage;