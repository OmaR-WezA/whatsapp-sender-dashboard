# كيفية استخدام هذا المشروع - شرح مفصل

## 📌 ملخص سريع

هذا المشروع يتضمن:
1. **Dashboard** (لوحة تحكم) - لمراقبة الأجهزة والرسائل
2. **برنامج سطح المكتب** - لإرسال الرسائل من الأجهزة
3. **Firebase Database** - لتخزين البيانات

---

## 🎯 الخطوات الأساسية

### الخطوة 1: تحميل المشروع من v0.app

1. اضغط على الزر **"Download ZIP"** في الأعلى اليمين
2. استخرج الملفات في مجلد على جهازك
3. افتح المجلد في محرر الأكواد (VS Code مثلاً)

### الخطوة 2: تثبيت المتطلبات

افتح Terminal/Command Prompt في مجلد المشروع وشغّل:

\`\`\`bash
npm install
\`\`\`

### الخطوة 3: اختبار محلياً (اختياري)

\`\`\`bash
npm run dev
\`\`\`

ثم افتح http://localhost:3000 في المتصفح

### الخطوة 4: نشر على Vercel

#### أ) رفع على GitHub

\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/whatsapp-sender-dashboard.git
git push -u origin main
\`\`\`

#### ب) نشر على Vercel

1. اذهب إلى https://vercel.com
2. اضغط "New Project"
3. اختر مستودعك من GitHub
4. اضغط "Deploy"
5. سيحصل على رابط مثل: `https://whatsapp-sender-dashboard.vercel.app`

### الخطوة 5: تحويل البرنامج إلى EXE

#### المتطلبات
- Python 3.8 أو أحدث
- pip

#### الخطوات

\`\`\`bash
# 1. تثبيت المتطلبات
pip install -r requirements.txt

# 2. تحويل إلى EXE
pyinstaller --onefile --windowed whatsapp_sender_enhanced.py

# 3. البحث عن الملف
# سيكون في: dist/whatsapp_sender_enhanced.exe
\`\`\`

### الخطوة 6: توزيع البرنامج

1. انسخ ملف `whatsapp_sender_enhanced.exe` من مجلد `dist`
2. وزّعه للمستخدمين
3. عند تشغيله، سيتم تسجيل الجهاز تلقائياً في Dashboard

---

## 📊 كيفية عمل النظام

\`\`\`
المستخدم يشغّل البرنامج
        ↓
البرنامج يسجل الجهاز في Firebase
        ↓
البرنامج يرسل نبضات حية كل دقيقة
        ↓
Dashboard يعرض البيانات تلقائياً
        ↓
يمكنك تعطيل/تفعيل أي جهاز من Dashboard
\`\`\`

---

## 🎛️ استخدام Dashboard

### الوصول
- **محلياً**: http://localhost:3000
- **على الإنترنت**: https://whatsapp-sender-dashboard.vercel.app

### المميزات

#### 1. عرض الإحصائيات
- إجمالي الأجهزة
- الأجهزة النشطة
- الرسائل المرسلة
- معدل النجاح

#### 2. الرسوم البيانية
- رسم بياني عمودي للرسائل اليومية
- رسم بياني دائري لنسبة النجاح

#### 3. إدارة الأجهزة
- عرض جميع الأجهزة المسجلة
- تعطيل/تفعيل أي جهاز
- حذف جهاز
- عرض آخر نبضة (آخر اتصال)

---

## 💻 استخدام البرنامج

### التشغيل
1. انقر نقراً مزدوجاً على `whatsapp_sender_enhanced.exe`
2. سيتم فتح نافذة البرنامج

### الخطوات
1. اضغط "استعرض" واختر ملف Excel
2. اضغط "ابدأ الإرسال"
3. راقب التقدم من Dashboard

### ملف Excel المطلوب
- العمود الأول: أرقام الهواتف
- العمود الثاني: الرسائل (اختياري)

---

## 🔧 التخصيص

### تغيير بيانات Firebase

إذا أردت استخدام مشروع Firebase خاص بك:

1. اذهب إلى https://firebase.google.com
2. أنشئ مشروع جديد
3. انسخ بيانات الاتصال
4. عدّل `firebaseConfig` في `app/page.tsx`:

\`\`\`typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
}
\`\`\`

### إضافة كلمة مرور

يمكنك إضافة Firebase Authentication:

1. فعّل Authentication في Firebase Console
2. أضف كود تسجيل الدخول في `app/page.tsx`

---

## 📁 الملفات المهمة

| الملف | الوصف |
|------|-------|
| `app/page.tsx` | Dashboard الرئيسي |
| `app/whatsapp-sender/page.tsx` | صفحة معلومات البرنامج |
| `whatsapp_sender_enhanced.py` | البرنامج الأساسي |
| `requirements.txt` | متطلبات Python |
| `package.json` | متطلبات Node.js |

---

## 🚀 نصائح مهمة

1. **تحديث البيانات**: Dashboard يحدّث البيانات تلقائياً كل ثانية
2. **معرف الجهاز**: يتم إنشاؤه تلقائياً عند أول تشغيل
3. **النبضات الحية**: البرنامج يرسل نبضة كل دقيقة
4. **الأمان**: استخدم Firebase Security Rules لحماية البيانات

---

## ❓ الأسئلة الشائعة

**س: هل يمكن استخدام البرنامج على أكثر من جهاز؟**
ج: نعم، وستراهم جميعاً في Dashboard

**س: هل البيانات آمنة؟**
ج: نعم، استخدم Firebase Security Rules

**س: كيف أحذف جهاز؟**
ج: اضغط أيقونة السلة في جدول الأجهزة

**س: ماذا لو توقف البرنامج؟**
ج: سيظهر كـ "غير نشط" في Dashboard

---

## 📞 الدعم

إذا واجهت مشاكل:
1. اقرأ الأسئلة الشائعة
2. افتح Console (F12) وابحث عن الأخطاء
3. تحقق من اتصالك بالإنترنت
4. تأكد من بيانات Firebase صحيحة

---

**تم إنشاؤه بواسطة v0.app**
**آخر تحديث: 2025-01-20**
