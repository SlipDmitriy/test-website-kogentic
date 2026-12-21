import React, { useState } from 'react';
import { motion } from 'framer-motion';

const LoginForm = ({ onLogin, onSwitchToSignup, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    // Simulate login API call
    setTimeout(() => {
      const mockUser = {
        id: 1,
        name: 'John Doe',
        email: email
      };
      
      onLogin(mockUser);
    }, 500);
  };

  return (
    <motion.form 
      className="login-form" 
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.h2 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        Login
      </motion.h2>
      
      {error && (
        <motion.p 
          className="error-message"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.p>
      )}
      
      <div className="form-group">
        <label htmlFor="email">Email:</label>
        <motion.input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          whileFocus={{ scale: 1.02 }}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="password">Password:</label>
        <motion.input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          whileFocus={{ scale: 1.02 }}
        />
      </div>
      
      <motion.button 
        type="submit" 
        className="submit-btn"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Login
      </motion.button>
      
      <motion.p 
        className="switch-form"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Don't have an account? 
        <motion.button 
          type="button" 
          className="switch-btn"
          onClick={onSwitchToSignup}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Sign up
        </motion.button>
      </motion.p>
      
      <motion.button 
        type="button" 
        className="close-btn"
        onClick={onClose}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Close
      </motion.button>
    </motion.form>
  );
};

export default LoginForm;