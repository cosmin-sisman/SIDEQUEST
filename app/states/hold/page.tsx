import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import SqBlockedM from "@/screens/SqBlockedM";
import SqBlockedD from "@/screens/SqBlockedD";
import { requireFan } from "@/lib/session";
import { db } from "@/lib/supabase/admin";
import { HoldReplyForm } from "@/features/states/clients";

const RULES: Record<string, string> = { speed: "Check-ins too far apart", duplicate: "Same proof used twice", device: "Many accounts on one device" };

export default async function Page() {
  const fan = await requireFan({ onboarding: true });
  if (fan.status !== "hold") redirect("/today");
  const { data: row } = await db().from("flags").select("*").eq("fan_id", fan.id).eq("status", "open").order("created_at", { ascending: false }).limit(1).maybeSingle();
  const when = row
    ? "on " + new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest" }).format(new Date(row.created_at))
    : "by the team";
  const flag = { when, detail: row ? row.detail || RULES[row.rule] || row.rule.replace(/_/g, " ") : "A moderator paused this account." };
  const form = row ? <HoldReplyForm flagId={row.id} saved={row.fan_reply} /> : null;
  return <Responsive m={<SqBlockedM flag={flag}>{form}</SqBlockedM>} d={<SqBlockedD flag={flag}>{form}</SqBlockedD>} />;
}
