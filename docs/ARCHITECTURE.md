# المعمارية (Architecture)

## الطبقات
1. واجهة المستخدم (App Router):
   - app/page.tsx — الهبوط
   - app/(auth)/login — تسجيل الدخول
   - app/(app)/wardrobe — الخزانة (بحث + فلاتر + ترتيب)
   - app/(app)/upload — رفع + تصنيف + مراجعة
   - app/(app)/style-me — توليد التنسيق
   - app/(app)/outfits/[id] — تفاصيل/تعديل/تقييم/مشاركة
   - app/(app)/settings — الإعدادات وحذف الحساب
   - app/(public)/o/[token] — الصفحة العامة للمشاركة
   - app/(public)/privacy — سياسة الخصوصية

2. API Routes (Server):
   - /api/remove-bg — إزالة الخلفية + تخزين
   - /api/classify — تصنيف الصورة بموديل Qwen
   - /api/weather — الطقس (Open-Meteo)
   - /api/generate-outfit — توليد التنسيق مع تحقق صارم من الـ IDs
   - /api/share/create, /api/share/revoke — إدارة روابط المشاركة
   - /api/report — الإبلاغ مع Rate Limit
   - /api/profile — قراءة/تحديث البروفايل
   - /api/account/delete — حذف الحساب والملفات

3. منطق مشترك (lib/):
   - lib/ai.ts — Ollama client + base64 images + JSON parsing
   - lib/weather.ts — Open-Meteo + cache 30m + تصنيف hot/mild/cold
   - lib/outfit-helpers.ts — validatePick + buildOutfitFromIds
   - lib/wardrobe-filters.ts — التصفية والبحث والترتيب
   - lib/supabase/{client,server,admin,middleware}.ts

## تدفق توليد التنسيق
1. المستخدم يختار المناسبة والطقس في /style-me
2. POST /api/generate-outfit
3. السيرفر يجلب قطع المستخدم من items (service role بعد التحقق من المستخدم)
4. يتحقق من وجود top/bottom/shoes
5. يبني كتالوج metadata (بدون صور) ويرسله إلى qwen3.5:4b مع تعليمات JSON صارمة
6. يتحقق من أن كل ID راجع موجود فعلًا؛ يعيد المحاولة مرة واحدة عند الفشل
7. يعيد التنسيق الكامل + السبب + لقطة الطقس