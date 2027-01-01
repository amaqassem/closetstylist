'use client';

import Link from 'next/link';

export default function DownloadPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params();

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-3xl">
                {/* Back Button */}
                <Link
                    href="/outfit/[id]"
                    className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-8"
                >
                    ← عودة للتنسيق الأصلي
                </Link>

                {/* Success Message */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 shadow-md">
                    <p className="text-sm text-green-800 flex items-center gap-2">
                        <span>✅</span>
                        تم تنزيل الصورة بنجاح!
                    </p>
                </div>

                {/* Download Area */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">"تنسيق مكياج عصري":</h1>
                    
                    {/* Mock Image Preview */}
                    <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-2xl flex items-center justify-center mb-6">
                        <div className="text-9xl">👔</div>
                    </div>

                    {/* Download Buttons */}
                    <Link
                        href="/download/downloaded.png"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white px-12 py-4 rounded-xl font-semibold shadow-lg transition-all"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M19 9h-4V3H9v6H5l7 7 7-7zM5 5h2v2H5zM7 7h2v2H7zM7 9h2v2H7zM7 11h2v2H7zM9 9h2v2H9zM9 11h2v2H9z"/>
                        </svg>
                        <span>تنزيل الصورة</span>
                    </Link>
                </div>

                {/* Image Preview */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">معاينة الصورة:</h2>
                    
                    <img
                        src="/download/outfit.png"
                        alt="Outfit Preview"
                        className="aspect-square max-w-full rounded-xl shadow-lg bg-gradient-to-br from-emerald-50 to-cyan-50"
                    />
                </div>
            </div>
        </div>
    );
}
