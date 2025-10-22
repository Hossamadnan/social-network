const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// إضافة تعليق على منشور
router.post('/:postId', verifyToken, async (req, res) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;
    const userId = req.userId;

    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'Comment content is required' });
    }

    const post = await db.collection('posts').doc(postId).get();
    if (!post.exists) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const commentRef = await db.collection('comments').add({
      postId,
      userId,
      content,
      likes: [],
      createdAt: new Date(),
      updatedAt: new Date()
    });

    res.status(201).json({
      message: 'Comment added successfully',
      commentId: commentRef.id
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ error: error.message });
  }
});

// الحصول على تعليقات منشور
router.get('/:postId', async (req, res) => {
  try {
    const { postId } = req.params;
    
    const commentsSnapshot = await db.collection('comments')
      .where('postId', '==', postId)
      .orderBy('createdAt', 'desc')
      .get();

    const comments = [];
    for (const doc of commentsSnapshot.docs) {
      const commentData = doc.data();
      const user = await db.collection('users').doc(commentData.userId).get();
      
      comments.push({
        id: doc.id,
        ...commentData,
        author: user.exists ? {
          uid: user.id,
          fullName: user.data().fullName,
          username: user.data().username,
          profileImage: user.data().profileImage
        } : null
      });
    }

    res.json(comments);
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ error: error.message });
  }
});

// تحديث تعليق
router.put('/:commentId', verifyToken, async (req, res) => {
  try {
    const { commentId } = req.params;
    const { content } = req.body;
    const userId = req.userId;

    const comment = await db.collection('comments').doc(commentId).get();
    
    if (!comment.exists) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    if (comment.data().userId !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await db.collection('comments').doc(commentId).update({
      content,
      updatedAt: new Date()
    });

    res.json({ message: 'Comment updated successfully' });
  } catch (error) {
    console.error('Update comment error:', error);
    res.status(500).json({ error: error.message });
  }
});

// حذف تعليق
router.delete('/:commentId', verifyToken, async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.userId;

    const comment = await db.collection('comments').doc(commentId).get();
    
    if (!comment.exists) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    if (comment.data().userId !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await db.collection('comments').doc(commentId).delete();
    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

