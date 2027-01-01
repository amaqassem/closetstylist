'use client';

import Link from 'next/link';

export default function SeasonalRecommendationsPage() {
    const seasons = ['Spring', 'Summer', 'Autumn', 'Winter'];
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-5xl">
                {/* Header */}
                <h1 className="text-4xl font-bold text-center text-gray-900 mb-4">توصيات موسمية</h1>
                <p className="text-center text-gray-600 mb-12">اكتشف أفضل قطع الملابس المناسبة لكل موسم من خزانتك</p>

                {/* Season Cards */}
                {seasons.map((season) => (
                    <section key={season} className="mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                            <span className="text-4xl">{season === 'Spring' ? '🌸' : season === 'Summer' ? '☀️' : season === 'Autumn' ? '🍂' : '❄️'}</span>
                            {season}
                        </h2>

                        <div className="bg-white rounded-2xl shadow-xl p-8">
                            {/* Recommended Items */}
                            <div className="grid md:grid-cols-3 gap-4 mb-6">
                                {[
                                    { icon: '👔', name: 'قميص فاتح' },
                                    { icon: '👖', name: 'بنطال قصير' },
                                    { icon: '👕', name: 'تيشيرت نسيج' }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-cyan-100 flex items-center justify-center text-3xl">{item.icon}</div>
                                        <div>
                                            <p className="font-semibold text-gray-900">{item.name}</p>
                                            <p className="text-sm text-gray-600">متوفرة في خزانتك</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Why These Items */}
                            <p className="text-gray-700 leading-relaxed">
                                قطع هذا الموسم تتميز بألوان فاتحة وناشدة، وتكون مناسبة للمناسبات اليومية والخريفة. يتم اختيارها بناءً على ألوان ملابسك الرئيسية.
                            </p>

                            {/* Quick Actions */}
                            <div className="mt-6 flex gap-4">
                                <Link href="/wardrobe" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all">
                                    عرض في الخزنة
                                </Link>
                                <Link href="/style-me" className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all">
                                    "نسّق لي"
                                </Link>
                            </div>
                        </div>
                    </section>
                ))}

                {/* Create New Items CTA */}
                <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-3xl p-12 text-center text-white shadow-xl">
                    <h2 className="text-3xl font-bold mb-6">أضف المزيد من قطع ملابسك</h2>
                    <Link href="/upload" className="bg-white hover:bg-gray-100 text-emerald-600 px-8 py-4 rounded-xl font-semibold shadow-lg transition-all">
                        📸 ارفع و صنف ملابس جديدة
                    </Link>
                </div>
            </div>
        </div>
    );
}
