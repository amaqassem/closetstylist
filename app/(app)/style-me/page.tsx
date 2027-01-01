'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function StyleMePage() {
    const [selectedOccasion, setSelectedOccasion] = useState('Casual');
    const [selectedWeather, setSelectedWeather] = useState('Mild');
    const [isGenerating, setIsGenerating] = useState(false);
    
    const occasions = ['Casual', 'Formal', 'Sport', 'Party'] as const;
    const weatherTypes = ['Mild', 'Hot', 'Cold'] as const;
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12">
                <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">"نسّق لي"</h1>
                
                {/* Occasion Selection */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">اختر المناسبة</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {occasions.map((occasion, i) => (
                            <button
                                key={occasion}
                                onClick={() => setSelectedOccasion(occasion)}
                                className={`p-6 rounded-xl border-2 transition-all ${
                                    selectedOccasion === occasion ? 
                                        'border-emerald-600 bg-emerald-50' : 
                                        'border-gray-200 hover:border-emerald-400'
                                }`}
                            >
                                <div className="text-3xl mb-3">👔</div>
                                <p className="font-semibold text-gray-900">{occasion}</p>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Weather Selection */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">اختر الطقس</h2>
                    <div className="grid grid-cols-3 gap-4">
                        {weatherTypes.map((weather, i) => (
                            <button
                                key={weather}
                                onClick={() => setSelectedWeather(weather)}
                                className={`p-6 rounded-xl border-2 transition-all ${
                                    selectedWeather === weather ? 
                                        'border-emerald-600 bg-emerald-50' : 
                                        'border-gray-200 hover:border-emerald-400'
                                }`}
                            >
                                <div className="text-3xl mb-3">{weather === 'Hot' ? '☀️' : weather === 'Cold' ? '❄️' : '☁️'}</div>
                                <p className="font-semibold text-gray-900">{weather}</p>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Generate Button */}
                <button
                    onClick={() => {
                        setIsGenerating(true);
                        // In production: call /api/generate-outfit
                        setTimeout(() => setIsGenerating(false), 2000);
                    }}
                    className="w-full bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transition-all transform hover:scale-105"
                >
                    {isGenerating ? 'جاري التوليد...' : '✨ أنشئ تنسيقاً لي'}
                </button>

                {/* Results (mock) */}
                {generatedOutfit && (
                    <div className="mt-12 bg-white rounded-2xl shadow-xl p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">"تنسيق آخر":</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {generatedOutfit.map((item, i) => (
                                <div key={i} className="flex gap-4 bg-gray-50 rounded-xl p-4">
                                    <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-cyan-100 flex items-center justify-center text-3xl">{item.icon}</div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{item.name}</p>
                                        <p className="text-sm text-gray-600">{item.details}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}