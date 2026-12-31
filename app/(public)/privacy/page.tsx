import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-stone-50" dir="rtl">
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="text-lg font-bold text-teal-700">خزانتي</Link>
          <Link href="/" className="text-sm text-stone-500 hover:underline">العودة</Link>
        </div>
      </header>

      <article className="max-w-3xl mx-auto p-6 bg-white my-6 border border-stone-200 rounded-2xl">
        <h1 className="text-2xl font-bold text-stone-900 mb-1">سياسة الخصوصية</h1>
        <p className="text-sm text-stone-500 mb-6">آخر تحديث: 2026</p>

        <section className="mb-6">
          <h2 className="text-lg font-semibold text-stone-900 mb-2">ما نجمعه</h2>
          <ul className="list-disc list-inside space-y-1 text-sm text-stone-700">
            <li>البريد الإلكتروني (لتسجيل الدخول).</li>
            <li>الصور التي ترفعها لخزانتك.</li>
            <li>التصنيفات المرتبطة بالقطع (النوع، اللون، الموسم، إلخ).</li>
            <li>التنسيقات التي تولّدها وتحفظها.</li>
            <li>تقييماتك على التنسيقات.</li>
            <li>إعداداتك (المدينة، اللغة، الخصوصية).</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-semibold text-stone-900 mb-2">كيف نستخدم بياناتك</h2>
          <ul className="list-disc list-inside space-y-1 text-sm text-stone-700">
            <li>عرض خزانتك وتوليد تنسيقات من قطعك.</li>
            <li>اقتراح تنسيقات مناسبة حسب المناسبة والطقس.</li>
            <li>تحسين جودة التوصيات بناءً على تقييماتك.</li>
            <li>مشاركة التنسيقات عند اختيارك إنشاء رابط عام.</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-semibold text-stone-900 mb-2">خصوصية الصور</h2>
          <p className="text-sm text-stone-700">
            صور ملابسك ملكك. لا نستخدم صورك لتدريب نماذج ذكاء اصطناعي عامة بدون موافقتك الصريحة.
            الصور تُخزَّن في مساحة تخزين خاصة بحسابك ولا يمكن الوصول إليها من مستخدمين آخرين.
            عند إنشاء رابط مشاركة عام، تظهر فقط القطع المختارة في ذلك التنسيق لمن لديه الرابط.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-semibold text-stone-900 mb-2">المشاركة مع أطراف ثالثة</h2>
          <ul className="list-disc list-inside space-y-1 text-sm text-stone-700">
            <li><strong>Supabase</strong>: لتخزين البيانات والمصادقة.</li>
            <li><strong>Open-Meteo</strong>: لجلب بيانات الطقس (بدون بيانات شخصية).</li>
            <li><strong>نماذج AI محلية</strong>: تُشغَّل عبر Ollama على جهازك (بياناتك لا تغادره).</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-semibold text-stone-900 mb-2">حذف حسابك</h2>
          <p className="text-sm text-stone-700">
            يمكنك حذف حسابك في أي وقت من صفحة <strong>الإعدادات → حذف الحساب</strong>.
            عند الحذف، تُحذف جميع قطعك وتنسيقاتك وروابط المشاركة نهائيًا خلال 30 يومًا كحد أقصى.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-semibold text-stone-900 mb-2">حقوقك</h2>
          <ul className="list-disc list-inside space-y-1 text-sm text-stone-700">
            <li>الوصول إلى بياناتك وتعديلها.</li>
            <li>حذف حسابك وبياناتك.</li>
            <li>طلب تصدير بياناتك.</li>
            <li>إلغاء أي رابط مشاركة في أي وقت.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-stone-900 mb-2">التواصل</h2>
          <p className="text-sm text-stone-700">
            لأي سؤال حول الخصوصية، تواصل معنا عبر البريد الإلكتروني المُدرَج في صفحة الحساب.
          </p>
        </section>
      </article>
    </main>
  );
}