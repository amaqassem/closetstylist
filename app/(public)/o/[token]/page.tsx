'use client';

import { useState } from 'react';

export default function PublicOutfitPage({ params }: { params: Promise<{ token: string }> }) {
    const { token } = await params();
    const [isRevoked, setIsRevoked] = useState(false);
    const [downloaded, setDownloaded] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12">
                {/* Back Button */}
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-8"
                >
                    ← العودة للرئيسية
                </Link>

                {/* Success Message */}
                {isRevoked && (
                    <div className="bg-white rounded-xl p-4 mb-6 shadow-md">
                        <p className="text-sm text-gray-700">تم إلغاء هذا الرابط بنجاح.</p>
                    </div>
                )}

                {/* Outfit Display */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">"مكياج عصري":</h1>
                    <p className="text-gray-600 mb-4">تنسيق كامل من ملابسك بناءً على المناسبة والطقس.</p>
                    
                    {/* Items */}
                    <div className="grid md:grid-cols-3 gap-4">
                        {[
                            { icon: '👔', name: 'قميص' },
                            { icon: '👖', name: 'بنطال' },
                            { icon: '👞', name: 'حذاء' }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center gap-2">
                                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center text-3xl">{item.icon}</div>
                                <p className="text-sm font-medium text-gray-900">{item.name}</p>
                            </div>
                        ))}
                    </div>

                    {/* Weather Info */}
                    <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <p className="text-sm text-gray-700">🌤️ الطقس: خفيف | 🌡️ درجة الحرارة: 22°C</p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="grid md:grid-cols-3 gap-4">
                    <Link href="/download" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-xl font-semibold shadow-lg transition-all">
                        📥 تنزيل كـ PNG
                    </Link>
                    
                    <button
                        onClick={() => setIsRevoked(true)}
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-xl font-semibold shadow-lg transition-all"
                    >
                        🗑️ إلغاء هذا الرابط
                    </button>
                </div>

                {/* Disclaimer */}
                <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                    <p className="text-xs text-yellow-800">
                        هذه النسخة عامة - بدون تسجيل دخول. يتم حذف البيانات بعد 30 يوماً.
                    </p>
                </div>
            </div>
        </div>
    );
}