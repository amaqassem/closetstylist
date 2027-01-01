'use client';

export default function ItemCard({ item }: { item: { id: string; type: string; name: string; color: string; image?: string } }) {
    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all group">
            {/* Image */}
            <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                    <div className="text-gray-400 text-6xl">👔</div>
                )}
                
                {/* Type Badge */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full">
                    <span className="text-xs font-semibold text-gray-700">{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>🎨 {item.color}</span>
                    <span className="text-gray-400">•</span>
                    <span>✅ تصنيف: نعم</span>
                </div>
                
                {/* Actions */}
                <div className="flex gap-2 mt-4">
                    <Link
                        href={`/outfit/${item.id}`}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-medium transition-colors"
                    >
                        عرض
                    </Link>
                </div>
            </div>
        </div>
    );
}