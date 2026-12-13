import Link from "next/link";
import type { ReactNode } from "react";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { Countdown } from "@/features/rewards/client";
import { clock, dateLabel, type BadgesData, type Header, type HistoryData, type LevelsData, type PrizeData, type ShopItem, type ShopItemData, type TicketView, type WalletData } from "@/features/rewards/queries";

const S = { fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
export const Ico = ({ d, size = 20, stroke, children }: { d?: string; size?: number; stroke?: string; children?: ReactNode }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...S} stroke={stroke ?? "currentColor"}>
    {d ? <path d={d} /> : null}
    {children}
  </svg>
);
export const P = {
  back: "M15 5l-7 7 7 7",
  qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  check: "M5 12.5l4.5 4.5L19 7.5",
  box: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
  wallet: "M3 7h16v12H3zM3 7l12-3v3M15 13h3",
  flame: "M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z",
  star: "M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z",
  gift: "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.500S14 7 12 7z",
  cup: "M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  pin: "M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.900-7 11-7 11z",
  send: "M21 3L3 10l7 3 3 7zM10 13l5-5",
  up: "M12 19V5M6 11l6-6 6 6",
};
export const Medal = ({ size = 22 }: { size?: number }) => (
  <Ico size={size}>
    <circle cx="12" cy="15" r="5" />
    <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
  </Ico>
);
export const Clock = ({ size = 20 }: { size?: number }) => (
  <Ico size={size}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Ico>
);

/** Desktop top bar of the fan app, with the fan's own streak and balance. */
export function DTop({ head, title, sub, back }: { head: Header; title: string; sub?: string; back?: string }) {
  return (
    <header className="dtop">
      {back ? (
        <Link className="ib" href={back} aria-label="Back">
          <Ico d={P.back} />
        </Link>
      ) : null}
      <div className="col f1">
        <h1 className="dsp f32">{title}</h1>
        {sub ? <span className="mut f14">{sub}</span> : null}
      </div>
      <Link className="dsearch" href="/search">
        <Ico size={18}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </Ico>
        Search quests, places, friends
      </Link>
      <Link className="cp lg sur" href="/streak">
        <Ico d={P.flame} size={16} stroke="#d4ff3a" />
        {head.streak}
      </Link>
      <Link className="cp lg sur mono" href="/shop">
        <span className="lime">{fmt(head.points)}</span>
        {" pts"}
      </Link>
      <Link className="ib line" href="/inbox" aria-label="Inbox">
        <Ico d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
      </Link>
    </header>
  );
}

/** Segmented control as links (filters live in the URL). */
export function Seg({ items, full }: { items: { label: string; href: string; on: boolean }[]; full?: boolean }) {
  return (
    <div className={"sg" + (full ? " full" : "")}>
      {items.map((i) => (
        <span key={i.href} className={i.on ? "on" : ""} style={{ padding: 0 }}>
          <Link href={i.href} scroll={false} style={{ display: "block", padding: "8px 16px", color: "inherit" }}>
            {i.label}
          </Link>
        </span>
      ))}
    </div>
  );
}

export function PointsCard({ points, big }: { points: number; big?: boolean }) {
  return (
    <div className="card lime rw g16" style={{ padding: "18px" }}>
      <span className="col f1 g2">
        <span className="f13 sb">Points to spend</span>
        <span className={"mono " + (big ? "f56" : "f44")} style={{ lineHeight: "1" }}>
          {fmt(points)}
        </span>
      </span>
      <span className="col ae g8">
        <Link className="bt dark sm" href="/shop">
          Open the shop
        </Link>
        <Link className="f13 sb u" href="/history">
          History
        </Link>
      </span>
    </div>
  );
}

const where = (t: { place: string | null; brand: string | null }) => t.place ?? (t.brand ? `the ${t.brand} stand` : "any stand");

export function TicketCard({ t, h }: { t: TicketView; h: number }) {
  const soon = t.expiresAt ? new Date(t.expiresAt).getTime() - Date.now() < 3600000 : false;
  return (
    <Link className="card hid col" href={`/rewards/ticket?id=${t.id}`} style={t.status === "held" ? undefined : { opacity: 0.72 }}>
      <div className="ph" style={{ height: `${h}px`, borderRadius: "0" }}>
        <img src={media(t.img)} alt="" style={{ objectPosition: "center" }} />
        <span className={"cp " + (t.status === "held" ? (soon ? "busy" : "ok") : "")} style={{ position: "absolute", left: "12px", top: "12px", background: "rgba(16,12,36,.78)" }}>
          {t.status === "held" ? (
            <Countdown until={t.expiresAt} prefix="Held for you for " />
          ) : t.status === "redeemed" ? (
            `Collected ${t.redeemedAt ? dateLabel(t.redeemedAt) : ""}`
          ) : t.status === "expired" ? (
            `Expired ${t.expiresAt ? dateLabel(t.expiresAt) : ""}`
          ) : (
            "Cancelled"
          )}
        </span>
      </div>
      <span className="rw g12" style={{ padding: "14px 16px" }}>
        <span className="col f1">
          <span className="dsp f20">{t.name}</span>
          <span className="mut f13">{t.status === "redeemed" && t.stand ? t.stand : (t.place ?? t.brand ?? "Any stand")}</span>
        </span>
        {t.status === "held" ? (
          <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
            <Ico d={P.qr} />
          </span>
        ) : null}
      </span>
    </Link>
  );
}

export function TicketsEmpty({ tab }: { tab: string }) {
  return (
    <div className="card dash col g8" style={{ padding: "18px", borderRadius: "20px" }}>
      <span className="b">{tab === "used" ? "Nothing collected yet" : tab === "expired" ? "Nothing expired" : "No prizes waiting"}</span>
      <span className="mut f13">
        {tab === "prizes" ? "Finish a quest with a prize, or spend points in the shop. Your ticket shows up here." : "Tickets you used or missed are kept here."}
      </span>
      {tab === "prizes" ? (
        <span className="rw g8">
          <Link className="bt sm" href="/quests">
            Find a quest
          </Link>
          <Link className="bt sec sm" href="/shop">
            Open the shop
          </Link>
        </span>
      ) : null}
    </div>
  );
}

export function AlmostCard({ a }: { a: WalletData["almost"][number] }) {
  return (
    <Link className="card dash rw g12" href={a.href} style={{ padding: "12px", borderRadius: "20px" }}>
      <img className="th" src={media(a.img)} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
      <span className="col f1">
        <span className="b">{a.name}</span>
        <span className="mut f13">{a.sub}</span>
      </span>
      <Ico d={P.lock} size={18} stroke="#6f6a94" />
    </Link>
  );
}

export const walletTabs = (d: WalletData) => [
  { label: "Prizes", href: "/rewards", on: d.tab === "prizes" },
  { label: "Used", href: "/rewards?tab=used", on: d.tab === "used" },
  { label: "Expired", href: "/rewards?tab=expired", on: d.tab === "expired" },
];

/* ---------- prize ticket ---------- */

export function prizeCopy(t: TicketView) {
  const at = where(t);
  if (t.status === "redeemed") {
    return { chip: "Collected", chipClass: "cp ok", title: "Collected. Enjoy it", line: `Scanned${t.redeemedAt ? ` at ${clock(t.redeemedAt)}, ${dateLabel(t.redeemedAt)}` : ""}${t.stand ? `, ${t.stand}` : ""}.`, at };
  }
  if (t.status === "expired" || t.status === "cancelled") {
    return { chip: t.status === "expired" ? "Expired" : "Cancelled", chipClass: "cp", title: "This ticket is no longer valid", line: t.source === "shop" ? "It went back to the shop and your points came back." : "The hold ran out and the prize went back to the drop.", at };
  }
  return { chip: "", chipClass: "cp busy", title: `Pick it up at ${at}`, line: `Show the code at ${at}.${t.expiresAt ? ` Held for you until ${clock(t.expiresAt)}, ${dateLabel(t.expiresAt)}.` : ""}`, at };
}

export function PrizeChip({ t }: { t: TicketView }) {
  const c = prizeCopy(t);
  return <span className={c.chipClass}>{t.status === "held" ? <Countdown until={t.expiresAt} prefix="Held for " /> : c.chip}</span>;
}

/** The ticket. Image and QR sizes follow the viewport height so the whole ticket fits on one screen. */
export function TicketStub({ d, imgH, qr, big }: { d: PrizeData; imgH: string; qr: number; big?: boolean }) {
  const t = d.ticket!;
  const c = prizeCopy(t);
  const live = t.status === "held";
  const side = `clamp(132px, 26dvh, ${qr}px)`;
  return (
    <div className="tk">
      <div className="ph" style={{ height: imgH, borderRadius: "0" }}>
        <img src={media(t.img)} alt="" style={{ objectPosition: "center" }} />
        {t.brand ? (
          <span className="cp coral dsp f16" style={{ position: "absolute", left: "14px", top: "14px" }}>
            {t.brand}
          </span>
        ) : null}
      </div>
      <div style={{ padding: "18px 22px 6px" }}>
        <h1 className={"dsp " + (big ? "f32" : "f28")}>{t.name}</h1>
      </div>
      <div className="rel" style={{ margin: "12px 0" }}>
        <span className="notch" style={{ left: "-13px" }} />
        <span className="notch" style={{ right: "-13px" }} />
        <div className="dotl" style={{ margin: "0 22px" }} />
      </div>
      <div className="col ac g10" style={{ padding: "6px 22px 22px" }}>
        <img src={d.qrFile} alt={`QR code ${t.code}`} width={qr} height={qr} style={{ width: side, height: side, opacity: live ? 1 : 0.22 }} />
        <span className="mono f24" style={live ? undefined : { textDecoration: "line-through", opacity: 0.6 }}>
          {t.code}
        </span>
        <span className="f13 sb tc" style={{ opacity: ".7" }}>
          {c.line}
        </span>
      </div>
    </div>
  );
}

export function PrizeEmpty() {
  return (
    <div className="card dash col g10" style={{ padding: "22px", borderRadius: "24px" }}>
      <span className="dsp f24">No prize is held for you right now</span>
      <span className="mut f14">Finish a quest that ends with a prize, or spend points in the shop. The ticket with your code shows up here.</span>
      <span className="rw g8">
        <Link className="bt sm" href="/quests">
          Find a quest
        </Link>
        <Link className="bt sec sm" href="/shop">
          Open the shop
        </Link>
      </span>
    </div>
  );
}

/* ---------- shop ---------- */

export function ShopChips({ cats, active }: { cats: { label: string; slug: string }[]; active: string }) {
  return (
    <div className="rw g8" style={{ overflowX: "auto", scrollbarWidth: "none" }}>
      <Link className={"cp lg " + (active ? "sur" : "on")} href="/shop" scroll={false}>
        All
      </Link>
      {cats.map((c) => (
        <Link key={c.slug} className={"cp lg " + (active === c.slug ? "on" : "sur")} href={`/shop?cat=${c.slug}`} scroll={false}>
          {c.label}
        </Link>
      ))}
    </div>
  );
}

export function ShopCard({ item, h, row }: { item: ShopItem; h: number; row?: boolean }) {
  return (
    <Link className="card hid col" href={`/shop/item?id=${encodeURIComponent(item.id)}`} style={{ borderRadius: "20px", opacity: item.left === 0 ? 0.6 : 1 }}>
      <div className="ph" style={{ height: `${h}px`, borderRadius: "0" }}>
        <img src={media(item.img)} alt="" style={{ objectPosition: "center" }} />
        {item.locked ? (
          <span className="cp glass" style={{ position: "absolute", left: "10px", top: "10px" }}>
            <Ico d={P.lock} size={13} />
            {item.level} level
          </span>
        ) : null}
      </div>
      <span className="col g6" style={{ padding: "12px 14px 14px" }}>
        <span className="b">{item.name}</span>
        <span className={row ? "rw jb" : "col g2"}>
          <span className={"mono f15 nw " + (item.affordable && !item.locked ? "lime" : "mut")}>{fmt(item.cost)} pts</span>
          <span className="mut f12">{item.note}</span>
        </span>
      </span>
    </Link>
  );
}

export function ShopEmpty() {
  return (
    <div className="card dash col g8" style={{ padding: "18px", borderRadius: "20px" }}>
      <span className="b">Nothing in the shop right now</span>
      <span className="mut f13">New items land during the event. Keep your points, they do not expire.</span>
    </div>
  );
}

export function itemBlocker(d: ShopItemData): string | null {
  if (!d.live) return "This item is not available right now.";
  if (d.item.left === 0) return "Sold out.";
  if (d.item.locked) return `You need ${d.item.level} level for this one.`;
  if (d.short > 0) return `You need ${fmt(d.short)} more points.`;
  return null;
}

export function ItemInfo({ d, big }: { d: ShopItemData; big?: boolean }) {
  const { item } = d;
  return (
    <div className="col g14">
      <div className="col g6">
        <span className="mut f14">{[item.category, item.brand ? `by ${item.brand}` : null].filter(Boolean).join(", ")}</span>
        <h1 className={"dsp " + (big ? "f48" : "f32")}>{item.name}</h1>
        {item.description ? <p className="mut f16">{item.description}</p> : null}
      </div>
      <div className="rw g10">
        <span className="cp lg lime mono">{fmt(item.cost)} pts</span>
        <span className="cp lg">
          <Ico d={P.box} size={15} />
          {item.note}
        </span>
        {item.locked ? (
          <span className="cp lg">
            <Ico d={P.lock} size={15} />
            {item.level} level
          </span>
        ) : null}
      </div>
      <div className="card">
        <div className="lr">
          <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
            <Ico>
              <path d={P.pin} />
              <circle cx="12" cy="10" r="2.5" />
            </Ico>
          </span>
          <span className="col f1">
            <span className="b">{d.place ? `Pick up at ${d.place}` : "Pick up at any stand"}</span>
            <span className="mut f13">At {d.eventName}. A crew member scans your ticket.</span>
          </span>
        </div>
        <div className="lr">
          <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
            <Clock />
          </span>
          <span className="col f1">
            <span className="b">{d.hold ? `Held for you for ${d.hold}` : "Held for you until you pick it up"}</span>
            <span className="mut f13">Not picked up by then? The points come back.</span>
          </span>
        </div>
      </div>
      <div className="card" style={{ padding: "16px" }}>
        <div className="rw jb f14">
          <span className="mut">You have</span>
          <span className="mono">{fmt(d.points)} pts</span>
        </div>
        <div className="rw jb f14" style={{ marginTop: "8px" }}>
          <span className="mut">This costs</span>
          <span className="mono coral">-{fmt(item.cost)} pts</span>
        </div>
        <div className="hr" style={{ margin: "12px 0" }} />
        <div className="rw jb">
          <span className="b">{d.after >= 0 ? "Left after" : "Still missing"}</span>
          <span className={"mono f17 " + (d.after >= 0 ? "lime" : "coral")}>{fmt(Math.abs(d.after))} pts</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- levels ---------- */

export function LevelHero({ d, big }: { d: Header; big?: boolean }) {
  const l = d.level;
  return (
    <div className="card vio col g12" style={{ padding: "20px", position: "relative", overflow: "hidden" }}>
      <span className="it" style={{ position: "absolute", right: "18px", top: "18px", width: "60px", height: "60px", borderRadius: "99px", background: "#100c24" }}>
        <Ico d={P.star} size={30} stroke="#d4ff3a" />
      </span>
      <span className="f13 sb">Your level</span>
      <span className={"dsp " + (big ? "f72" : "f56")}>{l.name}</span>
      <div className="rw jb f14 sb">
        <span className="mono">{fmt(d.xp)} XP</span>
        <span>{l.next ? `${fmt(l.toNext)} XP to ${l.next}` : "Top level reached"}</span>
      </div>
      <div className="pb" style={{ height: "10px", background: "rgba(16,12,36,.16)" }}>
        <i style={{ width: `${Math.round(l.progress * 100)}%`, background: "#100c24" }} />
      </div>
    </div>
  );
}

export function LevelCard({ l }: { l: LevelsData["ladder"][number] }) {
  const locked = l.state === "locked";
  return (
    <div className={"card col g12" + (l.state === "here" ? " sel" : "")} style={{ padding: "16px" }}>
      <div className="rw g12">
        <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: l.medal, color: "#100c24" }}>
          <Medal />
        </span>
        <span className="col f1">
          <span className="dsp f22">{l.name}</span>
          <span className="mut f13">from {fmt(l.min)} XP</span>
        </span>
        {l.state === "reached" ? (
          <span className="cp sm ok">
            <Ico d={P.check} size={12} />
            Reached
          </span>
        ) : l.state === "here" ? (
          <span className="cp sm lime">You are here</span>
        ) : (
          <span className="mono f13 mut">{fmt(l.min)} XP</span>
        )}
      </div>
      <div className="col g6">
        {l.perks.map((p) => (
          <span key={p} className={"rw g8 f14" + (locked ? " mut" : "")}>
            <Ico d={locked ? P.lock : P.check} size={14} stroke={locked ? "#6f6a94" : "#d4ff3a"} />
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}

export const LevelNote = () => (
  <div className="rw g10 f13 mut as">
    <Ico size={15}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7.500v.5" />
    </Ico>
    <span className="f1">Total XP sets your level and never resets. Season XP is separate and starts from zero every three months.</span>
  </div>
);

/* ---------- badges ---------- */

const BADGE_ICONS: Record<string, ReactNode> = {
  flame: <path d={P.flame} />,
  streak: <path d={P.flame} />,
  chain: (
    <>
      <circle cx="6" cy="18" r="2.500" />
      <circle cx="18" cy="6" r="2.500" />
      <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </>
  ),
  friends: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
    </>
  ),
  snow: <path d="M12 2v20M4 7l16 10M20 7L4 17M9 4l3 2 3-2M9 20l3-2 3 2" />,
  leaf: <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10" />,
  crown: <path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z" />,
  stage: <path d="M3 18h18M5 18V9l7-4 7 4v9M9 18v-5h6v5" />,
  star: <path d={P.star} />,
  gift: <path d={P.gift} />,
  cup: <path d={P.cup} />,
  trophy: <path d={P.cup} />,
  pin: (
    <>
      <path d={P.pin} />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
};
const MEDAL_ICON = (
  <>
    <circle cx="12" cy="15" r="5" />
    <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
  </>
);
const ALIAS: Record<string, string> = { link: "chain", ear: "music", users: "friends", people: "friends" };
const EXTRA: Record<string, ReactNode> = {
  brush: <path d="M4 20c0-2.500 1.500-4 3.500-4S11 17.500 11 19.500 9 22 4 20zM10 16l9-11a1.800 1.800 0 0 1 2.800 2.200L12.500 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" />
    </>
  ),
};
export const BadgeIcon = ({ name, size }: { name: string; size: number }) => {
  const k = name.toLowerCase();
  return <Ico size={size}>{BADGE_ICONS[ALIAS[k] ?? k] ?? EXTRA[k] ?? MEDAL_ICON}</Ico>;
};

export function BadgeTile({ b, big }: { b: BadgesData["list"][number]; big?: boolean }) {
  const s = big ? "72px" : "56px";
  return (
    <div className="card col ac g8 tc" style={{ padding: big ? "20px 8px" : "14px 8px", borderRadius: "20px", opacity: b.earned ? undefined : ".5" }}>
      <span className="it" style={{ width: s, height: s, borderRadius: "99px", background: b.earned ? b.colour : "#262050", color: b.earned ? "#100c24" : "#a9a3c9" }}>
        <BadgeIcon name={b.icon} size={big ? 32 : 26} />
      </span>
      <span className="b f14">{b.name}</span>
      <span className="mut f12">{b.earned && b.earnedAt ? `Earned ${dateLabel(b.earnedAt)}` : b.description}</span>
    </div>
  );
}

export function BadgeLatest({ d }: { d: BadgesData }) {
  const b = d.latest;
  return (
    <div className="card lime rw g14" style={{ padding: "16px" }}>
      <span className="it" style={{ width: "56px", height: "56px", borderRadius: "99px", background: "#100c24", color: b?.colour ?? "#d99a6c" }}>
        <BadgeIcon name={b?.icon ?? "medal"} size={28} />
      </span>
      <span className="col f1">
        <span className="f13 sb">{b ? d.latestLabel : "No badge yet"}</span>
        <span className="dsp f22">{b ? b.name : "Your first badge is one quest away"}</span>
        <span className="f13 sb">{b ? b.description : "Badges are earned by playing, never bought."}</span>
      </span>
    </div>
  );
}

/* ---------- history ---------- */

export const historyTabs = (d: HistoryData) =>
  [
    ["All", "all"],
    ["Points", "points"],
    ["XP", "xp"],
    ["Prizes", "prizes"],
  ].map(([label, f]) => ({ label, href: f === "all" ? "/history" : `/history?f=${f}`, on: d.filter === f }));

const rowIcon = (sub: string) => (sub === "Shop" ? P.gift : sub === "Refund" ? P.receipt : sub === "Quest" || sub === "Quest prize" ? P.cup : sub === "Step" ? P.check : P.star);

export function HistoryGroups({ d }: { d: HistoryData }) {
  if (!d.groups.length) {
    return (
      <div className="card dash col g8" style={{ padding: "18px", borderRadius: "20px" }}>
        <span className="b">Nothing here yet</span>
        <span className="mut f13">Every XP and every point you earn or spend is listed here, with the quest behind it.</span>
        <span className="rw">
          <Link className="bt sm" href="/quests">
            Find a quest
          </Link>
        </span>
      </div>
    );
  }
  return (
    <>
      {d.groups.map((g) => (
        <div key={g.label} className="col g10">
          <span className="lab" style={{ marginTop: "6px" }}>
            {g.label}
          </span>
          <div className="card">
            {g.rows.map((r) => (
              <div key={r.key} className="lr">
                <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                  <Ico d={rowIcon(r.sub)} />
                </span>
                <span className="col f1">
                  <span className="b">{r.title}</span>
                  <span className="mut f13">{[r.sub, clock(r.at)].filter(Boolean).join(", ")}</span>
                </span>
                <span className="col ae">
                  {r.note ? (
                    <span className="mono f14 mut">{r.note}</span>
                  ) : (
                    <>
                      <span className={"mono f14 " + (r.points < 0 ? "coral" : "lime")}>{r.points ? `${r.points > 0 ? "+" : ""}${fmt(r.points)}` : ""}</span>
                      <span className="mono f12 mut">{r.xp ? `${r.xp > 0 ? "+" : ""}${fmt(r.xp)} XP` : ""}</span>
                    </>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

export function HistoryChart({ d }: { d: HistoryData }) {
  const max = Math.max(1, ...d.weeks.map((w) => w.xp));
  return (
    <div className="card" style={{ padding: "16px" }}>
      <div className="rw jb">
        <span className="col">
          <span className="mut f13">Earned this month</span>
          <span className="mono f28">
            {`${fmt(d.monthXp)} `}
            <span className="f14 mut">XP</span>
          </span>
        </span>
        {d.trend ? (
          <span className={"cp " + (d.trend.pct >= 0 ? "ok" : "busy")}>
            <Ico d={d.trend.pct >= 0 ? P.up : "M12 5v14M6 13l6 6 6-6"} size={12} />
            {Math.abs(d.trend.pct)}% on {d.trend.on}
          </span>
        ) : null}
      </div>
      <div style={{ marginTop: "10px" }}>
        <svg role="img" aria-label="XP earned per week" viewBox="0 0 320 110" style={{ width: "100%", height: "auto", maxHeight: "18dvh" }}>
          {d.weeks.map((w, i) => {
            const h = Math.max(4, Math.round((w.xp / max) * 82));
            return (
              <g key={w.label}>
                <rect x={11.2 + i * 64} y={88 - h} width="41.6" height={h} rx="6" fill={i === d.weeks.length - 1 ? "#d4ff3a" : "#8c6bff"} />
                <text x={32 + i * 64} y="105" textAnchor="middle" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">
                  {w.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="rw jb f13 mut" style={{ marginTop: "8px" }}>
        <span>
          Total <span className="mono">{fmt(d.xp)} XP</span>
        </span>
        <span>
          <span className="mono lime">+{fmt(d.earnedPoints)}</span> / <span className="mono coral">-{fmt(d.spentPoints)}</span> pts
        </span>
      </div>
    </div>
  );
}
