import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function WardrobePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: items } = await supabase
    .from("items")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const count = items?.length ?? 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">خزانتي</h1>
          <p className="text-sm text-stone-500 mt-1">{count} قطعة</p>
        </div>
        <Link
          href="/upload"
          className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          + رفع قطعة
        </Link>
      </div>

      {count === 0 ? (
        <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center">
          <div className="text-5xl mb-4">👕</div>
          <h2 className="text-xl font-semibold text-stone-900">خزانتك فاضية</h2>
          <p className="text-stone-500 mt-2 mb-6">
            ارفع أول قطعة ملابس عشان تبدأ تبني خزانتك الرقمية.
          </p>
          <Link
            href="/upload"
            className="inline-block bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-lg font-medium"
          >
            ارفع أول قطعة
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items!.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-stone-200 rounded-xl overflow-hidden"
            >
              <div className="aspect-square bg-stone-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image_url}
                  alt={item.type}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-stone-800">{item.type}</p>
                <p className="text-xs text-stone-500">{item.color}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}