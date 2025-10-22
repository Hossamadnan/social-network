const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// إرسال رسالة
router.post('/', verifyToken, async (req, res) => {
  try {
    const { recipientId, content } = req.body;
    const senderId = req.userId;

    if (!recipientId || !content) {
      return res.status(400).json({ error: 'Recipient and content are required' });
    }

    if (senderId === recipientId) {
      return res.status(400).json({ error: 'Cannot send message to yourself' });
    }

    const messageRef = await db.collection('messages').add({
      senderId,
      recipientId,
      content,
      read: false,
      createdAt: new Date()
    });

    res.status(201).json({
      message: 'Message sent successfully',
      messageId: messageRef.id
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: error.message });
  }
});

// الحصول على محادثة بين مستخدمين
router.get('/conversation/:otherUserId', verifyToken, async (req, res) => {
  try {
    const { otherUserId } = req.params;
    const userId = req.userId;

    const messagesSnapshot = await db.collection('messages')
      .where('senderId', 'in', [userId, otherUserId])
      .orderBy('createdAt', 'asc')
      .get();

    const messages = messagesSnapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(msg => 
        (msg.senderId === userId && msg.recipientId === otherUserId) ||
        (msg.senderId === otherUserId && msg.recipientId === userId)
      );

    // تحديد الرسائل كمقروءة
    const batch = db.batch();
    messagesSnapshot.docs.forEach(doc => {
      if (doc.data().recipientId === userId && !doc.data().read) {
        batch.update(doc.ref, { read: true });
      }
    });
    await batch.commit();

    res.json(messages);
  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ error: error.message });
  }
});

// الحصول على الرسائل الجديدة
router.get('/inbox/unread', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;

    const unreadSnapshot = await db.collection('messages')
      .where('recipientId', '==', userId)
      .where('read', '==', false)
      .orderBy('createdAt', 'desc')
      .get();

    const unreadMessages = unreadSnapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));

    res.json(unreadMessages);
  } catch (error) {
    console.error('Get unread messages error:', error);
    res.status(500).json({ error: error.message });
  }
});

// حذف رسالة
router.delete('/:messageId', verifyToken, async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.userId;

    const message = await db.collection('messages').doc(messageId).get();
    
    if (!message.exists) {
      return res.status(404).json({ error: 'Message not found' });
    }

    if (message.data().senderId !== userId && message.data().recipientId !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await db.collection('messages').doc(messageId).delete();
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

