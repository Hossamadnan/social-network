# 🌐 Social Network - شبكة تواصل اجتماعية

منصة شبكة تواصل اجتماعية حديثة وشاملة مبنية باستخدام **Node.js + Express** و **Firebase**. تتضمن جميع الميزات الأساسية لشبكة تواصل احترافية.

## ✨ المميزات الرئيسية

### 👤 إدارة المستخدمين
- ✅ تسجيل حساب جديد
- ✅ تسجيل الدخول والخروج
- ✅ ملفات شخصية قابلة للتعديل
- ✅ صور الملف الشخصي
- ✅ السيرة الذاتية (Bio)

### 📝 المنشورات
- ✅ إنشاء منشورات جديدة
- ✅ تحرير المنشورات
- ✅ حذف المنشورات
- ✅ دعم الصور في المنشورات
- ✅ عرض جميع المنشورات مرتبة بالتاريخ

### 💬 التعليقات
- ✅ إضافة تعليقات على المنشورات
- ✅ تحرير التعليقات
- ✅ حذف التعليقات
- ✅ عرض جميع التعليقات لكل منشور

### ❤️ الإعجابات
- ✅ الإعجاب بالمنشورات
- ✅ الإعجاب بالتعليقات
- ✅ عداد الإعجابات
- ✅ إزالة الإعجاب

### 👥 المتابعة
- ✅ متابعة المستخدمين
- ✅ إلغاء المتابعة
- ✅ قائمة المتابعين
- ✅ قائمة المتابعين
- ✅ التحقق من حالة المتابعة

### 💌 الرسائل الخاصة
- ✅ إرسال رسائل خاصة
- ✅ محادثات بين المستخدمين
- ✅ تحديد الرسائل كمقروءة
- ✅ الرسائل الجديدة (Unread)
- ✅ حذف الرسائل

### 🔔 الإشعارات
- ✅ إشعارات الإعجابات
- ✅ إشعارات التعليقات
- ✅ إشعارات المتابعة
- ✅ إشعارات الرسائل
- ✅ تحديد الإشعارات كمقروءة

### 🔍 البحث
- ✅ البحث عن المستخدمين
- ✅ البحث عن المنشورات
- ✅ البحث الشامل
- ✅ نتائج مرتبة وفعالة

## 🛠️ التكنولوجيات المستخدمة

| الطبقة | التكنولوجيا | الإصدار |
|-------|-----------|--------|
| **Backend** | Node.js | 22.13.0 |
| **Framework** | Express | ^5.1.0 |
| **قاعدة البيانات** | Firebase (Firestore) | ^12.4.0 |
| **المصادقة** | Firebase Auth | ^12.4.0 |
| **التشفير** | bcryptjs | ^3.0.2 |
| **التوكنات** | JWT | ^9.0.2 |
| **CORS** | cors | ^2.8.5 |
| **متغيرات البيئة** | dotenv | ^17.2.3 |

## 📁 هيكل المشروع

```
social-network/
├── config/
│   └── firebase.js              # إعدادات Firebase
├── middleware/
│   └── auth.js                  # Middleware للمصادقة
├── routes/
│   ├── auth.js                  # مسارات المصادقة
│   ├── users.js                 # مسارات المستخدمين
│   ├── posts.js                 # مسارات المنشورات
│   ├── comments.js              # مسارات التعليقات
│   ├── likes.js                 # مسارات الإعجابات
│   ├── follows.js               # مسارات المتابعة
│   ├── messages.js              # مسارات الرسائل
│   ├── notifications.js         # مسارات الإشعارات
│   └── search.js                # مسارات البحث
├── .env                         # متغيرات البيئة
├── .gitignore                   # ملفات Git المستثناة
├── server.js                    # الملف الرئيسي للخادم
├── package.json                 # اعتماديات المشروع
└── README.md                    # هذا الملف
```

## 🚀 البدء السريع

### المتطلبات
- Node.js 18 أو أحدث
- npm أو yarn أو pnpm
- حساب Firebase

### التثبيت

1. **استنساخ المستودع:**
```bash
git clone https://github.com/Hossamadnan/social-network.git
cd social-network
```

2. **تثبيت الاعتماديات:**
```bash
npm install
# أو
yarn install
# أو
pnpm install
```

3. **إعداد متغيرات البيئة:**
```bash
cp .env.example .env
```

ثم عدّل ملف `.env` بمعلومات Firebase الخاصة بك:
```env
PORT=5000
NODE_ENV=development

# Firebase Configuration
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_auth_domain
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id

# JWT Secret
JWT_SECRET=your_secret_key_here

# App Settings
APP_NAME=SocialNetwork
APP_URL=http://localhost:5000
```

4. **تشغيل الخادم:**
```bash
# في بيئة الإنتاج
npm start

# في بيئة التطوير (مع auto-reload)
npm run dev
```

الخادم سيعمل على: `http://localhost:5000`

## 📚 API Documentation

### المصادقة (Authentication)

#### تسجيل حساب جديد
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "fullName": "John Doe",
  "username": "johndoe"
}

Response: 201
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": { ... }
}
```

#### تسجيل الدخول
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: 200
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": { ... }
}
```

#### التحقق من التوكن
```
GET /api/auth/verify
Authorization: Bearer jwt_token_here

Response: 200
{
  "message": "Token is valid",
  "user": { ... }
}
```

### المنشورات (Posts)

#### إنشاء منشور جديد
```
POST /api/posts
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "content": "This is my first post!",
  "image": "image_url_optional"
}

Response: 201
{
  "message": "Post created successfully",
  "postId": "post_id_here"
}
```

#### الحصول على جميع المنشورات
```
GET /api/posts

Response: 200
[
  {
    "id": "post_id",
    "content": "Post content",
    "likes": ["user_id_1", "user_id_2"],
    "comments": [],
    "author": {
      "uid": "user_id",
      "fullName": "John Doe",
      "username": "johndoe",
      "profileImage": "image_url"
    },
    "createdAt": "2025-10-22T16:00:00Z"
  }
]
```

#### الحصول على منشور واحد
```
GET /api/posts/:postId

Response: 200
{
  "id": "post_id",
  "content": "Post content",
  ...
}
```

#### تحديث منشور
```
PUT /api/posts/:postId
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "content": "Updated content"
}

Response: 200
{
  "message": "Post updated successfully"
}
```

#### حذف منشور
```
DELETE /api/posts/:postId
Authorization: Bearer jwt_token_here

Response: 200
{
  "message": "Post deleted successfully"
}
```

### التعليقات (Comments)

#### إضافة تعليق
```
POST /api/comments/:postId
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "content": "Great post!"
}

Response: 201
{
  "message": "Comment added successfully",
  "commentId": "comment_id_here"
}
```

#### الحصول على تعليقات منشور
```
GET /api/comments/:postId

Response: 200
[
  {
    "id": "comment_id",
    "content": "Comment content",
    "likes": [],
    "author": { ... },
    "createdAt": "2025-10-22T16:00:00Z"
  }
]
```

### الإعجابات (Likes)

#### الإعجاب بمنشور
```
POST /api/likes/post/:postId
Authorization: Bearer jwt_token_here

Response: 200
{
  "message": "Post liked successfully",
  "likes": 5
}
```

#### إزالة الإعجاب
```
DELETE /api/likes/post/:postId
Authorization: Bearer jwt_token_here

Response: 200
{
  "message": "Like removed successfully",
  "likes": 4
}
```

### المتابعة (Follows)

#### متابعة مستخدم
```
POST /api/follows/:targetUserId
Authorization: Bearer jwt_token_here

Response: 200
{
  "message": "User followed successfully"
}
```

#### إلغاء المتابعة
```
DELETE /api/follows/:targetUserId
Authorization: Bearer jwt_token_here

Response: 200
{
  "message": "User unfollowed successfully"
}
```

### الرسائل (Messages)

#### إرسال رسالة
```
POST /api/messages
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "recipientId": "user_id",
  "content": "Hello!"
}

Response: 201
{
  "message": "Message sent successfully",
  "messageId": "message_id_here"
}
```

#### الحصول على محادثة
```
GET /api/messages/conversation/:otherUserId
Authorization: Bearer jwt_token_here

Response: 200
[
  {
    "id": "message_id",
    "senderId": "user_id_1",
    "recipientId": "user_id_2",
    "content": "Hello!",
    "read": true,
    "createdAt": "2025-10-22T16:00:00Z"
  }
]
```

### البحث (Search)

#### البحث عن مستخدمين
```
GET /api/search/users?q=john

Response: 200
[
  {
    "uid": "user_id",
    "username": "johndoe",
    "fullName": "John Doe",
    "profileImage": "image_url"
  }
]
```

#### البحث عن منشورات
```
GET /api/search/posts?q=nodejs

Response: 200
[
  {
    "id": "post_id",
    "content": "Post about nodejs",
    ...
  }
]
```

## 🔐 الأمان

- ✅ تشفير كلمات المرور باستخدام bcryptjs
- ✅ مصادقة JWT للطلبات
- ✅ التحقق من صلاحيات المستخدم
- ✅ CORS محمي
- ✅ متغيرات البيئة للبيانات الحساسة

## 📊 قاعدة البيانات (Firestore Collections)

### users
```
{
  uid: string,
  email: string,
  fullName: string,
  username: string,
  passwordHash: string,
  profileImage: string | null,
  bio: string,
  followers: string[],
  following: string[],
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### posts
```
{
  userId: string,
  content: string,
  image: string | null,
  likes: string[],
  comments: string[],
  shares: number,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### comments
```
{
  postId: string,
  userId: string,
  content: string,
  likes: string[],
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### messages
```
{
  senderId: string,
  recipientId: string,
  content: string,
  read: boolean,
  createdAt: timestamp
}
```

### notifications
```
{
  userId: string,
  type: string,
  message: string,
  relatedUserId: string | null,
  relatedPostId: string | null,
  read: boolean,
  createdAt: timestamp
}
```

## 🚀 النشر (Deployment)

### نشر على Heroku
```bash
heroku create your-app-name
git push heroku main
```

### نشر على Vercel
```bash
vercel
```

### نشر على DigitalOcean
```bash
doctl apps create --spec app.yaml
```

## 📝 الترخيص

هذا المشروع مرخص تحت رخصة **MIT**. انظر ملف `LICENSE` للتفاصيل.

## 🤝 المساهمة

نرحب بالمساهمات! يرجى:

1. عمل Fork للمستودع
2. إنشاء فرع جديد (`git checkout -b feature/AmazingFeature`)
3. الالتزام بالتغييرات (`git commit -m 'Add some AmazingFeature'`)
4. دفع التغييرات (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## 📞 التواصل

- **البريد الإلكتروني:** support@socialnetwork.com
- **الموقع:** https://socialnetwork.example.com
- **GitHub:** https://github.com/Hossamadnan/social-network

## 🙏 شكر وتقدير

شكراً لاستخدامك هذا المشروع! نتمنى أن يكون مفيداً لك.

---

**آخر تحديث:** 22 أكتوبر 2025
**الإصدار:** 1.0.0

