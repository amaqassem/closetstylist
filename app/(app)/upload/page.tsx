'use client';

export default function UploadPage() {
    const [isDragging, setIsDragging] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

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