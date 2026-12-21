import React from 'react';
import ProductList from '../components/ProductList';
import { motion } from 'framer-motion';

const ProductPage = () => {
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
    },
    {
      id: 4,
      name: 'Hiking Boots',
      description: 'Durable hiking boots with excellent grip and support.',
      price: 149.99,
      category: 'Hiking',
      image: 'https://via.placeholder.com/300x300?text=Hiking+Boots'
    },
    {
      id: 5,
      name: 'Basketball Shoes',
      description: 'High-performance basketball shoes with ankle support.',
      price: 99.99,
      category: 'Sports',
      image: 'https://via.placeholder.com/300x300?text=Basketball+Shoes'
    },
    {
      id: 6,
      name: 'Sandals',
      description: 'Comfortable sandals perfect for summer days.',
      price: 49.99,
      category: 'Summer',
      image: 'https://via.placeholder.com/300x300?text=Sandals'
    }
  ];

  return (
    <motion.div 
      className="product-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        All Products
      </motion.h1>
      <ProductList products={sampleProducts} />
    </motion.div>
  );
};

export default ProductPage;