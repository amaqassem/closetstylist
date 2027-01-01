'use client';

import Link from 'next/link';

export default function ProfilePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-2xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">الملف الشخصي</h1>

                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-cyan-100 flex items-center justify-center text-3xl">{"😀"}</div>
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900">أحمد محمد</h2>
                            <p className="text-sm text-gray-600">user@example.com</p>
                            <p className="text-xs text-gray-500">انضم في 2024</p>
                        </div>
                    </div>

                    {/* Profile Info */}
                    <div className="space-y-3 mb-6">
                        <div>
                            <p className="text-sm text-gray-600">البلد</p>
                            <p className="font-semibold text-gray-900">دبي، الإمارات</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">المدينة</p>
                            <p className="font-semibold text-gray-900">العقار</p>
                        </div>
                    </div>

                    <Link href="/settings" className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all mb-4">
                        ✏️ تعديل الملف الشخصي
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mt-6">
                    {[{
                        title: 'قطع الملابس',
                        value: '25'
                    }, {
                        title: 'المناسبات',
                        value: '18'
                    }, {
                        title: 'التقييمات',
                        value: '12'
                    }].map((stat, i) => (
                        <div key={i} className="bg-white rounded-xl shadow-lg p-4 text-center">
                            <p className="text-xs text-gray-600 mb-1">{stat.title}</p>
                            <p className="text-2xl font-bold text-emerald-600">{stat.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
