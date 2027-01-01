'use client';

import { Error } from 'next/dist/client/build-errors-client';

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <ErrorBoundary>
            <ToastProvider>
                <AppProvider>
                    {children}
                </AppProvider>
            </ToastProvider>
        </ErrorBoundary>
    );
}
