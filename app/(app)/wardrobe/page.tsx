'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function WardrobePage() {
    const [filters, setFilters] = useState({ type: 'all', colors: [] });
    const [activeFilter, setActiveFilter] = useState('all');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading data
        setTimeout(() => {
            setIsLoading(false);
        }, 1000);

        // Fetch items from Supabase in production
        fetch('/api/items')
            .then(r => r.json())
            .then(setItems);
    }, []);

    const [items, setItems] = useState([]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            {/* Filter Bar */}
            <FilterBar filters={filters} setFilters={setFilters} activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
            
            <div className="container mx-auto px-4 py-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">خزانتك</h2>
                
                {/* Search Bar */}
                <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
                    <div className="relative">
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M10 4c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 2c3.87 0 7 3.13 7 7s-3.13 7-7 7-7-3.13-7-7 3.13-7 7-7z"/>
                        </svg>
                        <input
                            type="text"
                            placeholder="ابحث عن ملابسك..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-600 transition-colors"
                        />
                    </div>
                </div>

                {/* Loading State */}
                {isLoading && (
                    <div className="bg-white rounded-2xl shadow-xl p-8 animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-3/4 mb-6"></div>
                        <div className="space-y-4">
                            <div className="h-12 bg-gray-200 rounded w-full"></div>
                            <div className="h-12 bg-gray-200 rounded w-full"></div>
                            <div className="h-12 bg-gray-200 rounded w-full"></div>
                        </div>
                    </div>
                )}

                {/* Items Grid */}
                {!isLoading && items.length > 0 && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {items.map(item => (
                            <ItemCard key={item.id} item={item} filters={filters} />
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!isLoading && items.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-xl shadow-lg">
                        <p className="text-gray-500 text-lg">لا توجد قطع ملابس في خزانتك</p>
                        <Link href="/upload" className="mt-4 inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-semibold transition-all">
                            📸 ارفع ملابس جديدة
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
