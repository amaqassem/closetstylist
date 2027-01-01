'use client';

import { useState } from 'react';

export default function OutfitDetailPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                {/* Back Button */}
                <Link href="/wardrobe" className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-8">
                    ← عودة لخزانتك
                </Link>

                <h1 className="text-3xl font-bold text-gray-900 mb-4">مكياج عصري</h1>
                <p className="text-gray-600 mb-6">وصف: تنسيق كامل من ملابسك بناءً على المناسبة والطقس</p>

                {/* Items */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">قطع التنسيق:</h2>
                    {[
                        { icon: '👔', name: 'قميص أبيض رسمي', type: 'top' },
                        { icon: '👖', name: 'بنطال سلايدر أسود', type: 'bottom' },
                        { icon: '👞', name: 'حذاء بنفاسي أسود', type: 'shoes' }
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                            <div className="w-16 h-16 bg-emerald-100 flex items-center justify-center text-3xl">{item.icon}</div>
                            <div>
                                <p className="font-semibold text-gray-900">{item.name}</p>
                                <p className="text-sm text-gray-600">{item.type === 'top' ? 'قميص' : item.type === 'bottom' ? 'بنطال' : 'حذاء'}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Details */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">التفاصيل:</h2>
                    <div className="space-y-3">
                        <p><span className="font-semibold">المناسبة:</span> Formal</p>
                        <p><span className="font-semibold">الطقس:</span> Mild</p>
                        <p><span className="font-semibold">السبب:</span> الألوان المتناسقة مع الملابس الرسمية + الأناقة</p>
                    </div>
                </div>
            </div>
        </div>
    );
}