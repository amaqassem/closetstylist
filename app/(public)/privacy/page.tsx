import Link from "next/link";
import { getServerT } from "@/lib/i18n-server";
import { LanguageToggle } from "@/components/language-toggle";

export default async function PrivacyPolicyPage() {
  const { locale, t } = await getServerT();
  const ar = locale === "ar";

  const sections = ar
    ? [
        {
          title: "ما نجمعه",
          items: [
            "البريد الإلكتروني (لتسجيل الدخول).",
            "الصور التي ترفعها لخزانتك.",
            "التصنيفات المرتبطة بالقطع (النوع، اللون، الموسم، إلخ).",
            "التنسيقات التي تولّدها وتحفظها.",
            "تقييماتك على التنسيقات.",
            "إعداداتك (المدينة، اللغة، الخصوصية).",
          ],
        },
        {
          title: "كيف نستخدم بياناتك",
          items: [
            "عرض خزانتك وتوليد تنسيقات من قطعك.",
            "اقتراح تنسيقات مناسبة حسب المناسبة والطقس.",
            "تحسين جودة التوصيات بناءً على تقييماتك.",
            "مشاركة التنسيقات عند اختيارك إنشاء رابط عام.",
          ],
        },
        {
          title: "خصوصية الصور",
          items: [
            "صور ملابسك ملكك. لا نستخدم صورك لتدريب نماذج ذكاء اصطناعي عامة بدون موافقتك الصريحة.",
            "الصور تُخزَّن في مساحة تخزين خاصة بحسابك ولا يمكن الوصول إليها من مستخدمين آخرين.",
            "عند إنشاء رابط مشاركة عام، تظهر فقط القطع المختارة في ذلك التنسيق لمن لديه الرابط.",
          ],
        },
        {
          title: "المشاركة مع أطراف ثالثة",
          items: [
            "Supabase: لتخزين البيانات والمصادقة.",
            "Open-Meteo: لجلب بيانات الطقس (بدون بيانات شخصية).",
            "نماذج AI محلية: تُشغَّل عبر Ollama على جهازك (بياناتك لا تغادره).",
          ],
        },
        {
          title: "حذف حسابك",
          items: [
            "يمكنك حذف حسابك في أي وقت من صفحة الإعدادات → حذف الحساب.",
            "عند الحذف، تُحذف جميع قطعك وتنسيقاتك وروابط المشاركة نهائيًا خلال 30 يومًا كحد أقصى.",
          ],
        },
        {
          title: "حقوقك",
          items: [
            "الوصول إلى بياناتك وتعديلها.",
            "حذف حسابك وبياناتك.",
            "طلب تصدير بياناتك.",
            "إلغاء أي رابط مشاركة في أي وقت.",
          ],
        },
        {
          title: "التواصل",
          items: ["لأي سؤال حول الخصوصية، تواصل معنا عبر البريد الإلكتروني المُدرَج في صفحة الحساب."],
        },
      ]
    : [
        {
          title: "What We Collect",
          items: [
            "Email address (for sign-in).",
            "Photos you upload to your wardrobe.",
            "Classifications attached to items (type, color, season, etc.).",
            "Outfits you generate and save.",
            "Your ratings on outfits.",
            "Your settings (city, language, privacy).",
          ],
        },
        {
          title: "How We Use Your Data",
          items: [
            "Show your wardrobe and generate outfits from your items.",
            "Suggest suitable outfits based on occasion and weather.",
            "Improve recommendation quality based on your ratings.",
            "Share outfits when you choose to create a public link.",
          ],
        },
        {
          title: "Photo Privacy",
          items: [
            "Your clothing photos belong to you. We do not use them to train public AI models without your explicit consent.",
            "Photos are stored in private storage tied to your account and cannot be accessed by other users.",
            "When you create a public share link, only the selected items in that outfit are shown to whoever has the link.",
          ],
        },
        {
          title: "Third-Party Sharing",
          items: [
            "Supabase: data storage and authentication.",
            "Open-Meteo: weather data (no personal data).",
            "Local AI models: run via Ollama on your device (data never leaves it).",
          ],
        },
        {
          title: "Deleting Your Account",
          items: [
            "You can delete your account at any time from Settings → Delete Account.",
            "On deletion, all your items, outfits and share links are permanently removed within 30 days.",
          ],
        },
        {
          title: "Your Rights",
          items: [
            "Access and edit your data.",
            "Delete your account and data.",
            "Request an export of your data.",
            "Revoke any share link at any time.",
          ],
        },
        {
          title: "Contact",
          items: ["For any privacy questions, contact us via the email listed on your account page."],
        },
      ];

  const pageTitle = ar ? "سياسة الخصوصية" : "Privacy Policy";
  const lastUpdated = ar ? "آخر تحديث: 2026" : "Last updated: 2026";
  const backLabel = ar ? "العودة" : "Back";

  return (
    <main className="min-h-screen bg-stone-50" dir={ar ? "rtl" : "ltr"}>
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="text-lg font-bold text-teal-700">{t("nav.brand")}</Link>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <Link href="/" className="text-sm text-stone-500 hover:underline">{backLabel}</Link>
          </div>
        </div>
      </header>

      <article className="max-w-3xl mx-auto p-6 bg-white my-6 border border-stone-200 rounded-2xl">
        <h1 className="text-2xl font-bold text-stone-900 mb-1">{pageTitle}</h1>
        <p className="text-sm text-stone-500 mb-6">{lastUpdated}</p>

        {sections.map((s, idx) => (
          <section key={idx} className="mb-6">
            <h2 className="text-lg font-semibold text-stone-900 mb-2">{s.title}</h2>
            <ul className="list-disc list-inside space-y-1 text-sm text-stone-700">
              {s.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </section>
        ))}
      </article>
    </main>
  );
}