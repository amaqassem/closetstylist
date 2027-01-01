'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SettingsPage() {
    const [settings, setSettings] = useState({
        displayName: '',
        language: 'ar',
        city: '',
        locationAccess: true,
        privacyMode: false
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-2xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">الإعدادات</h1>

                {/* Personal Info */}
                <section className="bg-white rounded-2xl shadow-xl p-6 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">معلوماتك الشخصية</h2>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm text-gray-700 mb-2">اسم العرض</label>
                            <input
                                type="text"
                                value={settings.displayName}
                                onChange={(e) => setSettings({...settings, displayName: e.target.value})}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-700 mb-2">البلد</label>
                            <input
                                type="text"
                                value={settings.city}
                                onChange={(e) => setSettings({...settings, city: e.target.value})}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors"
                            />
                        </div>
                    </div>

                    <Link
                        href="/profile"
                        className="block mt-4 inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition-all"
                    >
                        ✏️ حفظ التغييرات
                    </Link>
                </section>

                {/* Language & Region */}
                <section className="bg-white rounded-2xl shadow-xl p-6 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">اللغة والمنطقة</h2>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm text-gray-700 mb-2">اللغة</label>
                            <select
                                value={settings.language}
                                onChange={(e) => setSettings({...settings, language: e.target.value})}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors"
                            >
                                <option value="ar">العربية</option>
                                <option value="en">English</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm text-gray-700 mb-2">تفعيل الوصول للموقع</label>
                            <button
                                onClick={() => setSettings({...settings, locationAccess: !settings.locationAccess})}
                                className={`w-full px-4 py-3 rounded-xl font-medium transition-all ${
                                    settings.locationAccess ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-700'
                                }`}
                            >
                                {settings.locationAccess ? '✅ مفعل' : '❌ معطل'}
                            </button>
                        </div>
                    </div>
                </section>

                {/* Privacy & Security */}
                <section className="bg-white rounded-2xl shadow-xl p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">خصوصية والأمان</h2>
                    
                    <div className="space-y-4">
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={settings.privacyMode}
                                onChange={(e) => setSettings({...settings, privacyMode: e.target.checked})}
                                className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                            />
                            <span className="text-sm text-gray-700">وضع الخصوصية (إخفاء بيانات الشخصية)</span>
                        </label>

                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={settings.twoFactor}
                                onChange={(e) => setSettings({...settings, twoFactor: e.target.checked})}
                                className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                            />
                            <span className="text-sm text-gray-700">تفعيل المصادقة الثنائية</span>
                        </label>
                    </div>

                    <Link
                        href="/account/delete"
                        className="block mt-4 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all"
                    >
                        🗑️ حذف الحساب النهائي
                    </Link>
                </section>
            </div>
        </div>
    );
}
