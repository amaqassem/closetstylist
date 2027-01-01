'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Menu Button */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden flex items-center gap-2 text-gray-700 font-semibold"
            >
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                    {isOpen ? (
                        <path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 Z"/>
                    ) : (
                        <path fill="currentColor" d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
                    )}
                </svg>
                {isOpen ? 'إغلاق' : 'القائمة'}
            </button>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 right-0 bg-white shadow-xl lg:hidden">
                    <Link
                        href="/wardrobe"
                        onClick={() => setIsOpen(false)}
                        className="block px-6 py-4 text-gray-700 hover:bg-gray-100 font-semibold"
                    >
                        خزانتك
                    </Link>
                    <Link
                        href="/style-me"
                        onClick={() => setIsOpen(false)}
                        className="block px-6 py-4 text-gray-700 hover:bg-gray-100 font-semibold"
                    >
                        "نسّق لي"
                    </Link>
                    <Link
                        href="/settings"
                        onClick={() => setIsOpen(false)}
                        className="block px-6 py-4 text-gray-700 hover:bg-gray-100 font-semibold"
                    >
                        الإعدادات
                    </Link>
                </div>
            )}
        </>
    );
}