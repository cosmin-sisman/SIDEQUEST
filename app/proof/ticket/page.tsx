import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { loadProof } from "@/features/proofs/load";
import { currentEvent } from "@/lib/session";
import { questHref } from "@/lib/routes";
import SqPTicketM from "@/screens/SqPTicketM";
import SqPTicketD from "@/screens/SqPTicketD";

const day = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }) : "");

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await loadProof("ticket_scan", (await searchParams).step);
  if (d.state === "passed") redirect(questHref(d.quest));
  const event = await currentEvent();
  const extra = { eventName: event.name, eventDates: [day(event.starts_at), day(event.ends_at)].filter(Boolean).join(" to ") };
  return <Responsive m={<SqPTicketM d={d} {...extra} />} d={<SqPTicketD d={d} {...extra} />} />;
}
