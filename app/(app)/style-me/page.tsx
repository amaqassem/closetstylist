'use client';

import { useState, useEffect } from 'react';

export default function StyleMePage() {
    const [selectedOccasion, setSelectedOccasion] = useState('Casual');
    const [selectedWeather, setSelectedWeather] = useState('Mild');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedOutfit, setGeneratedOutfit] = useState<any>(null);

    // Generate outfit on mount
    useEffect(() => {
        generateOutfit();
    }, []);

    async function generateOutfit() {
        setIsGenerating(true);
        // Simulate API call to /api/generate-outfit
        setTimeout(() => {
            setGeneratedOutfit({
                title: `${selectedOccasion} - ${selectedWeather}`,
                topId: 'top-1',
                bottomId: 'bottom-1',
                shoesId: 'shoes-1',
                styleReason: `الألوان المتناسقة مع ملابسك المناسبة لـ ${selectedOccasion}`
            });
            setIsGenerating(false);
        }, 2500);
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12">
                {/* Header */}
                <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">"نسّق لي"</h1>

                {/* Occasion Selection */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">اختر المناسبة</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Casual', icon: '👔' },
                            { label: 'Formal', icon: '💼' },
                            { label: 'Sport', icon: '⚽' },
                            { label: 'Party', icon: '🎉' }
                        ].map((option) => (
                            <button
                                key={option.label}
                                onClick={() => setSelectedOccasion(option.label)}
                                className={`p-6 rounded-xl border-2 transition-all ${
                                    selectedOccasion === option.label ? 
                                        'border-emerald-600 bg-emerald-50' : 
                                        'border-gray-200 hover:border-emerald-400'
                                }`}
                            >
                                <div className="text-3xl mb-3">{option.icon}</div>
                                <p className="font-semibold text-gray-900">{option.label}</p>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Weather Selection */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">اختر الطقس</h2>
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { label: 'Mild', icon: '☁️' },
                            { label: 'Hot', icon: '☀️' },
                            { label: 'Cold', icon: '❄️' }
                        ].map((weather) => (
                            <button
                                key={weather.label}
                                onClick={() => setSelectedWeather(weather.label)}
                                className={`p-6 rounded-xl border-2 transition-all ${
                                    selectedWeather === weather.label ? 
                                        'border-emerald-600 bg-emerald-50' : 
                                        'border-gray-200 hover:border-emerald-400'
                                }`}
                            >
                                <div className="text-3xl mb-3">{weather.icon}</div>
                                <p className="font-semibold text-gray-900">{weather.label}</p>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Generate Button */}
                <button
                    onClick={generateOutfit}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isGenerating ? ("جاري التوليد...") : "✨ أنشئ تنسيقاً لي"}
                </button>

                {/* Results Display */}
                {generatedOutfit && (
                    <div className="mt-12 bg-white rounded-2xl shadow-xl p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">"تنسيق آخر":</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                { icon: '👔', name: 'قميص أزرق رسمي', type: 'top' },
                                { icon: '👖', name: 'بنطال أسود كلاسيكي', type: 'bottom' },
                                { icon: '👞', name: 'حذاء كورس أسود', type: 'shoes' }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4 bg-gray-50 rounded-xl p-4">
                                    <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-cyan-100 flex items-center justify-center text-3xl">{item.icon}</div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{item.name}</p>
                                        <p className="text-sm text-gray-600">{item.type === 'top' ? 'قميص' : item.type === 'bottom' ? 'بنطال' : 'حذاء'}</p>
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