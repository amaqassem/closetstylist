'use client';

import Link from 'next/link';

export default function DeleteAccountPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-2xl">
                {/* Warning Section */}
                <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 mb-6">
                    <h1 className="text-3xl font-bold text-red-900 mb-4">⚠️ حذف الحساب</h1>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        هل أنت متأكد من أنك تريد حذف حسابك؟<br />
                        هذه الخطوة غير قابلة للعكس.
                    </p>

                    <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                        <li>سيتم حذف جميع بياناتك الشخصية</li>
                        <li>سيتم حذف صور ملابسك بشكل نهائي</li>
                        <li>سيتم حذف جميع تنسيقات الأزياء المحفوظة</li>
                        <li>سيتم إلغاء جميع الروابط العامة المشتركة</li>
                    </ul>
                </div>

                {/* Delete Confirmation */}
                <form action="/api/account/delete" method="post">
                    <button
                        type="submit"
                        className="bg-red-600 hover:bg-red-700 text-white px-12 py-5 rounded-xl font-semibold text-lg shadow-xl transition-all transform hover:scale-105"
                    >
                        🗑️ حذف الحساب النهائي
                    </button>
                </form>

                {/* Cancel Option */}
                <Link href="/settings" className="block mt-6 text-center">
                    <span className="text-gray-600">أو </span>
                    <span className="text-emerald-600 font-semibold ml-1">استرداد</span>
                </Link>
            </div>
        </div>
    );
}
