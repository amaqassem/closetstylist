'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SocialSharingPage() {
    const [copied, setCopied] = useState(false);
    const shareUrl = "https://closetstylist.com/o/share123";

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-3xl">
                {/* Header */}
                <h1 className="text-3xl font-bold text-gray-900 mb-8">مشاركة التنسيق مع الآخرين</h1>

                {/* Copy to Clipboard */}
                <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
                    <p className="text-gray-700 mb-4">شارك أصدقاءك وتنسيقك:</p>
                    
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={shareUrl}
                            readOnly
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:outline-none focus:border-emerald-600 transition-colors"
                        />
                        <button
                            onClick={() => {
                                navigator.clipboard.writeText(shareUrl);
                                setCopied(true);
                                setTimeout(() => setCopied(false), 2000);
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition-all"
                        >
                            {copied ? 'تم النسخ!' : '📋 نسخ'}
                        </button>
                    </div>
                </div>

                {/* Social Media Buttons */}
                <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">شارك على شبكات التواصل</h2>
                    
                    {/* Facebook */}
                    <Link
                        href={shareUrl + "#fb"}
                        className="flex items-center gap-3 w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all"
                    >
                        <span className="text-2xl">👥</span>
                        <span>Facebook</span>
                    </Link>

                    {/* Twitter */}
                    <Link
                        href={shareUrl + "#tw"}
                        className="flex items-center gap-3 w-full px-4 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-semibold transition-all"
                    >
                        <span className="text-2xl">🐦</span>
                        <span>Twitter/X</span>
                    </Link>

                    {/* WhatsApp */}
                    <Link
                        href={shareUrl + "#wa"}
                        className="flex items-center gap-3 w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all"
                    >
                        <span className="text-2xl">💬</span>
                        <span>WhatsApp</span>
                    </Link>
                </div>

                {/* Share Image */}
                <button className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all">
                    📸 تحميل صورة التنسيق
                </button>
            </div>
        </div>
    );
}