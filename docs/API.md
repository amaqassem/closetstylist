# مرجع الـ API

| Method | Endpoint | الوصف | المصادقة |
|---|---|---|---|
| GET | /api/weather?lat=&lon= أو ?city= | جلب الطقس الحالي | مستخدم مسجل |
| POST | /api/remove-bg | إزالة خلفية صورة وتخزينها | مستخدم مسجل |
| POST | /api/classify | تصنيف صورة ملابس | مستخدم مسجل (Rate limit 20/h) |
| POST | /api/generate-outfit | توليد تنسيق من القطع | مستخدم مسجل (Rate limit 30/h) |
| POST | /api/share/create | إنشاء رابط مشاركة عام | مالك التنسيق |
| POST | /api/share/revoke | إلغاء رابط مشاركة | مالك التنسيق |
| POST | /api/report | الإبلاغ عن رابط عام | عام (Rate limit 1/h/link) |
| GET/PUT | /api/profile | قراءة/تحديث البروفايل | مستخدم مسجل |
| POST | /api/account/delete | حذف الحساب والملفات نهائيًا | مستخدم مسجل |