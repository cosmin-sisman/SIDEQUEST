"use client";
import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "@/lib/supabase/browser";
import type { WallItem } from "./queries";

function ago(iso: string, now: number): string {
  const s = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
  if (s < 5) return "now";
  if (s < 60) return `${s} s`;
  if (s < 3600) return `${Math.floor(s / 60)} min`;
  if (s < 86400) return `${Math.floor(s / 3600)} h`;
  return `${Math.floor(s / 86400)} d`;
}

/** The feed column of the wall: server-rendered items, new rows arrive through Supabase realtime. */
export function LiveFeed({ initial, eventId, big = false, max = 6 }: { initial: WallItem[]; eventId: string | null; big?: boolean; max?: number }) {
  const router = useRouter();
  const uid = useId();
  const [fresh, setFresh] = useState<WallItem[]>([]);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const tick = setInterval(() => setNow(Date.now()), 5000);
    const refresh = setInterval(() => router.refresh(), 20000);
    const sb = browserClient();
    const channel = sb
      .channel(`wall-feed-${uid}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "feed" }, (payload) => {
        const row = payload.new as WallItem & { event_id?: string | null };
        if (eventId && row.event_id && row.event_id !== eventId) return;
        setFresh((list) => [row, ...list.filter((x) => x.id !== row.id)].slice(0, 30));
        setNow(Date.now());
      })
      .subscribe();
    return () => {
      clearInterval(tick);
      clearInterval(refresh);
      sb.removeChannel(channel);
    };
  }, [router, uid, eventId]);

  const seen = new Set<number>();
  const items = [...fresh, ...initial]
    .filter((x) => (seen.has(x.id) ? false : (seen.add(x.id), true)))
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, max);

  if (!items.length) return <p className="mut f15" style={{ padding: "14px 0" }}>Nothing yet. The first finished quest lands here.</p>;
  const av = big ? 48 : 36;
  return (
    <>
      {items.map((x, i) => (
        <div key={x.id} className="rw g12" style={{ padding: big ? "min(14px, 1.4vh) 0" : "10px 0", borderTop: i ? "1px solid #3a3368" : undefined }}>
          <span className="av" aria-hidden="true" style={{ width: av, height: av, background: x.colour || "#4cd3ff", fontSize: big ? 20 : 15, flexShrink: 0 }}>
            {(x.first_name || "S").slice(0, 1).toUpperCase()}
          </span>
          <span className={big ? "f1 f20" : "f1 f15"} style={{ minWidth: 0 }}>
            <span className="b">{x.first_name || "Someone"}</span>
            {` ${x.text}`}
          </span>
          <span className="mono f14 mut" suppressHydrationWarning style={{ whiteSpace: "nowrap" }}>
            {now ? ago(x.created_at, now) : ""}
          </span>
        </div>
      ))}
    </>
  );
}

/** mm:ss until `to`; refreshes the page when it reaches zero. */
export function Countdown({ to }: { to: string }) {
  const router = useRouter();
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const run = () => {
      const s = Math.max(0, Math.round((new Date(to).getTime() - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) router.refresh();
    };
    run();
    const t = setInterval(run, 1000);
    return () => clearInterval(t);
  }, [to, router]);
  if (left === null) return <span suppressHydrationWarning>--:--</span>;
  const h = Math.floor(left / 3600);
  const m = Math.floor((left % 3600) / 60);
  const s = left % 60;
  return <span suppressHydrationWarning>{`${h ? `${h}:` : ""}${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`}</span>;
}
