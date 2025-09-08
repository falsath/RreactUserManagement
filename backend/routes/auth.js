const express = require('express');
     const router = express.Router();
     const bcrypt = require('bcryptjs');
     const jwt = require('jsonwebtoken');
     const User = require('../models/User');

     // Register user
     router.post('/register', async (req, res) => {
       const { name, email, password, role } = req.body;
       try {
         // Validate input
         if (!name || !email || !password) {
           return res.status(400).json({ msg: 'Please provide name, email, and password' });
         }

         // Check for existing user
         let user = await User.findOne({ email });
         if (user) {
           return res.status(400).json({ msg: 'User already exists' });
         }

         // Create new user
         user = new User({
           name,
           email,
           password,
           role: role || 'user',
         });

         // Hash password
         const salt = await bcrypt.genSalt(10);
         user.password = await bcrypt.hash(password, salt);

         // Save user
         await user.save();

         // Generate JWT
         const payload = {
           user: {
             id: user.id,
             role: user.role,
           },
         };

         jwt.sign(
           payload,
           process.env.JWT_SECRET,
           { expiresIn: '1h' },
           (err, token) => {
             if (err) throw err;
             res.json({ token, user: { id: user.id, name, email, role } });
           }
         );
       } catch (err) {
         console.error('Registration error:', err);
         res.status(500).json({ msg: 'Server error', error: err.message });
       }
     });

     // Login user
     router.post('/login', async (req, res) => {
       const { email, password } = req.body;
       try {
         // Validate input
         if (!email || !password) {
           return res.status(400).json({ msg: 'Please provide email and password' });
         }

         // Check for user
         let user = await User.findOne({ email });
         if (!user) {
           return res.status(400).json({ msg: 'Invalid credentials' });
         }

         // Verify password
         const isMatch = await bcrypt.compare(password, user.password);
         if (!isMatch) {
           return res.status(400).json({ msg: 'Invalid credentials' });
         }

         // Generate JWT
         const payload = {
           user: {
             id: user.id,
             role: user.role,
           },
         };

         jwt.sign(
           payload,
           process.env.JWT_SECRET,
           { expiresIn: '1h' },
           (err, token) => {
             if (err) throw err;
             res.json({ token, user: { id: user.id, name: user.name, email, role: user.role } });
           }
         );
       } catch (err) {
         console.error('Login error:', err);
         res.status(500).json({ msg: 'Server error', error: err.message });
       }
     });

     module.exports = router;