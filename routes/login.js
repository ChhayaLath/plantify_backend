const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const router = express.Router();

router.post('/', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    req.session.user = {
      userId: user._id,
      username: user.username,
      email: user.email,
      role: user.role, // Store role in session
    };

    console.log("Session after login:", req.session.user); // Debug session

    res.status(200).json({ 
      message: 'Login successful',
      role: user.role // Return the user's role
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
