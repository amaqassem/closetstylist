'use client';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            {/* Toast Container */}
            <ToastProvider>
                <main>{children}</main>
            </ToastProvider>
        </div>
    );
}