'use client';

import { useState } from 'react';

export default function ErrorPage({ 
    error, 
    reset 
}: { 
    error: Error;
    reset: () => void; 
}) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50 flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                {/* Error Icon */}
                <div className="text-red-600 text-9xl mb-6">⚠️</div>

                {/* Error Message */}
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    حدث خطأ ما!
                </h1>

                <p className="text-gray-700 leading-relaxed mb-6">
                    {error.message || 'عذراً، واجهنا مشكلة غير متوقعة'}
                </p>

                {/* Actions */}
                <div className="flex flex-col gap-4">
                    <button
                        onClick={() => reset()}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all"
                    >
                        إعادة التحميل
                    </button>
                    
                    <Link
                        href="/"
                        className="block bg-gray-200 hover:bg-gray-300 text-gray-900 px-8 py-4 rounded-xl font-semibold shadow-lg transition-all"
                    >
                        العودة للرئيسية
                    </Link>
                </div>
            </div>
        </div>
    );
}
