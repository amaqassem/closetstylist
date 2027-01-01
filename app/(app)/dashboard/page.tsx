'use client';

import Link from 'next/link';

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-6xl">
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-3xl p-8 text-center text-white shadow-xl mb-12">
                    <h1 className="text-4xl font-bold mb-4">"أهلاً بك في لوحة التحكم!"</h1>
                    <p className="text-lg opacity-90">إدارة جميع تنسيقات الأزياء والتعديلات عليها بسهولة</p>
                </div>

                {/* Quick Stats */}
                <div className="grid md:grid-cols-4 gap-6 mb-12">
                    {[{
                        title: 'تنسيقات الأزياء',
                        value: '18'
                    }, {
                        title: 'قطع الملابس',
                        value: '25'
                    }, {
                        title: 'التقييمات المتوسطة',
                        value: '4.2/5'
                    }, {
                        title: 'المشاركات العامة',
                        value: '3'
                    }]
                }.map((stat, i) => (
                    <div key={i} className="bg-white rounded-2xl shadow-xl p-6 text-center">
                        <p className="text-gray-700 mb-2">{stat.title}</p>
                        <p className="text-4xl font-bold text-emerald-600">{stat.value}</p>
                    </div>
                ))}

                {/* Recent Outfits */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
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
            </div>
        </div>
    );
}