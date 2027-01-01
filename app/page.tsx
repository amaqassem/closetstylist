'use client';

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            {/* Hero Section */}
            <section className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">{"🤖 خزانتي"}</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
                    المنصة الوحيدة التي تحول ملابسك إلى تنسيقات كاملة باستخدام الذكاء الاصطناعي
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/login" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold transition-all">
                        🚀 ابدأ الآن
                    </Link>
                </div>
            </section>
        </div>
    );
}