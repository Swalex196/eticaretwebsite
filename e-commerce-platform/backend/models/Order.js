import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true, min: 1 }
});

const paymentDetailsSchema = new mongoose.Schema({
  cardNumber: String,
  cardHolder: String,
  expiryDate: String,
  cvv: String,
  iban: String
});

const addressSchema = new mongoose.Schema({
  addressLine1: String,
  city: String,
  postalCode: String,
  country: String
});

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] },
  items: [cartItemSchema],
  total: { type: Number, required: true },
  paymentMethod: { 
    type: String, 
    enum: ['Kredi / Banka Kartı', 'EFT / Havale', 'Kapıda Ödeme'],
    required: true 
  },
  paymentDetails: paymentDetailsSchema,
  shippingAddress: addressSchema,
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  }
}, {
  timestamps: true
});

export default mongoose.model('Order', orderSchema);
