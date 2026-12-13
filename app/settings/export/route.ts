import { NextResponse } from "next/server";
import { db } from "@/lib/supabase/admin";
import { getFan, getUser } from "@/lib/session";

export const dynamic = "force-dynamic";

/** "Download my data": one JSON file with every row that belongs to the signed-in fan. */
export async function GET(request: Request) {
  const fan = await getFan();
  if (!fan) return NextResponse.redirect(new URL("/login", request.url), 307);
  const user = await getUser();
  const d = db();
  const mine = (table: string, column = "fan_id") => (d.from(table as any) as any).select("*").eq(column, fan.id);
  const [completions, questCompletions, tickets, ledger, badges, friendships, inboxReads, flags] = await Promise.all([
    mine("completions"), mine("quest_completions"), mine("tickets"), mine("ledger"), mine("fan_badges"), mine("friendships"), mine("inbox_reads"), mine("flags"),
  ]);
  const body = {
    exported_at: new Date().toISOString(),
    account: { email: user?.email ?? null },
    profile: fan,
    completions: completions.data ?? [],
    quest_completions: questCompletions.data ?? [],
    tickets: tickets.data ?? [],
    ledger: ledger.data ?? [],
    badges: badges.data ?? [],
    friendships: friendships.data ?? [],
    inbox_reads: inboxReads.data ?? [],
    flags: flags.data ?? [],
  };
  return new NextResponse(JSON.stringify(body, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": `attachment; filename="sidequest-my-data.json"`,
      "cache-control": "no-store",
    },
  });
}
