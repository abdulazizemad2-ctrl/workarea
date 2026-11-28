# Work Area

موقع Work Area، مساحة عمل الطالب، وهي جزء من ملخصات أبو عماد.

الموقع صفحة واحدة (`index.html`) فيها كل شيء: الصور والأيقونات مضمّنة داخل الملف، والخطوط تُحمَّل من Google Fonts.

## الأقسام

- الرئيسية: من نحن، لماذا تطلب منا، جهة الانتماء والتوثيق
- الخدمات والأسعار
- العرض الحالي
- كيف تطلب
- ماذا تستلم
- السياسات
- آراء العملاء (`#reviews`)، ونموذج التقييم مباشرة (`#rate`)

كل أزرار الطلب تفتح محادثة واتساب مع 0538400646 برسالة جاهزة.

## النشر على GitHub Pages

من إعدادات المستودع: **Settings › Pages**، اختر الفرع `main` والمجلد `/ (root)`، ثم احفظ. بعد دقيقة يصير الموقع متاحاً على:

`https://abdulazizemad2-ctrl.github.io/workarea/`

## التعديل

- الأسعار: مصفوفة `groups` داخل وسم `<script>` في آخر الملف.
- رقم الواتساب: المتغير `PHONE` في نفس المكان.
- السياسات: عناصر `<details>` في قسم `v-policies`.

## التقييمات

تُحفظ في Google Sheet عبر Google Apps Script (الكود في `reviews-backend.gs`).

1. أنشئ جدول Google Sheets جديداً، ثم Extensions › Apps Script، والصق `reviews-backend.gs`.
2. Deploy › New deployment › Web app، مع Execute as: Me و Who has access: Anyone.
3. ضع رابط `/exec` في المتغير `REVIEWS_URL` في آخر `index.html`.

لإخفاء تقييم مسيء أو مزعج: اكتب «لا» في خانة «منشور» في صفه.
