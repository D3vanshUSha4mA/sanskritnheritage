const mongoose = require('mongoose');

const institutionSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  region: { type: String, enum: ['india', 'global'], required: true }, // Helps us filter!
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  description: { type: String, required: true },
  website: { type: String },
  email: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Institution', institutionSchema);