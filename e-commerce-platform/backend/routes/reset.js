import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

// Tüm verileri sıfırla
router.post('/', async (req, res) => {
  try {
    // Tüm koleksiyonları temizle
    const collections = ['users', 'products', 'orders', 'conversations'];
    
    for (const collection of collections) {
      await mongoose.connection.db.collection(collection).deleteMany({});
    }
    
    console.log('Tüm veriler sıfırlandı');
    res.json({ message: 'Tüm veriler başarıyla sıfırlandı' });
  } catch (error) {
    console.error('Veri sıfırlama hatası:', error);
    res.status(500).json({ message: 'Veri sıfırlama hatası' });
  }
});

export default router;
