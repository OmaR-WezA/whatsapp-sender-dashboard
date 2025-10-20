# دليل الإعداد والاستخدام الشامل - WhatsApp Sender Dashboard

## المحتويات
1. [تحميل المشروع](#تحميل-المشروع)
2. [الإعداد الأولي](#الإعداد-الأولي)
3. [نشر Dashboard](#نشر-dashboard)
4. [استخدام البرنامج](#استخدام-البرنامج)
5. [الأسئلة الشائعة](#الأسئلة-الشائعة)

---

## تحميل المشروع

### الخطوة 1: تحميل الملفات
1. اضغط على الزر **"Download ZIP"** في الأعلى اليمين
2. استخرج الملفات في مجلد على جهازك

### الخطوة 2: فتح المشروع
\`\`\`bash
# افتح Terminal/Command Prompt
# انتقل إلى مجلد المشروع
cd path/to/whatsapp-sender-dashboard

# ثبّت المتطلبات
npm install
\`\`\`

---

## الإعداد الأولي

### Firebase Configuration
بيانات Firebase موجودة بالفعل في الكود:
- **Project ID**: whatsapp-sender-weza
- **Database URL**: https://whatsapp-sender-weza-default-rtdb.firebaseio.com

لا تحتاج لأي إعدادات إضافية!

---

## نشر Dashboard

### الطريقة الأولى: Vercel (الأسهل والأسرع)

1. **إنشاء حساب Vercel**
   - اذهب إلى https://vercel.com
   - اضغط "Sign Up"
   - استخدم حسابك على GitHub أو Google

2. **رفع المشروع على GitHub**
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/whatsapp-sender-dashboard.git
   git push -u origin main
   \`\`\`

3. **نشر على Vercel**
   - اذهب إلى https://vercel.com/new
   - اختر "Import Git Repository"
   - اختر مستودعك
   - اضغط "Deploy"
   - سيحصل على رابط مثل: `https://whatsapp-sender-dashboard.vercel.app`

### الطريقة الثانية: Netlify

1. اذهب إلى https://netlify.com
2. اضغط "Add new site" → "Import an existing project"
3. اختر GitHub repository
4. اضغط "Deploy"

### الطريقة الثالثة: تشغيل محلي (للاختبار فقط)

\`\`\`bash
npm run dev
# ثم افتح http://localhost:3000
\`\`\`

---

## استخدام البرنامج

### البيانات المعروضة في Dashboard

#### 1. بطاقات الإحصائيات (الأعلى)
- **إجمالي الأجهزة**: عدد الأجهزة المسجلة
- **الأجهزة النشطة**: الأجهزة التي تعمل حالياً
- **الرسائل المرسلة**: إجمالي الرسائل المرسلة
- **معدل النجاح**: نسبة الرسائل الناجحة

#### 2. الرسوم البيانية
- **رسم بياني عمودي**: الرسائل المرسلة والفاشلة يومياً
- **رسم بياني دائري**: توزيع النجاح والفشل

#### 3. جدول الأجهزة
يعرض جميع الأجهزة المسجلة مع:
- معرف الجهاز
- نظام التشغيل
- إصدار البرنامج
- حالة الجهاز (نشط/غير نشط)
- آخر نبضة (آخر اتصال)

### التحكم بالأجهزة

#### تعطيل جهاز
1. ابحث عن الجهاز في الجدول
2. اضغط زر "تعطيل" (أحمر)
3. سيتوقف البرنامج عن الإرسال على هذا الجهاز

#### تفعيل جهاز
1. اضغط زر "تفعيل" (أزرق)
2. سيعود البرنامج للعمل

#### حذف جهاز
1. اضغط أيقونة السلة (Trash)
2. أكد الحذف
3. سيتم حذف الجهاز من النظام

---

## البيانات المطلوبة من البرنامج

عندما يرسل البرنامج بيانات إلى Firebase، يجب أن تحتوي على:

\`\`\`json
{
  "device_id": "unique-device-id",
  "os": "Windows 10",
  "version": "1.0.0",
  "status": "active",
  "is_disabled": false,
  "created_at": "2024-01-01T00:00:00Z",
  "last_heartbeat": "2024-01-01T12:30:00Z",
  "total_sent": 150,
  "total_failed": 5
}
\`\`\`

---

## الأسئلة الشائعة

### س: هل يمكن تغيير بيانات Firebase؟
ج: نعم، لكن تحتاج إلى:
1. إنشاء مشروع Firebase جديد
2. نسخ بيانات الاتصال
3. تعديل `firebaseConfig` في `app/page.tsx`

### س: كيف أضيف كلمة مرور للـ Dashboard؟
ج: يمكنك إضافة Firebase Authentication:
1. فعّل Authentication في Firebase Console
2. أضف كود تسجيل الدخول في `app/page.tsx`

### س: هل البيانات آمنة؟
ج: نعم، استخدم Firebase Security Rules:
\`\`\`json
{
  "rules": {
    "devices": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
\`\`\`

### س: كيف أحدّث البيانات تلقائياً؟
ج: Dashboard يحدّث البيانات تلقائياً كل ثانية من Firebase.

---

## الدعم والمساعدة

إذا واجهت أي مشاكل:
1. تأكد من اتصالك بالإنترنت
2. تحقق من بيانات Firebase
3. افتح Console (F12) وابحث عن الأخطاء
4. تواصل معي مباشرة

---

**آخر تحديث**: 2024
**الإصدار**: 1.0.0
