// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="text-center px-4 max-w-md mx-auto space-y-8">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xl font-bold">خ</span>
          </div>
        </div>

        {/* Hero */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          ارفع ملابسك، والبس صح
        </h1>

        <p className="text-lg text-gray-600 px-4">
          خزانتي تساعدك في تنسيق وتنظيم خزانتك لتظهر دائمًا بأفضل شكل
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link 
            href="/login" 
            className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-full text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 transition-colors shadow-lg"
          >
            ابدأ الآن
          </Link>
        </div>

        {/* Features */}
        <div className="flex justify-center gap-6 text-sm text-gray-500 pt-4">
          <div className="flex items-center gap-1">
            <span className="text-lg">✨</span>
            <span>حافظ على خزانتك مرتبة</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-lg">💡</span>
            <span>تسويق إلكتروني ذكي</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-lg">👗</span>
            <span>أفضل ملابسك بأفضل حال</span>
          </div>
        </div>
      </div>
    </main>
  );
}
