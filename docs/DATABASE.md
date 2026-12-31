# قاعدة البيانات والأمان

## الجداول الأساسية
- profiles: مرتبط بـ auth.users (cascade delete)
- items: قطع الملابس (type, color, pattern, season[], weather_fit[], occasion[], style, confidence, status)
- outfits: التنسيقات المحفوظة (occasion, weather_snapshot, reason, visibility)
- outfit_items: ربط التنسيق بالقطع مع role
- feedback: تقييمات المستخدم (rating ±1 + reason)
- share_links: رموز المشاركة العامة (token, revoked_at, view_count)
- reports: بلاغات المحتوى
- weather_cache: كاش الطقس

## Row Level Security (RLS)
- مفعّل على كل الجداول.
- المستخدم يرى/يعدّل صفوفه فقط (auth.uid() = user_id).
- outfit_items يُحمى عبر ملكية جدول outfits.
- القراءة العامة للتنسيقات المشتركة تتم فقط عبر دالة security definer: get_public_outfit(p_token).

## التخزين (Storage)
- Bucket: item-images (private / عام للقراءة حسب الإعداد)
- سياسات: المستخدم المصادق يرفع/يقرأ/يحذف داخل مجلده auth.uid()/... فقط.

## الصلاحيات (Grants)
إذا ظهر permission denied:

    grant usage on schema public to anon, authenticated, service_role;
    grant select, insert, update, delete on all tables in schema public to authenticated;
    grant select on all tables in schema public to anon;
    grant all on all tables in schema public to service_role;
    grant usage, select on all sequences in schema public to authenticated, service_role;