const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// إضافة إعجاب على منشور
router.post('/post/:postId', verifyToken, async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.userId;

    const post = await db.collection('posts').doc(postId).get();
    if (!post.exists) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const postData = post.data();
    const likes = postData.likes || [];

    // التحقق من أن المستخدم لم يعجب من قبل
    if (likes.includes(userId)) {
      return res.status(400).json({ error: 'Already liked' });
    }

    likes.push(userId);
    await db.collection('posts').doc(postId).update({ likes });

    res.json({ message: 'Post liked successfully', likes: likes.length });
  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({ error: error.message });
  }
});

// إزالة إعجاب من منشور
router.delete('/post/:postId', verifyToken, async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.userId;

    const post = await db.collection('posts').doc(postId).get();
    if (!post.exists) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const postData = post.data();
    let likes = postData.likes || [];

    likes = likes.filter(id => id !== userId);
    await db.collection('posts').doc(postId).update({ likes });

    res.json({ message: 'Like removed successfully', likes: likes.length });
  } catch (error) {
    console.error('Unlike post error:', error);
    res.status(500).json({ error: error.message });
  }
});

// إضافة إعجاب على تعليق
router.post('/comment/:commentId', verifyToken, async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.userId;

    const comment = await db.collection('comments').doc(commentId).get();
    if (!comment.exists) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    const commentData = comment.data();
    const likes = commentData.likes || [];

    if (likes.includes(userId)) {
      return res.status(400).json({ error: 'Already liked' });
    }

    likes.push(userId);
    await db.collection('comments').doc(commentId).update({ likes });

    res.json({ message: 'Comment liked successfully', likes: likes.length });
  } catch (error) {
    console.error('Like comment error:', error);
    res.status(500).json({ error: error.message });
  }
});

// إزالة إعجاب من تعليق
router.delete('/comment/:commentId', verifyToken, async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.userId;

    const comment = await db.collection('comments').doc(commentId).get();
    if (!comment.exists) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    const commentData = comment.data();
    let likes = commentData.likes || [];

    likes = likes.filter(id => id !== userId);
    await db.collection('comments').doc(commentId).update({ likes });

    res.json({ message: 'Like removed successfully', likes: likes.length });
  } catch (error) {
    console.error('Unlike comment error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

