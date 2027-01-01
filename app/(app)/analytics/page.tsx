'use client';

import Link from 'next/link';

export default function AnalyticsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-6xl">
                {/* Header */}
                <h1 className="text-4xl font-bold text-gray-900 mb-8">إحصائيات وخزانتك</h1>

                {/* Overview Stats */}
                <div className="grid md:grid-cols-4 gap-6 mb-12">
                    {[{
                        title: 'قطع الملابس',
                        value: '25',
                        icon: '👔'
                    }, {
                        title: 'تنسيقات الأزياء',
                        value: '18',
                        icon: '✨'
                    }, {
                        title: 'المشاركة العامة',
                        value: '3',
                        icon: '🔗'
                    }, {
                        title: 'التقييمات المتوسطة',
                        value: '4.2/5',
                        icon: '⭐'
                    }].map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl shadow-xl p-6 text-center">
                            <p className="text-gray-700 mb-2">{stat.title}</p>
                            <p className="text-4xl font-bold text-emerald-600">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Recent Outfits */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">أحدث تنسيقات الأزياء</h2>
                    
                    <div className="space-y-4">
                        {[
                            { title: 'مكياج عصري', date: 'الأمس' },
                            { title: 'تنسيق رسمي - الصيف', date: 'قبل يومين' },
                            { title: 'تنسيق رياضي', date: 'قبل 3 أيام' }
                        ].map((outfit, i) => (
                            <Link
                                href={`/outfit/${i + 1}`}
                                key={i}
                                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all'">
                                <div>
                                    <p className="font-semibold text-gray-900">{outfit.title}</p>
                                    <p className="text-sm text-gray-600">{outfit.date}</p>
                                </div>
                                <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg font-semibold">عرض الكل →</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Color Analysis */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">تحليل الألوان</h2>
                    
                    {/* Color Distribution Chart (visual representation) */}
                    <div className="space-y-4">
                        {[
                            { color: 'أزرق', percent: 35, icon: '🔵' },
                            { color: 'أسود', percent: 28, icon: '⚫' },
                            { color: 'بيج', percent: 15, icon: '🤎' },
                            { color: 'أبيض', percent: 12, icon: '⬜' }
                        ].map((colorData) => (
                            <div key={colorData.color} className="flex items-center gap-3">
                                <span className="text-gray-700">{colorData.icon}</span>
                                <span className="font-semibold text-gray-900">{colorData.color}</span>
                                <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                                        style={{ width: `${colorData.percent}%` }}
                                    />
                                </div>
                                <span className="text-sm text-gray-600">{colorData.percent}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
