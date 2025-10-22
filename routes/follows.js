const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// متابعة مستخدم
router.post('/:targetUserId', verifyToken, async (req, res) => {
  try {
    const { targetUserId } = req.params;
    const userId = req.userId;

    if (userId === targetUserId) {
      return res.status(400).json({ error: 'Cannot follow yourself' });
    }

    const targetUser = await db.collection('users').doc(targetUserId).get();
    if (!targetUser.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    const currentUser = await db.collection('users').doc(userId).get();
    const currentUserData = currentUser.data();
    const following = currentUserData.following || [];

    if (following.includes(targetUserId)) {
      return res.status(400).json({ error: 'Already following' });
    }

    // إضافة المستخدم إلى قائمة المتابعين
    following.push(targetUserId);
    await db.collection('users').doc(userId).update({ following });

    // إضافة المستخدم الحالي إلى قائمة متابعي المستخدم المستهدف
    const targetUserData = targetUser.data();
    const followers = targetUserData.followers || [];
    followers.push(userId);
    await db.collection('users').doc(targetUserId).update({ followers });

    res.json({ message: 'User followed successfully' });
  } catch (error) {
    console.error('Follow user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// إلغاء المتابعة
router.delete('/:targetUserId', verifyToken, async (req, res) => {
  try {
    const { targetUserId } = req.params;
    const userId = req.userId;

    const currentUser = await db.collection('users').doc(userId).get();
    const currentUserData = currentUser.data();
    let following = currentUserData.following || [];

    following = following.filter(id => id !== targetUserId);
    await db.collection('users').doc(userId).update({ following });

    const targetUser = await db.collection('users').doc(targetUserId).get();
    const targetUserData = targetUser.data();
    let followers = targetUserData.followers || [];

    followers = followers.filter(id => id !== userId);
    await db.collection('users').doc(targetUserId).update({ followers });

    res.json({ message: 'User unfollowed successfully' });
  } catch (error) {
    console.error('Unfollow user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// التحقق من المتابعة
router.get('/:targetUserId/check', verifyToken, async (req, res) => {
  try {
    const { targetUserId } = req.params;
    const userId = req.userId;

    const currentUser = await db.collection('users').doc(userId).get();
    const currentUserData = currentUser.data();
    const following = currentUserData.following || [];

    const isFollowing = following.includes(targetUserId);
    res.json({ isFollowing });
  } catch (error) {
    console.error('Check follow error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

