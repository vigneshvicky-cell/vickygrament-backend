const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const pool = require('./config/db');

// Load env vars
dotenv.config();

const app = express();

// Body parser
app.use(express.json());

// Enable CORS for frontend and admin
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:5173'], // Add your frontend/admin URLs
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

// Mount routers
app.use('/api/dresses', require('./routes/dressRoutes'));

// Basic testing route
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'Vicky Garments API is running...' });
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});
