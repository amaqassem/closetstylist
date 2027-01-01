'use client';

import { Error, ResetErrorBoundary } from 'next/dist/client/build-errors-client';

export default function ErrorBoundary({ 
    children,
    fallback = (
        <div className="min-h-screen flex items-center justify-center">
            <p>Something went wrong!</p>
        </div>
    )
}: {
    children?: React.ReactNode;
    fallback?: React.ReactNode;
}) {
    try {
        return children;
    } catch (error) {
        return fallback;
    }
}
