const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const productRoutes = require('./src/routes/productRoutes');
const authRoutes = require('./src/routes/authRoutes'); // 1. Auth routes ko import kiya

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Root Route
app.get('/', (req, res) => {
    res.send('Welcome to my Product API with Authentication!');
});

// Routes
app.use('/api/products', productRoutes); // Products CRUD
app.use('/api/auth', authRoutes);       // 2. Auth APIs (Register/Login) ko register kiya

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch((err) => console.error('❌ Could not connect to MongoDB', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});