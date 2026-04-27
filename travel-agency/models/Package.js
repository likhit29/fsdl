const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  destination: { type: String, required: true },
  country: { type: String, required: true },
  description: { type: String, required: true },
  shortDescription: { type: String, required: true },
  duration: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  rating: { type: Number, default: 4.5 },
  reviews: { type: Number, default: 0 },
  image: { type: String, required: true },
  highlights: [String],
  included: [String],
  category: { 
    type: String, 
    enum: ['adventure', 'beach', 'cultural', 'luxury', 'wildlife', 'honeymoon'],
    required: true 
  },
  featured: { type: Boolean, default: false },
  maxGroupSize: { type: Number, default: 15 },
  difficulty: { type: String, enum: ['easy', 'moderate', 'challenging'], default: 'easy' },
  startDates: [Date],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Package', packageSchema);
