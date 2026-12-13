import Link from "next/link";
import { MShell, EventsBody, Plus } from "@/features/console/views";
import type { EventCard } from "@/features/console/queries";

// Design: design-ref/SqCEventsM.dc.html (phone, 390). Shell and content live in features/console/views.tsx.
export default function SqCEventsM(p: { events: EventCard[] }) {
  return (
    <MShell active="Overview" mActive="Overview" title="Events" sub={`${p.events.length} ${p.events.length === 1 ? "event" : "events"}, ${p.events.filter((e) => e.status === "live").length} live`} actions={<><Link className="ib sm lime" href="/console/events/new" aria-label="New event"><Plus /></Link></>}>
      <EventsBody {...p} />
    </MShell>
  );
}
