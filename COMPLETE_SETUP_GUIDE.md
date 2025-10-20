# دليل الإعداد الكامل لنظام WhatsApp Sender

## نظرة عامة على النظام

هذا النظام يتكون من ثلاثة مكونات رئيسية:

1. **برنامج سطح المكتب (Desktop App)** - تطبيق Python يعمل على Windows
2. **Backend API** - خادم Node.js على Vercel
3. **لوحة التحكم (Dashboard)** - واجهة ويب لإدارة الأجهزة

---

## المرحلة 1: إعداد Firebase

### الخطوة 1: إنشاء مشروع Firebase

1. اذهب إلى [Firebase Console](https://console.firebase.google.com/)
2. انقر على "Create Project"
3. أدخل اسم المشروع: `whatsapp-sender`
4. اتبع الخطوات حتى الانتهاء

### الخطوة 2: إعداد Realtime Database

1. في Firebase Console، انقر على "Realtime Database"
2. انقر على "Create Database"
3. اختر "Start in test mode"
4. اختر المنطقة الجغرافية الأقرب إليك

### الخطوة 3: الحصول على بيانات الاتصال

1. انقر على "Project Settings" (رمز الترس)
2. انقر على "Service Accounts"
3. انقر على "Generate New Private Key"
4. احفظ ملف JSON الذي تم تحميله

---

## المرحلة 2: نشر Backend API على Vercel

### الخطوة 1: إنشاء مشروع على GitHub

\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/whatsapp-sender-api.git
git push -u origin main
\`\`\`

### الخطوة 2: نشر على Vercel

1. اذهب إلى [Vercel](https://vercel.com/)
2. انقر على "New Project"
3. اختر مستودع GitHub الخاص بك
4. أضف متغيرات البيئة من Firebase

### الخطوة 3: إضافة متغيرات البيئة

في Vercel Dashboard:

\`\`\`
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_auth_domain
FIREBASE_DATABASE_URL=your_database_url
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
FIREBASE_APP_ID=your_app_id
\`\`\`

---

## المرحلة 3: بناء وتوزيع برنامج سطح المكتب

### الخطوة 1: تثبيت المتطلبات

\`\`\`bash
pip install -r requirements.txt
\`\`\`

### الخطوة 2: تحميل ChromeDriver

1. اذهب إلى [ChromeDriver](https://chromedriver.chromium.org/)
2. حمّل الإصدار المطابق لإصدار Google Chrome لديك
3. فك الضغط في `C:/chromedriver-win64/`

### الخطوة 3: بناء EXE

\`\`\`bash
pyinstaller --onefile --windowed --icon=weza_logo.png --add-data "weza_logo.png:." whatsapp_sender_main.py
\`\`\`

### الخطوة 4: التوزيع

1. انسخ ملف EXE من مجلد `dist/`
2. أنشئ ملف ZIP يحتوي على:
   - whatsapp_sender_main.exe
   - README.txt (تعليمات التثبيت)
   - chromedriver-win64.zip

---

## المرحلة 4: نشر لوحة التحكم

### الخطوة 1: إنشاء مشروع Next.js

\`\`\`bash
npx create-next-app@latest whatsapp-sender-dashboard
cd whatsapp-sender-dashboard
\`\`\`

### الخطوة 2: نشر على Vercel

\`\`\`bash
vercel
\`\`\`

### الخطوة 3: إضافة متغيرات البيئة

أضف نفس متغيرات Firebase في Vercel Dashboard

---

## نقاط مهمة

### الأمان

- لا تشارك مفاتيح Firebase مع أحد
- استخدم Row Level Security في Firebase
- استخدم HTTPS فقط

### الأداء

- استخدم caching للبيانات المتكررة
- حدّد عدد الأجهزة المتصلة في نفس الوقت
- راقب استخدام Firebase

### الدعم الفني

- احتفظ بسجل لجميع الأخطاء
- وفّر تحديثات منتظمة
- استجب لاستفسارات المستخدمين بسرعة

---

## استكشاف الأخطاء

### البرنامج لا يعمل

1. تأكد من تثبيت Google Chrome
2. تأكد من وجود ChromeDriver في المسار الصحيح
3. تحقق من اتصال الإنترنت

### لا يمكن الاتصال بالخادم

1. تحقق من متغيرات البيئة
2. تأكد من أن Vercel API يعمل
3. تحقق من قاعدة بيانات Firebase

### الأجهزة لا تظهر في لوحة التحكم

1. تأكد من تسجيل الجهاز بشكل صحيح
2. تحقق من اتصال الإنترنت
3. تحقق من صلاحيات Firebase

---

## الخطوات التالية

1. اختبر النظام بشكل كامل
2. أضف ميزات إضافية حسب الحاجة
3. وفّر دعم فني للمستخدمين
4. راقب الأداء والأمان بشكل مستمر

---

**آخر تحديث:** 2025-01-20
**الإصدار:** 1.0.0
