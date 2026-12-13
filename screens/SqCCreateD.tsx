import Link from "next/link";
import { DShell, CreateBody } from "@/features/console/views";

// Design: design-ref/SqCCreateD.dc.html (desktop, 1440). Shell and content live in features/console/views.tsx.
export default function SqCCreateD(_p: { organizer?: string | null }) {
  return (
    <DShell active="Overview" mActive="Overview" title="New event" sub={`A draft you can fill with quests before going live`} actions={<><Link className="bt md sec" href="/console/events">Back to events</Link></>}>
      <CreateBody wide />
    </DShell>
  );
}
