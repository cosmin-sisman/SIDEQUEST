import { DShell } from "@/features/home/ui";
import { InboxLists } from "@/features/home/InboxParts";
import type { InboxData } from "@/features/home/queries";

// Design: design-ref/SqInboxD.dc.html (desktop, 1440)
export default function SqInboxD({ fan, fresh, earlier }: InboxData) {
  return (
    <DShell active="Today" title="Inbox" sub={fresh.length ? `${fresh.length} unread` : "Nothing new"} fan={fan}>
      <div className="col g10" style={{ maxWidth: "760px" }}>
        <InboxLists fresh={fresh} earlier={earlier} />
      </div>
    </DShell>
  );
}
