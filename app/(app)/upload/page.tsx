'use client';

import { useState } from 'react';

export default function UploadPage() {
    const [isDragging, setIsDragging] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [classificationData, setClassificationData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-3xl">
                <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">"رفع ملابسك"</h1>
                
                {/* Drop Zone */}
                <div
                    className={`border-3 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer ${
                        isDragging ? 'border-emerald-600 bg-emerald-50' : 'border-gray-300 hover:border-emerald-500'
                    }`}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        handleFiles(e.dataTransfer.files[0]);
                    }}
                    onClick={() => document.getElementById('fileInput')?.click()}
                >
                    <input
                        id="fileInput"
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileChange}
                    />
                    
                    <div className={`text-6xl mb-4 ${isDragging ? 'animate-bounce' : ''}`}>
                        📸
                    </div>
                    <p className="text-lg text-gray-700 font-medium">أو اسحب وأفك الصور هنا</p>
                    <p className="text-sm text-gray-500 mt-2">صيغ مدعودة: JPG, PNG, WEBP</p>
                </div>

                {/* Preview */}
                {previewUrl && (
                    <div className="mt-6">
                        <p className="text-gray-700 font-medium mb-3">معاينة الصورة:</p>
                        <img src={previewUrl} alt="Preview" className="max-w-full rounded-xl shadow-lg" />
                    </div>
                )}

                {/* Loading State */}
                {isLoading && (
                    <div className="mt-6">
                        <p className="text-gray-700 font-medium mb-3">جاري التحليل...</p>
                        <div className="animate-pulse">
                            <div className="h-12 bg-gray-200 rounded w-full"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-full"></div>
                        </div>
                    </div>
                )}

                {/* Classification Info */}
                {!isLoading && classificationData && (
                    <div className="mt-6 bg-white rounded-xl p-6 shadow-md">
                        <h3 className="font-semibold text-gray-900 mb-4">تصنيف الصورة</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <InfoItem label="النوع" value={classificationData.type} />
                            <InfoItem label="اللون" value={classificationData.color} />
                            <InfoItem label="المادة" value={classificationData.material || 'N/A'} />
                            <InfoItem label="الستايل" value={classificationData.styleTags?.join(', ') || 'N/A'} />
                            <InfoItem label="الموسم" value={classificationData.season} />
                            <InfoItem label="المناسبة" value={classificationData.occasion} />
                        </div>
                    </div>
                )}

                {/* AI Processing Notice */}
                <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                    <p className="text-sm text-yellow-800 flex items-center gap-2">
                        <span>⚙️</span>
                        يتم الآن إزالة الخلفية وتحليل الصورة بالذكاء الاصطناعي...
                    </p>
                </div>
            </div>
        </div>
    );
}

function handleFileChange((e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files[0];
    if (file) {
        setPreviewUrl(URL.createObjectURL(file));
        classifyImage(file);
    }
})

async function classifyImage(file: File) {
    setIsLoading(true);
    // In production: call /api/classify with image data
    setTimeout(() => {
        setClassificationData({
            type: 'top',
            color: 'blue',
            material: 'cotton',
            styleTags: ['casual', 'formal'],
            season: 'spring',
            occasion: 'work'
        });
        setIsLoading(false);
    }, 2000);
}
