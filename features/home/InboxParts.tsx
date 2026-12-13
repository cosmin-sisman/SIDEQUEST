import { Ico } from "./icons";
import { Empty } from "./ui";
import { markAllRead } from "./actions";
import type { InboxData, InboxItem } from "./queries";

const KIND: Record<string, [string, string]> = {
  reward: ["i7", "#ffc83a"], review: ["i2", "#3ddc84"], live: ["i24", "#d4ff3a"], friend: ["i28", "#4cd3ff"], team: ["i28", "#4cd3ff"],
  season: ["i31", "#8c6bff"], quest: ["i32", "#ff5b3a"], system: ["i0", "#a9a3c9"],
};

function Rows({ items }: { items: InboxItem[] }) {
  return (
    <div className="card">
      {items.map((m) => {
        const [icon, bg] = KIND[m.kind] ?? KIND.quest;
        // Plain <a>: opening marks the item read on the server, so it must not be prefetched.
        return (
          <a key={m.id} className="lr" href={m.href}>
            <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: bg, color: "#100c24" }}>
              <Ico k={icon} s={22} />
            </span>
            <span className="col f1 g2">
              <span className="b">{m.title}</span>
              {m.body ? <span className="mut f13">{m.body}</span> : null}
              <span className="dim f12">{m.ago}</span>
            </span>
            {m.unread ? <span style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a", flexShrink: "0" }} /> : null}
          </a>
        );
      })}
    </div>
  );
}

/** Inbox lists (design: lab + card of .lr rows), shared by the phone and the desktop screen. */
export function InboxLists({ fresh, earlier }: Pick<InboxData, "fresh" | "earlier">) {
  if (!fresh.length && !earlier.length) return <Empty title="Your inbox is empty" text="Approvals, prizes and live moments land here." href="/quests" cta="Find a quest" />;
  return (
    <>
      <div className="rw jb">
        <span className="lab">{fresh.length ? `New, ${fresh.length}` : "All caught up"}</span>
        {fresh.length ? (
          <form action={markAllRead}>
            <button type="submit" className="sb f13 lime" style={{ background: "none", border: "0", padding: "0", cursor: "pointer", fontFamily: "inherit" }}>
              Mark all as read
            </button>
          </form>
        ) : null}
      </div>
      {fresh.length ? <Rows items={fresh} /> : null}
      {earlier.length ? (
        <>
          <span className="lab" style={{ marginTop: "10px" }}>
            Earlier
          </span>
          <Rows items={earlier} />
        </>
      ) : null}
    </>
  );
}
