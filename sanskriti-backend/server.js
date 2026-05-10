require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Initialize Express
const app = express();

// Middleware
app.use(cors()); // Allow frontend to fetch data
app.use(express.json()); // Allow API to parse JSON data

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB successfully connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Basic health check route
app.get('/', (req, res) => {
  res.send('Sanskriti API is running!');
});

// Start the server
const PORT = process.env.PORT || 5000;
// Import the Model
const Institution = require('./models/Institution');

// GET all institutions by region (e.g., /api/institutions/india or /api/institutions/global)
app.get('/api/institutions/:region', async (req, res) => {
  try {
    const region = req.params.region;
    // Find all institutions where the region matches the URL parameter
    const institutions = await Institution.find({ region: region });
    res.json(institutions);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});