import React from 'react';
import { motion } from 'framer-motion';
import './Header.css';

const Header = ({ currentUser, onLogout, onNavigate, onToggleAuthModal, cartItemCount }) => {
  const handleNavigation = (view) => {
    onNavigate(view);
  };

  return (
    <header className="header">
      <div className="header-container">
        <motion.h1 
          className="logo" 
          onClick={() => handleNavigation('home')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          ShoeStore
        </motion.h1>
        
        <nav className="nav">
          <motion.button 
            className={`nav-link ${window.location.hash === '#/' ? 'active' : ''}`}
            onClick={() => handleNavigation('home')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Home
          </motion.button>
          <motion.button 
            className={`nav-link ${window.location.hash === '#/products' ? 'active' : ''}`}
            onClick={() => handleNavigation('product')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Products
          </motion.button>
          <motion.button 
            className={`nav-link ${window.location.hash === '#/cart' ? 'active' : ''}`}
            onClick={() => handleNavigation('cart')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Cart ({cartItemCount})
          </motion.button>
        </nav>

        <div className="user-actions">
          {currentUser ? (
            <motion.div 
              className="user-info"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span>Welcome, {currentUser.name}</span>
              <motion.button 
                className="logout-btn"
                onClick={onLogout}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Logout
              </motion.button>
            </motion.div>
          ) : (
            <motion.div 
              className="auth-buttons"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.button 
                className="auth-btn login-btn"
                onClick={() => onToggleAuthModal('login')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Login
              </motion.button>
              <motion.button 
                className="auth-btn signup-btn"
                onClick={() => onToggleAuthModal('signup')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Signup
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;