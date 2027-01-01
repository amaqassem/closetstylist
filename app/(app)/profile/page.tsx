'use client';

export default function ProfilePage() {
    const [profile, setProfile] = React.useState<any>(null);

    useEffect(() => {
        // Fetch actual profile from Supabase in production
        fetch('/api/profile').then(r => r.json()).then(setProfile);
    }, []);

    if (!profile) return <div className="text-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            <Navbar />
            
            <div className="container mx-auto px-4 py-12 max-w-2xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">الملف الشخصي</h1>

                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-cyan-100 flex items-center justify-center text-3xl">
                            {"😀"}
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900">{profile?.display_name}</h2>
                            <p className="text-sm text-gray-600">user@example.com</p>
                        </div>
                    </div>

                    <Link
                        href="/settings"
                        className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all mb-4"
                    >
                        ✏️ تعديل الملف الشخصي
                    </Link>
                </div>
            </div>
        </div>
    );
}