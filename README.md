# WhatsApp Sender Dashboard - نظام متكامل

نظام احترافي لإرسال رسائل WhatsApp بكفاءة عالية مع لوحة تحكم شاملة وتتبع متقدم.

## المميزات الرئيسية

- ✅ **إرسال جماعي**: أرسل رسائل لآلاف المستقبلين
- ✅ **رسائل مخصصة**: أرسل رسائل مختلفة لكل مستقبل
- ✅ **لوحة تحكم احترافية**: إدارة كاملة من واجهة سهلة
- ✅ **تتبع متقدم**: تابع حالة كل رسالة بدقة
- ✅ **إدارة أجهزة متعددة**: تحكم في عدة أجهزة من مكان واحد
- ✅ **نبضات حية**: تحديث فوري لحالة الأجهزة
- ✅ **رسوم بيانية**: إحصائيات مفصلة وسهلة الفهم

## المتطلبات

- Windows 7 أو أحدث (64-bit)
- Google Chrome مثبت
- اتصال إنترنت مستقر
- حساب WhatsApp نشط
- 200 MB مساحة حرة على القرص

## البدء السريع

### 1. تحميل المشروع

\`\`\`bash
# من GitHub
git clone https://github.com/omarportfolios/whatsapp-sender-dashboard.git
cd whatsapp-sender-dashboard

# أو استخرج ملف ZIP
\`\`\`

### 2. تثبيت المتطلبات

\`\`\`bash
npm install
\`\`\`

### 3. اختبار محلياً

\`\`\`bash
npm run dev
# افتح http://localhost:3000
\`\`\`

### 4. نشر على Vercel

\`\`\`bash
# رفع على GitHub أولاً
git add .
git commit -m "Initial commit"
git push

# ثم نشر من https://vercel.com/new
\`\`\`

### 5. تحويل البرنامج إلى EXE

\`\`\`bash
pip install -r requirements.txt
pyinstaller --onefile --windowed whatsapp_sender_enhanced.py
# الملف سيكون في: dist/whatsapp_sender_enhanced.exe
\`\`\`

## الروابط المهمة

- **الموقع الشخصي**: https://omarportfolios.vercel.app
- **صفحة البرنامج**: https://omarportfolios.vercel.app/whatsapp-sender
- **لوحة التحكم**: https://dashboard.omarportfolios.vercel.app
- **GitHub**: https://github.com/omarportfolios/whatsapp-sender-dashboard

## هيكل المشروع

\`\`\`
whatsapp-sender-dashboard/
├── app/
│   ├── page.tsx                    # Dashboard الرئيسي
│   ├── whatsapp-sender/
│   │   └── page.tsx               # صفحة معلومات البرنامج
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                        # مكونات shadcn UI
│   └── navigation.tsx
├── whatsapp_sender_enhanced.py    # البرنامج الأساسي
├── requirements.txt               # متطلبات Python
├── package.json                   # متطلبات Node.js
├── SETUP_AND_USAGE_GUIDE.md      # دليل الإعداد
├── COMPLETE_USER_GUIDE.md        # دليل المستخدم الشامل
├── QUICK_START.md                # البدء السريع
└── HOW_TO_USE_THIS_PROJECT.md   # كيفية استخدام المشروع
\`\`\`

## كيفية الاستخدام

### لوحة التحكم (Dashboard)

1. افتح الرابط: https://dashboard.omarportfolios.vercel.app
2. شاهد الإحصائيات والرسوم البيانية
3. أدر الأجهزة (تعطيل/تفعيل/حذف)
4. راقب النبضات الحية

### البرنامج (Desktop App)

1. شغّل ملف EXE
2. اختر ملف Excel يحتوي على الأرقام والرسائل
3. اضغط "ابدأ الإرسال"
4. راقب التقدم من Dashboard

## البيانات المعروضة

### الإحصائيات
- إجمالي الأجهزة المسجلة
- عدد الأجهزة النشطة
- إجمالي الرسائل المرسلة
- معدل النجاح

### الرسوم البيانية
- رسم بياني عمودي: الرسائل اليومية
- رسم بياني دائري: نسبة النجاح والفشل

### جدول الأجهزة
- معرف الجهاز
- نظام التشغيل
- إصدار البرنامج
- حالة الجهاز
- آخر نبضة

## Firebase Configuration

البيانات موجودة بالفعل:

\`\`\`
Project ID: whatsapp-sender-weza
Database: https://whatsapp-sender-weza-default-rtdb.firebaseio.com
\`\`\`

لا تحتاج لأي إعدادات إضافية!

## الأسئلة الشائعة

**س: هل يمكن استخدام البرنامج على أكثر من جهاز؟**
ج: نعم، وستراهم جميعاً في Dashboard

**س: هل البيانات آمنة؟**
ج: نعم، استخدم Firebase Security Rules

**س: كيف أحذف جهاز؟**
ج: اضغط أيقونة السلة في جدول الأجهزة

**س: ماذا لو توقف البرنامج؟**
ج: سيظهر كـ "غير نشط" في Dashboard

**س: هل هناك رسوم؟**
ج: البرنامج مجاني تماماً

## استكشاف الأخطاء

| المشكلة | الحل |
|--------|------|
| npm install فشل | تأكد من تثبيت Node.js |
| البرنامج لا يعمل | تأكد من Python 3.8+ |
| Dashboard فارغ | تحقق من اتصال الإنترنت |
| الأجهزة لا تظهر | تأكد من تشغيل البرنامج |

## الملفات التوثيقية

- **SETUP_AND_USAGE_GUIDE.md** - دليل الإعداد والاستخدام الشامل
- **COMPLETE_USER_GUIDE.md** - دليل المستخدم المفصل
- **QUICK_START.md** - البدء السريع في 5 دقائق
- **HOW_TO_USE_THIS_PROJECT.md** - شرح مفصل لكيفية استخدام المشروع

## التكنولوجيا المستخدمة

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Backend**: Firebase Realtime Database
- **Desktop App**: Python, Tkinter, Selenium
- **Hosting**: Vercel
- **UI Components**: shadcn/ui

## الترخيص

هذا المشروع مفتوح المصدر ومتاح للاستخدام الحر.

## الدعم

إذا واجهت مشاكل:
1. اقرأ الملفات التوثيقية
2. افتح Console (F12) وابحث عن الأخطاء
3. تحقق من اتصالك بالإنترنت
4. تواصل معي عبر الموقع الشخصي

## آخر تحديث

- **التاريخ**: 2025-01-20
- **الإصدار**: 1.0.0
- **الحالة**: جاهز للاستخدام

---

**تم إنشاؤه بواسطة v0.app**
**جميع الحقوق محفوظة © 2025**
