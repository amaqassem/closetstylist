'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function FilterBar({ filters, setFilters, activeFilter, setActiveFilter }: {
    filters: any;
    setFilters: (f: any) => void;
    activeFilter: string;
    setActiveFilter: (f: string) => void;
}) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    return (
        <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
            {/* Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-3 px-4">
                {['all', 'top', 'bottom', 'shoes', 'dress'].map(type => (
                    <button
                        key={type}
                        onClick={() => setActiveFilter(type)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            activeFilter === type ? 
                                'bg-emerald-600 text-white' : 
                                'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                ))}
            </div>

            {/* Color Filter */}
            <div className="container mx-auto px-4 py-3 flex items-center gap-2 overflow-x-auto">
                {['white', 'black', 'gray', 'red', 'blue', 'green', 'yellow'].map(color => (
                    <button
                        key={color}
                        onClick={() => setFilters({ ...filters, color })}
                        className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                            filters.color === color ? 
                                'border-emerald-600 scale-110' : 
                                'border-transparent'
                        }`}
                        style={{ backgroundColor: `${color}50` }}
                    >
                        <div className="w-full h-full rounded-full" style={{ backgroundColor: color }} />
                    </button>
                ))}
            </div>
        </div>
    );
}