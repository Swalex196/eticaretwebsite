import mongoose from 'mongoose';

const purchaseSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  productName: { type: String, required: true },
  purchaseDate: { type: String, required: true },
  amount: { type: Number, required: true }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'corporate'], default: 'customer' },
  phoneNumber: { type: String },
  avatarUrl: { type: String },
  registrationDate: { type: String, default: () => new Date().toISOString().split('T')[0] },
  totalSpent: { type: Number, default: 0 },
  totalOrders: { type: Number, default: 0 },
  returnRequests: { type: Number, default: 0 },
  purchaseHistory: [purchaseSchema]
}, {
  timestamps: true
});

export default mongoose.model('User', userSchema);
