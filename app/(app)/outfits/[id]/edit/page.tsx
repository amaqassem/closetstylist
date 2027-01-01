'use client';

import Link from 'next/link';

export default function OutfitEditPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                {/* Back Button */}
                <Link
                    href="/outfit/[id]"
                    className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-8"
                >
                    ← العودة للتنسيق الأصلي
                </Link>

                <h1 className="text-3xl font-bold text-gray-900 mb-8">"تعديل التنسيق":</h1>

                {/* Edit Form */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="space-y-6">
                        <div>
                            <label className="block font-semibold text-gray-900 mb-2">العنوان</label>
                            <input
                                type="text"
                                defaultValue="مكياج عصري"
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block font-semibold text-gray-900 mb-2">الوصف</label>
                            <textarea
                                defaultValue="تنسيق كامل من ملابسك بناءً على المناسبة والطقس"
                                rows={4}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors resize-none"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block font-semibold text-gray-900 mb-2">المناسبة</label>
                                <select defaultValue="Formal" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors">
                                    <option>Casual</option>
                                    <option>Formal</option>
                                    <option>Sport</option>
                                    <option>Party</option>
                                </select>
                            </div>

                            <div>
                                <label className="block font-semibold text-gray-900 mb-2">الطقس</label>
                                <select defaultValue="Mild" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors">
                                    <option>Mild</option>
                                    <option>Hot</option>
                                    <option>Cold</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block font-semibold text-gray-900 mb-2">السبب (بالعربي)</label>
                            <textarea
                                defaultValue="الألوان المتناسقة مع الملابس الرسمية + الأناقة"
                                rows={3}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors resize-none"
                            />
                        </div>
                    </div>

                    <div className="mt-8 flex gap-4">
                        <Link href="/outfit/[id]" className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-6 py-4 rounded-xl font-semibold transition-all">
                            ← إلغاء التعديل
                        </Link>
                        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all">
                            ✏️ حفظ التغييرات
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}