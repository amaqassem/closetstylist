import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'خزانتي | ClosetStylist - منسّق ملابسك الذكي',
    description: 'منصة تجميع ملابسك الذكي باستخدام الذكاء الاصطناعي. صنف ملابسك، وولّد تنسيقات كاملة حسب المناسبة والطقس.',
};

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            {/* Hero Section */}
            <section className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
                    🤖 {"خزانتي"}
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
                    المنصة الوحيدة التي تحول ملابسك إلى تنسيقات كاملة
                    باستخدام الذكاء الاصطناعي - صنف، عرّف، وولّد أزياء جديدة من خزانتك.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/login"
                        className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg transition-all transform hover:scale-105"
                    >
                        🚀 ابدأ الآن
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="container mx-auto px-4 py-20">
                <div className="grid md:grid-cols-3 gap-8">
                    {[{
                        icon: '📸',
                        title: 'صنف تلقائي بالذكاء الاصطناعي',
                        description: 'رفع صور ملابسك وتصنّفها بدقة عالية مع التشفير والتفاصيل
'
                    }, {
                        icon: '✨',
                        title: 'مولّد تنسيقات ذكي',
                        description: 'أزل الخلفيات تلقائياً، تولّد تنسيقات كاملة من قطعك بناءً
 على المناسبة والطقس'
                    }, {
                        icon: '💾',
                        title: 'خزانة رقمية شاملة',
                        description: 'بحث متقدم، فلاتر ذكية، حفظ التنسيقات، المشاركة عبر روابط عامة'
                    }]
                ].map((feature, i) => (
                    <div key={i} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
                        <h3 className="text-4xl mb-4">{feature.icon}</h3>
                        <h4 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h4>
                        <p className="text-gray-600">{feature.description}</p>
                    </div>
                ))}
            </section>

            {/* How It Works */}
            <section className="container mx-auto px-4 py-20 bg-white rounded-3xl shadow-sm">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">كيف تعمل {"خزانتي"}؟</h2>
                <div className="grid md:grid-cols-4 gap-6">
                    {[{
                        step: '1',
                        title: 'ارفع ملابسك',
                        desc: 'أرفع صور متعددة من خزانتك بـ Drag & Drop'
                    }, {
                        step: '2',
                        title: 'التصنيف التلقائي',
                        desc: 'نزيل الخلفيات، نعرّف اللون والنوع والنمط'
                    }, {
                        step: '3',
                        title: 'أنشئ تنسيقاً',
                        desc: 'اختر المناسبة والطقس، واطلب من الذكاء الاصطناعي أن ينشئ لك التنسيق الأبرز'
                    }, {
                        step: '4',
                        title: 'شارك وامنح تقييم',
                        desc: 'عرض التنسيق أو شاركه مع الآخرين واقدّر النتيجة'
                    }]
                ].map((item, i) => (
                    <div key={i} className="text-center">
                        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">{item.step}</div>
                        <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                ))}
            </section>

            {/* CTA */}
            <section className="container mx-auto px-4 py-20">
                <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-3xl p-12 text-center text-white shadow-xl">
                    <h2 className="text-3xl font-bold mb-6">هل أنت جاهز للبدء؟</h2>
                    <p className="text-lg mb-8 opacity-90">انضم لـ {"خزانتي"} اليوم وابدأ تحويل ملابسك إلى أزياء رائعة

'
                    </p>
                    <Link href="/login" className="inline-block px-8 py-4 bg-white text-emerald-600 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition-all">
                        إنشاء حساب مجاني →
                    </Link>
                </div>
            </section>
        </div>
    );
}