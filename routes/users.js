const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// الحصول على ملف المستخدم
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await db.collection('users').doc(userId).get();

    if (!user.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    const userData = user.data();
    // إزالة كلمة المرور من الاستجابة
    delete userData.passwordHash;

    res.json(userData);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// تحديث ملف المستخدم
router.put('/:userId', verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { fullName, bio, profileImage } = req.body;

    // التحقق من أن المستخدم يعدل ملفه الخاص
    if (req.userId !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await db.collection('users').doc(userId).update({
      fullName: fullName || '',
      bio: bio || '',
      profileImage: profileImage || null,
      updatedAt: new Date()
    });

    const updatedUser = await db.collection('users').doc(userId).get();
    const userData = updatedUser.data();
    delete userData.passwordHash;

    res.json({
      message: 'Profile updated successfully',
      user: userData
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// الحصول على قائمة المتابعين
router.get('/:userId/followers', async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await db.collection('users').doc(userId).get();

    if (!user.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    const followers = user.data().followers || [];
    res.json({ followers });
  } catch (error) {
    console.error('Get followers error:', error);
    res.status(500).json({ error: error.message });
  }
});

// الحصول على قائمة المتابعين
router.get('/:userId/following', async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await db.collection('users').doc(userId).get();

    if (!user.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    const following = user.data().following || [];
    res.json({ following });
  } catch (error) {
    console.error('Get following error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

