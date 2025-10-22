const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { db, auth } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// تسجيل مستخدم جديد
router.post('/register', async (req, res) => {
  try {
    const { email, password, fullName, username } = req.body;

    // التحقق من البيانات
    if (!email || !password || !fullName || !username) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // التحقق من أن اسم المستخدم فريد
    const existingUser = await db.collection('users').where('username', '==', username).get();
    if (!existingUser.empty) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    // إنشاء مستخدم في Firebase Auth
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: fullName
    });

    // حفظ بيانات المستخدم في Firestore
    const hashedPassword = await bcrypt.hash(password, 10);
    await db.collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      email,
      fullName,
      username,
      passwordHash: hashedPassword,
      profileImage: null,
      bio: '',
      followers: [],
      following: [],
      createdAt: new Date(),
      updatedAt: new Date()
    });

    // إنشاء JWT Token
    const token = jwt.sign(
      { userId: userRecord.uid, email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        uid: userRecord.uid,
        email,
        fullName,
        username
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: error.message });
  }
});

// تسجيل الدخول
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // البحث عن المستخدم
    const userSnapshot = await db.collection('users').where('email', '==', email).get();
    
    if (userSnapshot.empty) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = userSnapshot.docs[0].data();
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // إنشاء JWT Token
    const token = jwt.sign(
      { userId: user.uid, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        uid: user.uid,
        email: user.email,
        fullName: user.fullName,
        username: user.username,
        profileImage: user.profileImage,
        bio: user.bio
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: error.message });
  }
});

// التحقق من التوكن
router.get('/verify', verifyToken, async (req, res) => {
  try {
    const user = await db.collection('users').doc(req.userId).get();
    
    if (!user.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      message: 'Token is valid',
      user: user.data()
    });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ error: error.message });
  }
});

// تسجيل الخروج
router.post('/logout', verifyToken, (req, res) => {
  try {
    // في التطبيقات الحقيقية، قد تحتاج إلى إضافة التوكن إلى قائمة سوداء
    res.json({ message: 'Logout successful' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

