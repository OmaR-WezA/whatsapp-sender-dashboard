# البدء السريع - WhatsApp Sender Dashboard

## 🚀 في 5 دقائق فقط

### 1️⃣ تحميل المشروع
\`\`\`bash
# من GitHub أو الموقع الشخصي
# استخرج ملف ZIP
\`\`\`

### 2️⃣ تثبيت المتطلبات
\`\`\`bash
npm install
\`\`\`

### 3️⃣ تشغيل محلياً (اختياري)
\`\`\`bash
npm run dev
# افتح http://localhost:3000
\`\`\`

### 4️⃣ نشر على Vercel
\`\`\`bash
# رفع على GitHub أولاً
git init
git add .
git commit -m "Initial"
git push

# ثم نشر على Vercel من https://vercel.com/new
\`\`\`

### 5️⃣ تحويل البرنامج إلى EXE
\`\`\`bash
pip install -r requirements.txt
pyinstaller --onefile --windowed whatsapp_sender_enhanced.py
# الملف سيكون في: dist/whatsapp_sender_enhanced.exe
\`\`\`

---

## 📊 البيانات المهمة

### Firebase Config (موجود بالفعل)
\`\`\`
Project ID: whatsapp-sender-weza
Database: https://whatsapp-sender-weza-default-rtdb.firebaseio.com
\`\`\`

### الروابط الرئيسية
- **الموقع الشخصي**: https://omarportfolios.vercel.app
- **صفحة البرنامج**: https://omarportfolios.vercel.app/whatsapp-sender
- **لوحة التحكم**: https://dashboard.omarportfolios.vercel.app

---

## 📁 هيكل المشروع

\`\`\`
whatsapp-sender-dashboard/
├── app/
│   ├── page.tsx              # Dashboard الرئيسي
│   ├── whatsapp-sender/
│   │   └── page.tsx          # صفحة البرنامج
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                   # مكونات shadcn
│   └── navigation.tsx
├── whatsapp_sender_enhanced.py  # البرنامج الأساسي
├── requirements.txt
└── package.json
\`\`\`

---

## ✅ قائمة التحقق

- [ ] تحميل المشروع
- [ ] تثبيت npm install
- [ ] اختبار محلياً (npm run dev)
- [ ] رفع على GitHub
- [ ] نشر على Vercel
- [ ] تحويل البرنامج إلى EXE
- [ ] توزيع البرنامج للمستخدمين
- [ ] اختبار لوحة التحكم

---

## 🆘 مشاكل شائعة

| المشكلة | الحل |
|--------|------|
| npm install فشل | تأكد من تثبيت Node.js |
| البرنامج لا يعمل | تأكد من Python 3.8+ |
| Dashboard فارغ | تحقق من اتصال الإنترنت |
| الأجهزة لا تظهر | تأكد من تشغيل البرنامج |

---

**للمزيد من المعلومات، اقرأ COMPLETE_USER_GUIDE.md**
