const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// البحث عن مستخدمين
router.get('/users', async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim() === '') {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const searchTerm = q.toLowerCase();

    // البحث عن اسم المستخدم أو الاسم الكامل
    const usersSnapshot = await db.collection('users').get();
    
    const results = usersSnapshot.docs
      .filter(doc => {
        const data = doc.data();
        const username = data.username.toLowerCase();
        const fullName = data.fullName.toLowerCase();
        return username.includes(searchTerm) || fullName.includes(searchTerm);
      })
      .map(doc => {
        const data = doc.data();
        return {
          uid: doc.id,
          username: data.username,
          fullName: data.fullName,
          profileImage: data.profileImage
        };
      })
      .slice(0, 20); // تحديد النتائج إلى 20

    res.json(results);
  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ error: error.message });
  }
});

// البحث عن المنشورات
router.get('/posts', async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim() === '') {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const searchTerm = q.toLowerCase();

    // البحث عن محتوى المنشورات
    const postsSnapshot = await db.collection('posts').get();
    
    const results = [];
    for (const doc of postsSnapshot.docs) {
      const postData = doc.data();
      if (postData.content.toLowerCase().includes(searchTerm)) {
        const user = await db.collection('users').doc(postData.userId).get();
        
        results.push({
          id: doc.id,
          content: postData.content,
          image: postData.image,
          createdAt: postData.createdAt,
          author: user.exists ? {
            uid: user.id,
            fullName: user.data().fullName,
            username: user.data().username,
            profileImage: user.data().profileImage
          } : null
        });
      }
    }

    res.json(results.slice(0, 20)); // تحديد النتائج إلى 20
  } catch (error) {
    console.error('Search posts error:', error);
    res.status(500).json({ error: error.message });
  }
});

// البحث الشامل
router.get('/', async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim() === '') {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const searchTerm = q.toLowerCase();

    // البحث عن المستخدمين
    const usersSnapshot = await db.collection('users').get();
    const users = usersSnapshot.docs
      .filter(doc => {
        const data = doc.data();
        const username = data.username.toLowerCase();
        const fullName = data.fullName.toLowerCase();
        return username.includes(searchTerm) || fullName.includes(searchTerm);
      })
      .map(doc => {
        const data = doc.data();
        return {
          type: 'user',
          uid: doc.id,
          username: data.username,
          fullName: data.fullName,
          profileImage: data.profileImage
        };
      })
      .slice(0, 10);

    // البحث عن المنشورات
    const postsSnapshot = await db.collection('posts').get();
    const posts = [];
    for (const doc of postsSnapshot.docs) {
      if (posts.length >= 10) break;
      const postData = doc.data();
      if (postData.content.toLowerCase().includes(searchTerm)) {
        const user = await db.collection('users').doc(postData.userId).get();
        
        posts.push({
          type: 'post',
          id: doc.id,
          content: postData.content,
          image: postData.image,
          createdAt: postData.createdAt,
          author: user.exists ? {
            uid: user.id,
            fullName: user.data().fullName,
            username: user.data().username,
            profileImage: user.data().profileImage
          } : null
        });
      }
    }

    res.json({
      users,
      posts
    });
  } catch (error) {
    console.error('Global search error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

