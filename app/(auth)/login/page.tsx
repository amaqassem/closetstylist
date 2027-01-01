'use client';

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50 flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                {/* Logo */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">{"خزانتي"}</h1>
                    <p className="text-gray-600 mt-2">مرحباً بك مجدداً</p>
                </div>

                {/* Google Sign-in */}
                <button
                    onClick={() => {
                        setIsLoading(true);
                        setError('');
                        // Simulate OAuth flow
                        setTimeout(() => setIsLoading(false), 2000);
                    }}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white border-2 border-gray-300 hover:border-emerald-600 text-gray-700 rounded-xl font-semibold transition-all mb-4"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.25c2.08-1.92 3.28-4.72 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.37 0 4.4-.97 5.92-2.72l-3.25-2.77c-.89.22-1.86.35-2.91.35-.28 0-.56-.03-.84-.08v2.02H12z"/>
                        <path fill="#FBBC05" d="M3.5 9.75c0-1.54.6-2.97 1.6-4.04L3.95 2C2.82 3.51 2 5.31 2 7.27v12.46c0 1.96.82 3.76 2.15 5.27l2.9-2.9-2.9-2.9C5.11 15.1 3.5 12.87 3.5 9.75z"/>
                        <path fill="#EA4335" d="M12 2c-3.03 0-5.75 1.16-7.73 3.1L2.91 2.03C5.08 1.06 7.7 0 12 0c4.29 0 6.91 1.06 9.08 3.03L22.5 1.95C20.46 0 17.66 0 12 0z"/>
                    </svg>
                    <span>تسجيل الدخول عبر Google</span>
                </button>

                {/* Email/Password Form */}
                <div className="space-y-4">
                    <input
                        type="email"
                        placeholder="بريدك الإلكتروني" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors"
                    />
                    <input
                        type="password"
                        placeholder="كلمة المرور" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-emerald-600 transition-colors"
                    />
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3 mt-4">
                        {error}
                    </div>
                )}

                <Link href="/login#forgot" className="block text-center text-sm text-emerald-600 hover:text-emerald-700 mt-6">
                    نسيت كلمة المرور؟
                </Link>
            </div>
        </div>
    );
}