import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/sign-out-button";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-stone-50" dir="rtl">
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/wardrobe" className="text-xl font-bold text-teal-700">
            خزانتي
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-stone-700">
            <Link href="/wardrobe" className="hover:text-teal-700">الخزانة</Link>
            <Link href="/style-me" className="hover:text-teal-700">نسّق لي</Link>
            <Link href="/settings" className="hover:text-teal-700">الإعدادات</Link>
            <SignOutButton />
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}