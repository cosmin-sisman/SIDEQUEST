import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/lib/supabase/admin";
import { authClient } from "@/lib/supabase/server";
import { CREW_COOKIE } from "@/lib/session";

// Development helper only (404 in production): signs this browser / curl jar in as a seeded demo account.
//   /api/dev/login?as=fan | organizer | moderator | brand | artist | crew   (&to=/path)
const STAFF: Record<string, string> = {
  organizer: "organizer@example.com", moderator: "moderator@example.com", brand: "brand@example.com", artist: "artist@example.com",
};

export async function GET(req: NextRequest) {
  if (process.env.NODE_ENV === "production") return new NextResponse("Not found", { status: 404 });
  const as = req.nextUrl.searchParams.get("as") ?? "fan";
  const to = req.nextUrl.searchParams.get("to");
  const go = (path: string) => NextResponse.redirect(new URL(to ?? path, req.url));

  if (as === "crew") {
    const { data } = await db().from("staff").select("id").in("role", ["crew", "crew_lead"]).order("created_at").limit(1).maybeSingle();
    if (!data) return new NextResponse("No crew account seeded yet", { status: 409 });
    (await cookies()).set(CREW_COOKIE, data.id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 12 });
    return go("/crew/scan");
  }
  const sb = await authClient();
  if (STAFF[as]) {
    const { error } = await sb.auth.signInWithPassword({ email: STAFF[as], password: process.env.DEMO_PASSWORD ?? "" });
    if (error) return new NextResponse(`Staff sign-in failed: ${error.message}`, { status: 409 });
    return go(as === "brand" ? "/brand" : as === "artist" ? "/artist" : "/console");
  }
  const email = req.nextUrl.searchParams.get("email") ?? "ana@example.com";
  const created = await db().auth.admin.createUser({ email, email_confirm: true });
  const link = await db().auth.admin.generateLink({ type: "magiclink", email });
  const otp = link.data.properties?.email_otp;
  if (!otp) return new NextResponse(`Could not sign in: ${link.error?.message}`, { status: 409 });
  const { data, error } = await sb.auth.verifyOtp({ email, token: otp, type: "email" });
  if (error || !data.user) return new NextResponse(`Could not sign in: ${error?.message}`, { status: 409 });
  if (created.data.user) {
    await db().from("fans").upsert({ id: data.user.id, first_name: "Ana", last_name: "Ionescu", onboarded: true }, { onConflict: "id", ignoreDuplicates: true });
  }
  return go("/today");
}
