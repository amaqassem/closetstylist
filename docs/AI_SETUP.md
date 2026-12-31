# إعداد الذكاء الاصطناعي المحلي (Ollama + Unsloth Desktop)

## الموديل
- الموديل المستخدم: qwen3.5:4b (4.2B Q4_K_M)
- يعمل عبر Ollama محليًا؛ ويمكن تشغيله/إدارته من داخل Unsloth Desktop.

## الإعداد في التطبيق
في .env.local:
    OLLAMA_BASE_URL=http://localhost:11434
    OLLAMA_MODEL=qwen3.5:4b

## التحقق
    curl.exe http://localhost:11434/api/tags
أو:
    (Invoke-RestMethod http://localhost:11434/api/tags).models | Select-Object -ExpandProperty name

يجب أن يظهر qwen3.5:4b في القائمة.

## كيف يُستخدم الموديل
1. التصنيف (/api/classify):
   - تحويل الصورة إلى base64 (مع sharp لتصغيرها حتى 1024px)
   - إرسالها إلى /api/chat مع format: "json" وحرارة منخفضة (0.2 ثم 0 كـ retry)
   - استخراج الحقول والتحقق منها
2. توليد التنسيق (/api/generate-outfit):
   - إرسال المناسبة + الطقس + الكتالوج (IDs وmetadata فقط)
   - طلب JSON صارم: {top, bottom, shoes, outerwear, accessory, reason}
   - التحقق من صحة كل ID وإعادة المحاولة عند وجود IDs غير صالحة

## ملاحظات لموديل 4B
- أفضل استجابة عند temperature منخفضة للتصنيف (0.2) وأعلى قليلاً للتوليد (0.7)
- بسبب صغر حجم 4B، يتم الاعتماد على التحقق البرمجي الصارم (validatePick) لضمان عدم اختراع IDs
- يُنصح بإبقاء سياق الكتالوج مختصرًا (ID/type/color/weather_fit/occasion/style)