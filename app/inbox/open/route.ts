import { NextResponse, type NextRequest } from "next/server";
import { getFan } from "@/lib/session";
import { db } from "@/lib/supabase/admin";

// Opening an inbox item: mark it read for this fan, then follow its link.
export async function GET(req: NextRequest) {
  const go = (path: string) => NextResponse.redirect(new URL(path, req.url));
  const fan = await getFan();
  if (!fan) return go("/welcome");
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!Number.isFinite(id) || id <= 0) return go("/inbox");
  const { data: item } = await db().from("inbox").select("id, href, fan_id").eq("id", id).maybeSingle();
  if (!item || (item.fan_id && item.fan_id !== fan.id)) return go("/inbox");
  await db().from("inbox_reads").upsert({ fan_id: fan.id, inbox_id: item.id }, { onConflict: "fan_id,inbox_id", ignoreDuplicates: true });
  const href = item.href && item.href.startsWith("/") && !item.href.startsWith("//") ? item.href : "/inbox";
  return go(href);
}
