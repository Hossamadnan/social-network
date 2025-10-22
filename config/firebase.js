const admin = require('firebase-admin');
const dotenv = require('dotenv');

dotenv.config();

// تهيئة Firebase Admin SDK
// ملاحظة: في الإنتاج، استخدم ملف JSON لمفاتيح الخدمة
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
};

// تهيئة Firebase
try {
  if (!admin.apps.length) {
    admin.initializeApp({
      projectId: firebaseConfig.projectId,
      // في الإنتاج، استخدم:
      // credential: admin.credential.cert(require('./serviceAccountKey.json'))
    });
  }
} catch (error) {
  console.error('Firebase initialization error:', error);
}

const db = admin.firestore();
const auth = admin.auth();

module.exports = {
  db,
  auth,
  firebaseConfig
};

