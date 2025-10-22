const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// إنشاء منشور جديد
router.post('/', verifyToken, async (req, res) => {
  try {
    const { content, image } = req.body;
    const userId = req.userId;

    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'Content is required' });
    }

    const postRef = await db.collection('posts').add({
      userId,
      content,
      image: image || null,
      likes: [],
      comments: [],
      shares: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    res.status(201).json({
      message: 'Post created successfully',
      postId: postRef.id
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ error: error.message });
  }
});

// الحصول على جميع المنشورات
router.get('/', async (req, res) => {
  try {
    const postsSnapshot = await db.collection('posts')
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get();

    const posts = [];
    for (const doc of postsSnapshot.docs) {
      const postData = doc.data();
      const user = await db.collection('users').doc(postData.userId).get();
      
      posts.push({
        id: doc.id,
        ...postData,
        author: user.exists ? {
          uid: user.id,
          fullName: user.data().fullName,
          username: user.data().username,
          profileImage: user.data().profileImage
        } : null
      });
    }

    res.json(posts);
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ error: error.message });
  }
});

// الحصول على منشور واحد
router.get('/:postId', async (req, res) => {
  try {
    const { postId } = req.params;
    const post = await db.collection('posts').doc(postId).get();

    if (!post.exists) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const postData = post.data();
    const user = await db.collection('users').doc(postData.userId).get();

    res.json({
      id: post.id,
      ...postData,
      author: user.exists ? {
        uid: user.id,
        fullName: user.data().fullName,
        username: user.data().username,
        profileImage: user.data().profileImage
      } : null
    });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ error: error.message });
  }
});

// تحديث منشور
router.put('/:postId', verifyToken, async (req, res) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;
    const userId = req.userId;

    const post = await db.collection('posts').doc(postId).get();
    
    if (!post.exists) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.data().userId !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await db.collection('posts').doc(postId).update({
      content,
      updatedAt: new Date()
    });

    res.json({ message: 'Post updated successfully' });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ error: error.message });
  }
});

// حذف منشور
router.delete('/:postId', verifyToken, async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.userId;

    const post = await db.collection('posts').doc(postId).get();
    
    if (!post.exists) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.data().userId !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await db.collection('posts').doc(postId).delete();
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

