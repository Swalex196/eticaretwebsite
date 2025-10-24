import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  author: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  date: { type: String, required: true },
  status: { type: String, enum: ['pending', 'approved'], default: 'pending' }
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  imageUrls: [{ type: String }],
  stock: { type: Number, required: true, min: 0 },
  reviews: [reviewSchema]
}, {
  timestamps: true
});

export default mongoose.model('Product', productSchema);
