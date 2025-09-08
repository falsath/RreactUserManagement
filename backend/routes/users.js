const express = require('express');
     const router = express.Router();
     const User = require('../models/User');
     const auth = require('../middleware/auth');
     const multer = require('multer');
     const path = require('path');
     const bcrypt = require('bcryptjs');

     // Multer configuration for profile image uploads
     const storage = multer.diskStorage({
       destination: (req, file, cb) => {
         cb(null, 'uploads/');
       },
       filename: (req, file, cb) => {
         cb(null, Date.now() + path.extname(file.originalname));
       },
     });

     const upload = multer({
       storage,
       limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
       fileFilter: (req, file, cb) => {
         const filetypes = /jpeg|jpg|png/;
         const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
         const mimetype = filetypes.test(file.mimetype);
         if (extname && mimetype) {
           return cb(null, true);
         }
         cb(new Error('Only JPEG/PNG images are allowed'));
       },
     });

     // Multer error handling middleware
     const handleMulterError = (err, req, res, next) => {
       if (err instanceof multer.MulterError) {
         console.error('Multer error:', err);
         return res.status(400).json({ msg: 'File upload error', error: err.message });
       }
       if (err) {
         console.error('File filter error:', err);
         return res.status(400).json({ msg: 'File validation error', error: err.message });
       }
       next();
     };

     // Get user by ID
     router.get('/:id', auth, async (req, res) => {
       try {
         console.log('Fetching user by ID:', req.params.id);
         const user = await User.findById(req.params.id).select('-password');
         if (!user) {
           console.log('User not found:', req.params.id);
           return res.status(404).json({ msg: 'User not found' });
         }
         res.json(user);
       } catch (err) {
         console.error('Fetch user error:', err.message);
         res.status(500).json({ msg: 'Server error', error: err.message });
       }
     });

     // Update user profile
     router.put('/profile', [auth, upload.single('profileImage'), handleMulterError], async (req, res) => {
       try {
         console.log('Profile update request:', { body: req.body, file: req.file });
         const updates = {
           name: req.body.name,
           email: req.body.email,
           profileImage: req.file ? `/uploads/${req.file.filename}` : req.body.profileImage || '',
           updatedAt: Date.now(),
         };

         const user = await User.findByIdAndUpdate(
           req.user.id,
           { $set: updates },
           { new: true, runValidators: true }
         ).select('-password');

         if (!user) {
           console.log('User not found for update:', req.user.id);
           return res.status(404).json({ msg: 'User not found' });
         }

         res.json(user);
       } catch (err) {
         console.error('Update profile error:', err.message);
         res.status(500).json({ msg: 'Server error', error: err.message });
       }
     });

     // Admin: Get all users
     router.get('/', auth, async (req, res) => {
       try {
         console.log('Fetching all users, requester role:', req.user.role, 'User ID:', req.user.id);
         if (req.user.role !== 'admin') {
           console.log('Access denied for user:', req.user.id);
           return res.status(403).json({ msg: 'Access denied' });
         }
         const users = await User.find().select('-password');
         console.log('Users found:', users.length);
         res.json(users);
       } catch (err) {
         console.error('Fetch users error:', err.message);
         res.status(500).json({ msg: 'Server error', error: err.message });
       }
     });

     // Admin: Create user
     router.post('/', auth, async (req, res) => {
       try {
         console.log('Create user request:', req.body, 'Requester role:', req.user.role);
         if (req.user.role !== 'admin') {
           console.log('Access denied for user:', req.user.id);
           return res.status(403).json({ msg: 'Access denied' });
         }

         const { name, email, password, role } = req.body;

         let user = await User.findOne({ email });
         if (user) {
           console.log('User already exists:', email);
           return res.status(400).json({ msg: 'User already exists' });
         }

         user = new User({
           name,
           email,
           password,
           role: role || 'user',
         });

         const salt = await bcrypt.genSalt(10);
         user.password = await bcrypt.hash(password, salt);

         await user.save();
         console.log('User created:', user._id);
         res.json(user);
       } catch (err) {
         console.error('Create user error:', err.message);
         res.status(500).json({ msg: 'Server error', error: err.message });
       }
     });

     // Admin: Update user
     router.put('/:id', auth, async (req, res) => {
       try {
         console.log('Update user request, ID:', req.params.id, 'Data:', req.body, 'Requester role:', req.user.role);
         if (req.user.role !== 'admin') {
           console.log('Access denied for user:', req.user.id);
           return res.status(403).json({ msg: 'Access denied' });
         }

         const user = await User.findById(req.params.id);
         if (!user) {
           console.log('User not found:', req.params.id);
           return res.status(404).json({ msg: 'User not found' });
         }

         if (user._id.toString() === req.user.id && req.body.role !== 'admin') {
           console.log('Admin cannot remove their own admin role:', req.user.id);
           return res.status(403).json({ msg: 'Admin cannot remove their own admin role' });
         }

         const updates = {
           name: req.body.name,
           email: req.body.email,
           role: req.body.role,
           updatedAt: Date.now(),
         };

         const updatedUser = await User.findByIdAndUpdate(
           req.params.id,
           { $set: updates },
           { new: true, runValidators: true }
         ).select('-password');

         console.log('User updated:', updatedUser._id);
         res.json(updatedUser);
       } catch (err) {
         console.error('Update user error:', err.message);
         res.status(500).json({ msg: 'Server error', error: err.message });
       }
     });

     // Admin: Delete user
     router.delete('/:id', auth, async (req, res) => {
       try {
         console.log('Delete user request, ID:', req.params.id, 'Requester role:', req.user.role);
         if (req.user.role !== 'admin') {
           console.log('Access denied for user:', req.user.id);
           return res.status(403).json({ msg: 'Access denied' });
         }
         const user = await User.findById(req.params.id);
         if (!user) {
           console.log('User not found for deletion:', req.params.id);
           return res.status(404).json({ msg: 'User not found' });
         }
         if (user.role === 'admin') {
           console.log('Cannot delete admin user:', req.params.id);
           return res.status(403).json({ msg: 'Cannot delete admin user' });
         }
         await User.findByIdAndDelete(req.params.id);
         console.log('User deleted:', req.params.id);
         res.json({ msg: 'User deleted' });
       } catch (err) {
         console.error('Delete user error:', err.message);
         res.status(500).json({ msg: 'Server error', error: err.message });
       }
     });

     module.exports = router;