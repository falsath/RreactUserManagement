const express = require('express');
     const mongoose = require('mongoose');
     const cors = require('cors');
     const dotenv = require('dotenv');
     const path = require('path');
     const authRoutes = require('./routes/auth');
     const userRoutes = require('./routes/users');
     const authMiddleware = require('./middleware/auth');

     dotenv.config();

     const app = express();

     // Middleware
     app.use(cors({ origin: 'http://localhost:5173' }));
     app.use(express.json());
     app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

     // Routes
     app.use('/api/auth', authRoutes);
     app.use('/api/users', authMiddleware, userRoutes);
    
     // MongoDB Connection
     mongoose.connect(process.env.MONGO_URI, {
       useNewUrlParser: true,
       useUnifiedTopology: true,
     })
       .then(() => console.log('MongoDB connected'))
       .catch((err) => console.error('MongoDB connection error:', err));

     // Start Server
     const PORT = process.env.PORT || 5000;
     app.listen(PORT, () => console.log(`Server running on port ${PORT}`));