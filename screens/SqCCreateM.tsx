import { MShell, CreateBody } from "@/features/console/views";

// Design: design-ref/SqCCreateM.dc.html (phone, 390). Shell and content live in features/console/views.tsx.
export default function SqCCreateM(_p: { organizer?: string | null }) {
  return (
    <MShell active="Overview" mActive="Overview" title="New event" sub={`A draft you can fill with quests before going live`}>
      <CreateBody />
    </MShell>
  );
}
