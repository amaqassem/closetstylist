// app/(auth)/callback/route.ts - OAuth callback handler
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const code = searchParams.get("code");
  
  if (code) {
    const supabase = await createClient();
    
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    
    if (!error) {
      redirect("/wardrobe");
    } else {
      redirect("/login");
    }
  } else {
    redirect("/login");
  }
}
