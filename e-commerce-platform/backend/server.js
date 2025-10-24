import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB bağlantısı (opsiyonel)
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB bağlantısı başarılı');
  } catch (err) {
    console.log('MongoDB bağlantısı başarısız, mock data kullanılacak:', err.message);
  }
};

connectDB();

// Başlangıç verilerini ekle
const addInitialData = async () => {
  try {
    const User = (await import('./models/User.js')).default;
    const Product = (await import('./models/Product.js')).default;
    
    // Admin kullanıcısı var mı kontrol et
    const adminExists = await User.findOne({ email: 'admin@example.com' });
    if (!adminExists) {
      const bcrypt = (await import('bcryptjs')).default;
      const hashedPassword = await bcrypt.hash('admin', 10);
      
      await User.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'corporate',
        phoneNumber: '5559998877'
      });
      console.log('Admin kullanıcısı oluşturuldu');
    }
    
    // Test müşterisi var mı kontrol et
    const customerExists = await User.findOne({ email: 'ayse.yilmaz@example.com' });
    if (!customerExists) {
      const bcrypt = (await import('bcryptjs')).default;
      const hashedPassword = await bcrypt.hash('123', 10);
      
      await User.create({
        name: 'Ayşe Yılmaz',
        email: 'ayse.yilmaz@example.com',
        password: hashedPassword,
        role: 'customer',
        phoneNumber: '5551112233'
      });
      console.log('Test müşterisi oluşturuldu');
    }
    
    // Örnek ürünler var mı kontrol et
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.create([
        {
          name: 'Altın Zarafet Yüzük',
          price: 2500.00,
          description: '14 ayar altından el işçiliğiyle üretilmiş bu zarif yüzük, her anınıza ışıltı katacak.',
          imageUrls: ['https://images.unsplash.com/photo-1611652033957-55e1a353604a?w=500&auto=format&fit=crop&q=60'],
          stock: 15,
          reviews: []
        },
        {
          name: 'Pırlanta Işıltısı Kolye',
          price: 7800.50,
          description: 'Merkezinde yer alan 0.5 karat pırlanta ile bu kolye, lüks ve şıklığı bir araya getiriyor.',
          imageUrls: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&auto=format&fit=crop&q=60'],
          stock: 8,
          reviews: []
        }
      ]);
      console.log('Örnek ürünler oluşturuldu');
    }
  } catch (error) {
    console.error('Başlangıç verileri eklenirken hata:', error);
  }
};

// Başlangıç verilerini ekle
setTimeout(addInitialData, 2000);

// Routes
import productsRouter from './routes/products.js';
import usersRouter from './routes/users.js';
import ordersRouter from './routes/orders.js';
import conversationsRouter from './routes/conversations.js';
import resetRouter from './routes/reset.js';

app.use('/api/products', productsRouter);
app.use('/api/users', usersRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/conversations', conversationsRouter);
app.use('/api/reset', resetRouter);

// Ana route
app.get('/', (req, res) => {
  res.json({ message: 'E-ticaret API çalışıyor!' });
});

// Hata yakalama middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Sunucu hatası!' });
});

app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor`);
});
