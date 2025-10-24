import express from 'express';
import Conversation from '../models/Conversation.js';

const router = express.Router();

// Tüm konuşmaları getir
router.get('/', async (req, res) => {
  try {
    const conversations = await Conversation.find();
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Kullanıcının konuşmalarını getir
router.get('/user/:userId', async (req, res) => {
  try {
    const conversations = await Conversation.find({ customerId: req.params.userId });
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Tek konuşma getir
router.get('/:id', async (req, res) => {
  try {
    const conversation = await Conversation.findById(req.params.id);
    if (!conversation) {
      return res.status(404).json({ message: 'Konuşma bulunamadı' });
    }
    res.json(conversation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Yeni konuşma oluştur
router.post('/', async (req, res) => {
  try {
    const conversation = new Conversation(req.body);
    const savedConversation = await conversation.save();
    res.status(201).json(savedConversation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Mesaj gönder
router.post('/:id/messages', async (req, res) => {
  try {
    const { text, sender } = req.body;
    const conversation = await Conversation.findById(req.params.id);
    
    if (!conversation) {
      return res.status(404).json({ message: 'Konuşma bulunamadı' });
    }

    const newMessage = {
      sender,
      text,
      timestamp: new Date().toISOString(),
      read: true
    };

    conversation.messages.push(newMessage);
    conversation.lastMessage = text;
    conversation.lastMessageTimestamp = newMessage.timestamp;
    
    if (sender === 'user') {
      conversation.unreadCount = (conversation.unreadCount || 0) + 1;
    }

    const savedConversation = await conversation.save();
    res.json(savedConversation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Konuşmayı okundu olarak işaretle
router.put('/:id/read', async (req, res) => {
  try {
    const conversation = await Conversation.findByIdAndUpdate(
      req.params.id,
      { unreadCount: 0 },
      { new: true }
    );
    
    if (!conversation) {
      return res.status(404).json({ message: 'Konuşma bulunamadı' });
    }
    res.json(conversation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
