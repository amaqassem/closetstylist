# ClosetStylist / خزانتي

منسّق ملابس ذكي على الويب: ارفع صور ملابسك، يصنّفها التطبيق تلقائيًا بالذكاء الاصطناعي المحلي، ثم يولّد تنسيقات كاملة من قطعك حسب المناسبة + الطقس، ويسمح بحفظها وتقييمها ومشاركتها عبر رابط عام.

## المميزات (MVP)
- تسجيل دخول بالبريد/Google عبر Supabase Auth
- رفع صور متعددة (Drag & Drop / كاميرا / ملفات)
- إزالة خلفية تلقائية + تصنيف بالذكاء الاصطناعي (نوع، لون، نمط، موسم، طقس، مناسبة، ستايل، ثقة)
- خزانة رقمية مع بحث وفلاتر متعددة وترتيب وحفظ الفلاتر في الرابط
- جلب الطقس تلقائيًا (Geolocation / مدينة يدوية / بدون طقس) عبر Open-Meteo
- "نسّق لي": توليد تنسيق كامل من قطع المستخدم فقط حسب المناسبة والطقس + سبب مختصر بالعربي
- "تنسيق آخر" لتنويع النتائج (exclude IDs)
- حفظ التنسيقات، تعديلها (تبديل القطع)، تقييمها (👍/👎 + سبب)
- مشاركة عبر رابط عام (بدون تسجيل) + تنزيل صورة PNG + إلغاء الرابط
- إبلاغ عن المحتوى العام مع Rate Limit
- إعدادات: الاسم، اللغة (AR/EN + RTL/LTR)، المدينة، الموقع، الخصوصية الافتراضية
- حذف الحساب نهائيًا مع جميع البيانات والصور
- صفحة سياسة الخصوصية

## التقنيات
- Next.js 14.2 (App Router) + TypeScript
- Tailwind CSS
- Supabase: Auth + Postgres (RLS) + Storage
- AI محلي: Ollama / Unsloth Desktop مع qwen3.5:4b (Multimodal + JSON)
- إزالة الخلفية: @imgly/background-removal-node (محلي) مع fallback آمن
- الطقس: Open-Meteo (مجاني، بدون مفاتيح)
- الوسائط: sharp

## التشغيل المحلي
### 1. المتطلبات
- Node.js 20 أو 22 LTS (تم اختباره على v22.24.0 — لا تستخدم Node 26 مع Next 14)
- pnpm
- Ollama / Unsloth Desktop مع qwen3.5:4b

### 2. التثبيت
    pnpm install

### 3. متغيرات البيئة .env.local
    NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
    NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
    SUPABASE_SERVICE_ROLE_KEY=sb_secret_...
    OLLAMA_BASE_URL=http://localhost:11434
    OLLAMA_MODEL=qwen3.5:4b

### 4. قاعدة البيانات
نفّذ supabase/migrations/001_init.sql في Supabase SQL Editor، ثم دالة المشاركة العامة get_public_outfit، ثم سياسات التخزين والصلاحيات (انظر docs/DATABASE.md).

### 5. تشغيل التطبيق
    pnpm dev

افتح: http://localhost:3000

## توثيق إضافي
- [المعمارية](docs/ARCHITECTURE.md)
- [قاعدة البيانات والأمان](docs/DATABASE.md)
- [تكامل الذكاء الاصطناعي](docs/AI_SETUP.md)
- [مرجع الـ API](docs/API.md)
- [خطة الاختبار](docs/TESTING.md)
- [خريطة الطريق](docs/ROADMAP.md)