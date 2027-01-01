'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { useSession } from '@/lib/session';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const user = useApp();
    const supabase = useSession();

    return (
        <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
                        {"خزانتي"}
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/wardrobe" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">خزانتك</Link>
                        <Link href="/style-me" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">"نسّق لي"</Link>
                        <Link href="/analytics" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">الإحصائيات</Link>
                    </div>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        {user && supabase.email ? (
                            <>
                                <Link href="/profile" className="text-gray-700 hover:text-emerald-600">{supabase.email}</Link>
                                <Link
                                    href="/"
                                    onClick={() => supabase.logout()}
                                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-xl font-semibold transition-all"
                                >
                                    تسجيل الخروج
                                </Link>
                            </>
                        ) : (
                            <Link href="/login" className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all">
                                تسجيل دخول
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        <svg className="w-6 h-6 text-gray-700" viewBox="0 0 24 24">
                            {isMobileMenuOpen ? (
                                <path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 Z"/>
                            ) : (
                                <path fill="currentColor" d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 space-y-4 border-t border-gray-200">
                        <Link href="/wardrobe" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 font-medium">خزانتك</Link>
                        <Link href="/style-me" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 font-medium">"نسّق لي"</Link>
                        <Link href="/analytics" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 font-medium">الإحصائيات</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
