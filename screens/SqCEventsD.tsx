import Link from "next/link";
import { DShell, EventsBody, Plus } from "@/features/console/views";
import type { EventCard } from "@/features/console/queries";

// Design: design-ref/SqCEventsD.dc.html (desktop, 1440). Shell and content live in features/console/views.tsx.
export default function SqCEventsD(p: { events: EventCard[] }) {
  return (
    <DShell active="Overview" mActive="Overview" title="Events" sub={`${p.events.length} ${p.events.length === 1 ? "event" : "events"}, ${p.events.filter((e) => e.status === "live").length} live`} actions={<><Link className="bt md" href="/console/events/new"><Plus /> New event</Link></>}>
      <EventsBody {...p} wide />
    </DShell>
  );
}
