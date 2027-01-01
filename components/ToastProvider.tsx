'use client';

import Link from 'next/link';
import { useToast } from '@/lib/toast-helpers';

export default function ToastProvider({ children }: { children: React.ReactNode }) {
    const { toasts, addToast, removeToast } = useToast();

    return (
        <>
            {/* Toast Container */}
            <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
                {toasts.map(toast => (
                    <div key={toast.id} 
                        className={`bg-white rounded-xl shadow-lg px-6 py-4 border-l-4 transition-all transform ${
                            toast.type === 'success' ? 'border-emerald-500' : 
                            toast.type === 'error' ? 'border-red-500' : 
                            'border-blue-500'
                        }`}
                    >
                        <p className="text-gray-900">{toast.message}</p>
                        <button
                            onClick={() => removeToast(toast.id)}
                            className="ml-4 text-gray-400 hover:text-gray-600"
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>

            {/* Children */}
            {children}
        </>
    );
}
