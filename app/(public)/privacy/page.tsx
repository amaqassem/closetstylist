'use client';

import Link from 'next/link';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-3xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">سياسة الخصوصية</h1>

                {/* Introduction */}
                <section className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <p className="text-gray-700 leading-relaxed">
                        في منصة {"خزانتي"}، نعتبر خصوصيتك مهمة للغاية. هذه سياسة الخصوصية توضح كيف نجمع، ونستخدم، وندرج بياناتك.
                    </p>
                </section>

                {/* Data Collection */}
                <section className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">1. البيانات التي نجمعها</h2>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                        <li><strong>بيانات الدخول:</strong> البريد الإلكتروني وكلمة المرور (عبر Supabase Auth).</li>
                        <li><strong>الصور الشخصية:</strong> صور الملابس التي ترفعها عبر منطقتك.</li>
                        <li><strong>معلوماتك الشخصية:</strong> الاسم، البلد، اللغة، وإعدادات الموقع.</li>
                        <li><strong>بيانات التوليد:</strong> تنسيقات الأزياء وبيانات الطقس المرتبطة بها.</li>
                    </ul>
                </section>

                {/* Data Usage */}
                <section className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">2. كيف نستخدم بياناتك</h2>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                        <li>تحسين خدماتنا وتوليد تنسيقات أزياء جديدة.</li>
                        <li>حساب التقييمات والنتائج بناءً على تفضيلاتك.</li>
                        <li>مشاركة البيانات العامة مع الآخرين عبر روابط آمنة.</li>
                    </ul>
                </section>

                {/* Data Security */}
                <section className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">3. أمن البيانات</h2>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                        <li>نستخدم التشفير من طرف إلى طرف لحماية بياناتك.</li>
                        <li>بيانات الصور تخضع لأنظمة أمان Supabase Storage.</li>
                        <li>تخزين البيانات في خوادم آمنة مع نسخ احتياطية دورية.</li>
                    </ul>
                </section>

                {/* Your Rights */}
                <section className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">4. حقوقك</h2>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                        <li><strong>حق الوصول:</strong> يمكنك طلب نسخة من بياناتك.</li>
                        <li><strong>حق التعديل:</strong> تعديل معلوماتك الشخصية في إعداداتك.</li>
                        <li><strong>الحذف النهائي:</strong> حذف حسابك وجميع البيانات المرتبطة به.</li>
                    </ul>
                </section>

                {/* Contact */}
                <section className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">5. ملاحظات</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        نحن نلتزم بتطوير سياسة الخصوصية باستمرار مع تطور التكنولوجيا. إذا كنت لديهم أي استفسارات، اتصل بنا على:
                    </p>
                    <p className="font-semibold text-gray-900">📧 support@closetstylist.com</p>
                </section>

                {/* Privacy Policy Template Link */}
                <Link href="/privacy" className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all mt-8">
                    إرجاع سياسة الخصوصية
                </Link>
            </div>
        </div>
    );
}