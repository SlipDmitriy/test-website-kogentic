import React from 'react';
import ProductList from '../components/ProductList';
import { motion } from 'framer-motion';

const HomePage = () => {
  const sampleProducts = [
    {
      id: 1,
      name: 'Running Shoes',
      description: 'Lightweight and comfortable running shoes for all terrains.',
      price: 89.99,
      category: 'Running',
      image: 'https://via.placeholder.com/300x300?text=Running+Shoes'
    },
    {
      id: 2,
      name: 'Casual Sneakers',
      description: 'Stylish casual sneakers perfect for everyday wear.',
      price: 69.99,
      category: 'Casual',
      image: 'https://via.placeholder.com/300x300?text=Casual+Sneakers'
    },
    {
      id: 3,
      name: 'Formal Oxfords',
      description: 'Elegant formal shoes for business and special occasions.',
      price: 129.99,
      category: 'Formal',
      image: 'https://via.placeholder.com/300x300?text=Formal+Oxfords'
    }
  ];

  return (
    <div className="home-page">
      <motion.section 
        className="hero-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Welcome to ShoeStore
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Your one-stop shop for premium footwear
        </motion.p>
      </motion.section>
      
      <motion.section 
        className="featured-products"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          Featured Products
        </motion.h2>
        <ProductList products={sampleProducts} />
      </motion.section>
    </div>
  );
};

export default HomePage;