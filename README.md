<div align="center">

# 🌙 أذكار الصباح والمساء الذكية ☀️

**إضافة ذكية لمتصفح جوجل كروم لتنظيم وقراءة الورد اليومي بأسلوب تقني حديث.**

[![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)]()
[![Manifest V3](https://img.shields.io/badge/Manifest_V3-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white)]()
[![Clean Code](https://img.shields.io/badge/Code-Clean-success?style=for-the-badge)]()

</div>

<br>

<div dir="rtl" align="right">

## 🚀 المميزات الرئيسية

* **التبديل التلقائي الذكي:** تكتشف الإضافة الوقت تلقائياً؛ فتعرض أذكار الصباح من الساعة 4 فجراً حتى 4 عصراً، وأذكار المساء فيما عدا ذلك.
* **حفظ التقدم (Storage API):** لا تفقد تقدمك عند إغلاق المتصفح؛ يتم حفظ عدد التكرارات المتبقية لكل ذكر لحظياً.
* **نظام عد تنازلي تفاعلي:** عداد مدمج مع كل ذكر يختفي تلقائياً عند الوصول للصفر مع تأثيرات بصرية (Animations) ناعمة.
* **تنبيهات مجدولة (Alarms API):** تذكير ذكي مرتين يومياً (10 صباحاً و 5 مساءً) لضمان عدم نسيان الأذكار.
* **تصميم عصري (Glassmorphism):** واجهة مستخدم مريحة للعين تدعم التركيز، مبنية بخصائص CSS حديثة بدون مكتبات خارجية.

---

## 🛠 التقنيات المستخدمة

تم بناء الإضافة بالكامل بدون الاعتماد على أي إطارات عمل (Frameworks) لضمان أعلى مستويات الأداء والخفة:
* **HTML5 / CSS3** (واجهة مستخدم تفاعلية وخفيفة).
* **JavaScript** (للتحكم بالمنطق البرمجي والـ DOM).
* **Chrome Extensions API** (Alarms, Notifications, Local Storage).

---

## 📥 طريقة التثبيت محلياً (Developer Mode)

1. قم بتحميل كود المشروع أو عمل `Clone` للمستودع.
2. افتح متصفح كروم وانتقل إلى الرابط `chrome://extensions/`.
3. قم بتفعيل **وضع مطور البرامج (Developer mode)** من الزاوية العلوية.
4. اضغط على **تحميل إضافة تم فك حزمها (Load unpacked)**.
5. اختر مجلد المشروع الذي يحتوي على ملف `manifest.json`.

---

## 📂 هيكل المشروع

```text
├── manifest.json    # إعدادات الإضافة وصلاحياتها
├── index.html       # الهيكل البنائي للواجهة
├── style.css        # التنسيقات البصرية والجمالية
├── script.js        # المنطق البرمجي والتعامل مع DOM
├── azkar.js         # قاعدة بيانات الأذكار (منفصلة لسهولة التعديل)
├── background.js    # Service Worker للتنبيهات الخلفية
└── icons/           # أيقونات الإضافة (16x16, 48x48, 128x128)