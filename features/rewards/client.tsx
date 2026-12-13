"use client";

import Link from "next/link";
import { useActionState, useEffect, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { redeemReward, type RedeemState } from "@/features/rewards/actions";

function left(ms: number): string {
  if (ms <= 0) return "0 min";
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  if (m >= 2880) return `${Math.floor(m / 1440)} days`;
  if (m >= 120) return `${Math.floor(m / 60)} h ${m % 60} min`;
  if (m >= 10) return `${m} min`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** Live "time left" until `until`. Renders the server value first, then ticks every second. */
export function Countdown({ until, prefix = "", done = "Expired" }: { until: string | null; prefix?: string; done?: string }) {
  const router = useRouter();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const end = until ? new Date(until).getTime() : null;
  const over = end != null && now != null && end - now <= 0;
  useEffect(() => {
    if (over) router.refresh();
  }, [over, router]);
  if (end == null) return <>{prefix.trim() || "Held for you"}</>;
  if (now == null) return <span suppressHydrationWarning>{prefix}…</span>;
  return <span suppressHydrationWarning>{over ? done : `${prefix}${left(end - now)}`}</span>;
}

/** Re-reads the page every few seconds so the ticket flips to "collected" when the crew scans it. */
export function AutoRefresh({ every = 4000 }: { every?: number }) {
  const router = useRouter();
  useEffect(() => {
    const t = setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, every);
    return () => clearInterval(t);
  }, [router, every]);
  return null;
}

/** "Send to my phone": native share sheet where there is one, otherwise the link goes to the clipboard. */
export function ShareButton({ path, title, className, children }: { path: string; title: string; className: string; children: ReactNode }) {
  const [msg, setMsg] = useState("");
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        const url = new URL(path, window.location.origin).toString();
        try {
          if (navigator.share) await navigator.share({ title, url });
          else {
            await navigator.clipboard.writeText(url);
            setMsg("Link copied");
            setTimeout(() => setMsg(""), 2500);
          }
        } catch {
          /* closed the share sheet */
        }
      }}
    >
      {children}
      {msg || "Send to my phone"}
    </button>
  );
}

function Submit({ label, disabled }: { label: string; disabled?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="bt grow" disabled={pending || disabled} style={pending || disabled ? { opacity: 0.55 } : undefined}>
      {pending ? "Holding it for you" : label}
    </button>
  );
}

/** The buy button of /shop/item. `wrap` is the design wrapper of the button (mfoot on the phone, a row on desktop). */
export function RedeemForm({ reward, label, canBuy, reason, wrap }: { reward: string; label: string; canBuy: boolean; reason?: string | null; wrap: "mfoot" | "rw" }) {
  const [state, action] = useActionState<RedeemState, FormData>(redeemReward, null);
  const note = state?.error ?? reason ?? null;
  return (
    <form action={action} className={wrap === "mfoot" ? "mfoot colf" : "col g10"}>
      <input type="hidden" name="reward" value={reward} />
      {note ? (
        <span className="f13 sb coral" role="status">
          {note}
          {state?.short ? ` You need ${state.short.toLocaleString("en-US")} more.` : ""}{" "}
          {!canBuy || state?.short ? (
            <Link className="u lime" href="/quests">
              Earn more with quests
            </Link>
          ) : null}
        </span>
      ) : null}
      <div className="rw">
        <Submit label={label} disabled={!canBuy} />
      </div>
    </form>
  );
}
