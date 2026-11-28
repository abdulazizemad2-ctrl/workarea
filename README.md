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

تُحفظ في قاعدة بيانات Supabase مجانية.

1. أنشئ مشروعاً في supabase.com، ثم SQL Editor › New query، والصق `supabase-setup.sql` واضغط Run.
2. من Project Settings › API انسخ Project URL والمفتاح العام (publishable أو anon)، وضعهما في `SUPABASE_URL` و `SUPABASE_KEY` في آخر `index.html`. لا تضع المفتاح السري (secret / service_role) أبداً.

لإخفاء تقييم مسيء أو مزعج: Table Editor › reviews › غيّر `published` إلى `false`.
