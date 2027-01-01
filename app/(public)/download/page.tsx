'use client';

export default function DownloadOutfitPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-xl">
                {/* Back Button */}
                <Link href="/outfit/[id]" className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-8">
                    ← عودة للتنسيق
                </Link>

                <h1 className="text-3xl font-bold text-gray-900 mb-4">تنزيل التنسيق</h1>
                <p className="text-gray-600 mb-6">قم بتصدير تنسيقك إلى ملف PNG عالي الجودة.</p>

                {/* Download Preview */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="flex gap-4 items-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-cyan-100 flex items-center justify-center text-3xl">👔</div>
                        <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-3xl">👖</div>
                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center text-3xl">👞</div>
                    </div>
                </div>

                {/* Download Button */}
                <Link href="/download" className="inline-block mt-8 bg-emerald-600 hover:bg-emerald-700 text-white px-12 py-4 rounded-xl font-semibold shadow-lg transition-all">
                    📥 تنزيل كـ PNG
                </Link>
            </div>
        </div>
    );
}