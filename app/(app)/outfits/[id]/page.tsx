'use client';

import { useState } from 'react';

export default function OutfitDetailPage() {
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [isShared, setIsShared] = useState(false);
    const [shareUrl, setShareUrl] = useState('');

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                {/* Back Button */}
                <Link
                    href="/wardrobe"
                    className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-8"
                >
                    ← عودة لخزانتك
                </Link>

                {/* Outfit Info */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">"مكياج عصري":</h1>
                    <p className="text-gray-600">وصف: تنسيق كامل من ملابسك بناءً على المناسبة والطقس</p>
                    
                    {/* Weather & Reason */}
                    <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
                        <span>🌤️ الطقس: X</span>
                        <span className="text-gray-400">•</span>
                        <span>✨ السبب: الألوان المتناسقة + الأناقة</span>
                    </div>
                </div>

                {/* Outfit Items */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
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

                {/* Actions */}
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                    <Link href="/outfit/edit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-xl font-semibold shadow-lg transition-all">
                        ✏️ تعديل هذا التنسيق
                    </Link>
                    
                    <button
                        onClick={() => {
                            setIsShared(true);
                            setShareUrl('https://closetstylist.com/o/share123');
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-semibold shadow-lg transition-all"
                    >
                        🔗 مشاركة التنسيق
                    </button>
                </div>

                {/* Rating Section */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">اقدم على تنسيق:</h2>
                    
                    {/* Star Rating */}
                    <div className="flex gap-2 mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                onClick={() => setRating(star)}
                                className="text-3xl hover:scale-110 transition-transform"
                            >
                                {star <= rating ? '⭐' : '☆'}
                            </button>
                        ))}
                    </div>

                    {/* Feedback */}
                    <div className="space-y-4">
                        <label className="block font-semibold text-gray-900">لماذا تعطيه هذا التقييم؟</label>
                        <textarea
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            placeholder="اكتب سبب تقييمك..."
                            className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors resize-none"
                            rows={5}
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        onClick={() => {
                            console.log('Rating:', rating, 'Feedback:', feedback);
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all"
                    >
                        📤 إرساء التقييم
                    </button>
                </div>
            </div>
        </div>
    );
}