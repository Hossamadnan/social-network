const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// الحصول على الإشعارات
router.get('/', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;

    const notificationsSnapshot = await db.collection('notifications')
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get();

    const notifications = notificationsSnapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));

    res.json(notifications);
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ error: error.message });
  }
});

// إنشاء إشعار
router.post('/', verifyToken, async (req, res) => {
  try {
    const { userId, type, message, relatedUserId, relatedPostId } = req.body;

    const notificationRef = await db.collection('notifications').add({
      userId,
      type, // 'like', 'comment', 'follow', 'message'
      message,
      relatedUserId: relatedUserId || null,
      relatedPostId: relatedPostId || null,
      read: false,
      createdAt: new Date()
    });

    res.status(201).json({
      message: 'Notification created',
      notificationId: notificationRef.id
    });
  } catch (error) {
    console.error('Create notification error:', error);
    res.status(500).json({ error: error.message });
  }
});

// تحديد إشعار كمقروء
router.put('/:notificationId/read', verifyToken, async (req, res) => {
  try {
    const { notificationId } = req.params;

    await db.collection('notifications').doc(notificationId).update({
      read: true
    });

    res.json({ message: 'Notification marked as read' });
  } catch (error) {
    console.error('Mark notification error:', error);
    res.status(500).json({ error: error.message });
  }
});

// حذف إشعار
router.delete('/:notificationId', verifyToken, async (req, res) => {
  try {
    const { notificationId } = req.params;

    await db.collection('notifications').doc(notificationId).delete();
    res.json({ message: 'Notification deleted' });
  } catch (error) {
    console.error('Delete notification error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

