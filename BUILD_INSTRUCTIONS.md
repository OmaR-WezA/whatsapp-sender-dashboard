# تعليمات بناء البرنامج إلى EXE

## المتطلبات:
1. Python 3.9 أو أحدث
2. pip (مدير الحزم)
3. Google Chrome مثبت
4. ChromeDriver متوافق مع إصدار Chrome

## خطوات البناء:

### 1. تثبيت المتطلبات:
\`\`\`bash
pip install -r requirements.txt
\`\`\`

### 2. تحضير الملفات:
- ضع ملف `weza_logo.png` في نفس المجلد
- تأكد من وجود `chromedriver.exe` في `C:/chromedriver-win64/`

### 3. بناء EXE:
\`\`\`bash
pyinstaller --onefile --windowed --icon=weza_logo.png --add-data "weza_logo.png:." whatsapp_sender_main.py
\`\`\`

### 4. النتيجة:
سيتم إنشاء ملف `whatsapp_sender_main.exe` في مجلد `dist/`

## ملاحظات مهمة:
- تأكد من أن جميع المتطلبات مثبتة بشكل صحيح
- قد يستغرق البناء عدة دقائق
- الملف النهائي سيكون حوالي 100-150 MB

## التوزيع:
1. انسخ ملف EXE من مجلد `dist/`
2. أرسله للمستخدمين
3. يجب على المستخدمين تحميل ChromeDriver بشكل منفصل
