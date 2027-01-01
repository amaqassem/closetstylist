'use client';

import { createBrowserClient } from '@/lib/supabase/browser';
import { redirect } from 'next/navigation';
import { useEffect } from 'react';

export default function WardrobePage() {
    const supabase = useSession();

    // Load items
    useEffect(() => {
        fetchWardrobeData();
    }, []);

    // Mock data (in production, fetch from Supabase)
    const [items, setItems] = React.useState<{
        id: string;
        type: 'top' | 'bottom' | 'shoes';
        name: string;
        color: string;
        image?: string;
    }[]>([]);

    // Filter state
    const [filters, setFilters] = React.useState<{
        type: string;
        colors: string;
    }>({});

    function fetchWardrobeData() {
        // TODO: Fetch actual items from Supabase
        const mockItems = [
            { id: '1', type: 'top', name: 'قميص أزرق', color: 'blue', image: 'https://example.com/image.jpg' },
            { id: '2', type: 'bottom', name: 'بنطال أسود', color: 'black', image: 'https://example.com/image.jpg' },
            { id: '3', type: 'shoes', name: 'حذاء بيج', color: 'beige', image: 'https://example.com/image.jpg' },
        ];
        setItems(mockItems);
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            {/* Filter Bar */}
            <FilterBar filters={filters} setFilters={setFilters} />
            
            {/* Items Grid */}
            <div className="container mx-auto px-4 py-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">{"خزانتي"></h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map(item => (
                        <ItemCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </div>
    );
}