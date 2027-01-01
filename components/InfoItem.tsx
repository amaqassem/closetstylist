'use client';

export default function InfoItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="text-center">
            <p className="text-xs text-gray-500 mb-1">{label}</p>
            <p className="font-semibold text-gray-900 text-sm">{value}</p>
        </div>
    );
}
