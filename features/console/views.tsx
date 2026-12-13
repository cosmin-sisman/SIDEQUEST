import Link from "next/link";
import type { ReactNode } from "react";
import { media } from "@/lib/media";
import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";
import { ConsoleTabBar } from "@/components/shell/ConsoleTabBar";
import { safeEvent, type EventCard, type OverviewData, type LiveData, type QuestsData, type InventoryData, type ModerationData, type PushData, type ReviewItem } from "./queries";
import * as act from "./actions";
import { AutoRefresh, SignInForm, StateForm, Submit } from "./client";

const nobr = { border: 0 } as const;
const STATUS: Record<string, string> = { live: "ok", paused: "busy", pending: "sun", draft: "sur", ended: "line", full: "bad", busy: "busy", free: "ok", passed: "ok", rejected: "bad", review: "sun" };
const Pill = ({ v }: { v: string | null }) => <span className={"cp sm " + (STATUS[v ?? ""] ?? "sur")}>{v === "pending" ? "in review" : v ?? "none"}</span>;
const Empty = ({ children }: { children: ReactNode }) => (
  <div className="card dash col g6" style={{ padding: "22px", alignItems: "center", textAlign: "center" }}>
    <span className="mut f14">{children}</span>
  </div>
);
/** A one-button form that posts hidden fields to a server action. */
function Act({ action, f, children, cls = "bt xs sec", label }: { action: (fd: FormData) => Promise<void>; f: Record<string, string>; children: ReactNode; cls?: string; label?: string }) {
  return (
    <form action={action} style={{ display: "inline-flex" }}>
      {Object.entries(f).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <button type="submit" className={cls} style={nobr} aria-label={label}>
        {children}
      </button>
    </form>
  );
}
const Field = ({ label, children, cls = "inp md" }: { label: string; children: ReactNode; cls?: string }) => (
  <label className="fld">
    <span className="lab">{label}</span>
    <div className={cls}>{children}</div>
  </label>
);

// ---------- shells: the frame is exactly one viewport tall, only the content pane scrolls ----------
type ShellProps = { active: string; mActive?: string; title: string; sub?: string; actions?: ReactNode; tabs?: ReactNode; children: ReactNode };

export function DShell({ active, title, sub, actions, tabs, children }: ShellProps) {
  return (
    <div className="sqa sqd" style={{ width: "100%", height: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "0", height: "100dvh" }}>
        <ConsoleSidebar active={active} />
        <div className="col" style={{ minWidth: "0", minHeight: "0", height: "100dvh" }}>
          <header className="ctop" style={{ flexShrink: 0 }}>
            <div className="col f1">
              <h1 className="dsp f26">{title}</h1>
              {sub ? <span className="mut f13">{sub}</span> : null}
            </div>
            {actions}
          </header>
          {tabs ? <div className="ctabs" style={{ flexShrink: 0 }}>{tabs}</div> : null}
          <div className="ccont col g20" style={{ flex: 1, minHeight: "0", overflowY: "auto", paddingBottom: "24px" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

export async function MShell({ mActive, title, sub, actions, tabs, children }: ShellProps) {
  const event = await safeEvent();
  return (
    <div className="sqa sqm col" style={{ width: "390px", height: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea" }}>
      <div className="cmtop" style={{ flexShrink: 0 }}>
        <Link href="/console/events" aria-label="Events" style={{ display: "flex" }}>
          <img className="th" src={media(event?.img)} alt="" style={{ width: "36px", height: "36px", borderRadius: "11px", objectPosition: "center 80%", background: "#262050" }} />
        </Link>
        <div className="col f1">
          <span className="dsp f20 el">{title}</span>
          {sub ? <span className="mut f12 el">{sub}</span> : null}
        </div>
        {actions}
        <form action={act.signOut}>
          <button type="submit" className="ib sm line" aria-label="Sign out" style={nobr}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" />
            </svg>
          </button>
        </form>
      </div>
      <div className="ctabs" style={{ padding: "0 16px", gap: "20px", overflowX: "auto", flexShrink: 0 }}>
        {tabs ?? (
          <>
            {[["/console/events", "Events"], ["/console/rewards", "Rewards"], ["/console/season", "Seasons"], ["/console/places", "Places"], ["/console/push", "Push"], ["/console/fraud", "Fraud"], ["/console/partners", "Partners"], ["/console/analytics", "Analytics"], ["/console/fans", "Fans"], ["/console/team", "Team"], ["/console/integrations", "Integrations"]].map(([href, label]) => (
              <Link key={href} href={href} className={"ctab" + (label === title || (label === "Rewards" && title === "Inventory") ? " on" : "")} style={{ whiteSpace: "nowrap" }}>
                {label}
              </Link>
            ))}
          </>
        )}
      </div>
      <div className="col g16" style={{ padding: "16px 16px 112px", flex: 1, minHeight: "0", overflowY: "auto" }}>{children}</div>
      <ConsoleTabBar active={mActive} />
    </div>
  );
}

type V<T> = T & { wide?: boolean };
const Plus = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

// ---------- sign in ----------
export function SignInBody({ demo }: { demo: { emails: string[]; password: string } | null }) {
  return (
    <>
      <div className="col g8">
        <h1 className="dsp f44" style={{ fontSize: "clamp(28px, 5vh, 44px)" }}>Sign in to the console</h1>
        <p className="mut f16">Use your work email and password.</p>
      </div>
      <SignInForm action={act.signIn} demo={demo} />
    </>
  );
}

// ---------- events ----------
export function EventsBody({ events, wide }: V<{ events: EventCard[] }>) {
  if (!events.length) return <Empty>No events yet. Create the first one.</Empty>;
  return (
    <div className={"gr " + (wide ? "c3" : "")} style={{ gap: "16px" }}>
      {events.map((e) => (
        <div key={e.id} className={"card col" + (e.selected ? " sel" : "")} style={{ overflow: "hidden" }}>
          <div className="ph" style={{ borderRadius: "0", height: wide ? "clamp(96px, 16vh, 150px)" : "120px" }}>
            <img src={media(e.img)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div className="scr" />
            <div className="abs rw g8" style={{ left: "14px", top: "12px" }}>
              <Pill v={e.status} />
              {e.selected ? <span className="cp sm lime">Open now</span> : null}
            </div>
          </div>
          <div className="col g10" style={{ padding: "14px 16px 16px" }}>
            <div className="col">
              <span className="dsp f20 el">{e.name}</span>
              <span className="mut f13 el">{[e.dates, e.venue, e.city].filter(Boolean).join(" · ")}</span>
            </div>
            <div className="rw g8 wr">
              <span className="cp sm sur">{e.quests} quests</span>
              <span className="cp sm sur">{e.fans} fans playing</span>
              {e.kind ? <span className="cp sm sur">{e.kind}</span> : null}
            </div>
            <div className="rw g8 wr">
              <Act action={act.openEvent} f={{ id: e.id }} cls="bt sm">Open</Act>
              {e.status !== "live" ? <Act action={act.setEventStatus} f={{ id: e.id, status: "live" }} cls="bt sm sec">Go live</Act> : null}
              {e.status === "live" ? <Act action={act.setEventStatus} f={{ id: e.id, status: "ended" }} cls="bt sm dline">End event</Act> : null}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CreateBody({ wide }: { wide?: boolean }) {
  return (
    <StateForm action={act.createEvent} className="card p col g14" style={{ maxWidth: "760px", padding: "20px" }}>
      <div className={"gr " + (wide ? "c2" : "")} style={{ gap: "14px" }}>
        <Field label="Event name"><input className="f1" name="name" placeholder="Name of the event" required minLength={3} /></Field>
        <Field label="Kind">
          <select className="f1" name="kind" defaultValue="festival">
            {["festival", "concert", "conference", "sports", "city"].map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
        </Field>
        <Field label="City"><input className="f1" name="city" placeholder="City" /></Field>
        <Field label="Venue"><input className="f1" name="venue" placeholder="Venue" /></Field>
        <Field label="Starts"><input className="f1" name="starts_at" type="datetime-local" /></Field>
        <Field label="Ends"><input className="f1" name="ends_at" type="datetime-local" /></Field>
      </div>
      <Field label="Description" cls="inp area"><textarea className="f1" name="description" rows={3} placeholder="What fans will find there" style={{ resize: "none" }} /></Field>
      <div className="rw g10">
        <Submit pending="Creating">Create draft event</Submit>
        <Link className="bt md sec" href="/console/events">Cancel</Link>
      </div>
    </StateForm>
  );
}

// ---------- overview ----------
function Bars({ data, colour }: { data: { label: string; n: number }[]; colour: string }) {
  const max = Math.max(1, ...data.map((d) => d.n));
  return (
    <div className="rw g8" style={{ alignItems: "flex-end", flex: 1, minHeight: "90px" }}>
      {data.map((d, i) => (
        <div key={i} className="col g6 f1" style={{ alignItems: "center", height: "100%", justifyContent: "flex-end" }}>
          <span className="mono f12 mut">{d.n || ""}</span>
          <span style={{ width: "100%", height: `${Math.max(3, (d.n / max) * 100)}%`, maxHeight: "calc(100% - 40px)", minHeight: "3px", background: d.n ? colour : "#262050", borderRadius: "6px", display: "block" }} />
          <span className="mut f12">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function LineChart({ today, prev }: { today: { label: string; n: number }[]; prev: { label: string; n: number }[] }) {
  const max = Math.max(1, ...today.map((d) => d.n), ...prev.map((d) => d.n));
  const x = (i: number) => 38 + (i * 722) / Math.max(1, today.length - 1);
  const y = (n: number) => 224 - (n / max) * 214;
  const line = (s: { n: number }[]) => s.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(d.n).toFixed(1)}`).join(" ");
  const fmt = (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(Math.round(v)));
  const last = today.length - 1;
  return (
    <svg role="img" aria-label="Line chart" viewBox="0 0 760 250" style={{ width: "100%", flex: 1, minHeight: "140px" }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <line x1="38" y1={10 + i * 53.5} x2="760" y2={10 + i * 53.5} stroke="#3a3368" strokeWidth="1" strokeDasharray="3 5" />
          <text x="30" y={14 + i * 53.5} textAnchor="end" fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{fmt(max * (1 - i / 4))}</text>
        </g>
      ))}
      <path d={`${line(today)} L760 224 L38 224 Z`} fill="#d4ff3a" opacity="0.13" />
      <path d={line(today)} fill="none" stroke="#d4ff3a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(last)} cy={y(today[last]?.n ?? 0)} r="4.5" fill="#d4ff3a" stroke="#1b1638" strokeWidth="2" />
      <path d={line(prev)} fill="none" stroke="#8c6bff" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(prev.length - 1)} cy={y(prev[prev.length - 1]?.n ?? 0)} r="4.5" fill="#8c6bff" stroke="#1b1638" strokeWidth="2" />
      {today.map((d, i) => (i % 2 === 0 || i === last ? (
        <text key={i} x={x(i)} y="244" textAnchor={i === 0 ? "start" : i === last ? "end" : "middle"} fill="#a9a3c9" fontSize="11" fontFamily="DM Sans, sans-serif">{d.label}:00</text>
      ) : null))}
    </svg>
  );
}

function FeedList({ feed }: { feed: LiveData["feed"] }) {
  if (!feed.length) return <span className="mut f14">Nothing on the wall yet.</span>;
  return (
    <>
      {feed.map((f) => (
        <div key={f.id} className="rw g10">
          <span className="av" aria-hidden="true" style={{ width: "30px", height: "30px", background: f.colour ?? "#4cd3ff", fontSize: "13px" }}>{(f.first_name ?? "?").slice(0, 1).toUpperCase()}</span>
          <span className="f1 f14 el"><span className="b">{f.first_name ?? "Someone"}</span> {f.text}</span>
          <span className="mut f12">{f.ago}</span>
        </div>
      ))}
    </>
  );
}

export function OverviewBody({ kpis, days, hours, prev, top, feed, wide }: V<OverviewData>) {
  return (
    <>
      <div className="gr" style={{ gridTemplateColumns: wide ? "repeat(6,minmax(0,1fr))" : "repeat(2,minmax(0,1fr))", flexShrink: 0 }}>
        {kpis.map((k) => (
          <div key={k.label} className="kpi">
            <span className="mut f13 el">{k.label}</span>
            <span className="mono lime" style={{ fontSize: wide ? "clamp(22px, 3.4vh, 30px)" : "24px" }}>{k.value}</span>
            <span className="mut f12 el">{k.note}</span>
          </div>
        ))}
      </div>
      <div className="gr" style={{ gridTemplateColumns: wide ? "minmax(0,1.5fr) minmax(0,1fr)" : "minmax(0,1fr)", gap: "16px", flex: wide ? 1 : undefined, minHeight: wide ? "0" : undefined }}>
        <div className="col g16" style={{ minHeight: "0" }}>
          <div className="card p col g10" style={{ flex: 1, minHeight: "170px" }}>
            <span className="b f15">Completions, last 7 days</span>
            <Bars data={days} colour="#d4ff3a" />
          </div>
          <div className="card p col g10" style={{ flex: 1, minHeight: "170px" }}>
            <div className="rw jb g12">
              <h2 className="b f16">Proofs passed, by hour</h2>
              <div className="rw g14 wr">
                <span className="rw g6 f12 sb mut"><i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />Today</span>
                <span className="rw g6 f12 sb mut"><i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />Yesterday</span>
              </div>
            </div>
            <LineChart today={hours} prev={prev} />
          </div>
        </div>
        <div className="col g16" style={{ minHeight: "0" }}>
          <div className="card p col g10" style={{ flex: 1, minHeight: "0", overflowY: "auto" }}>
            <div className="rw"><span className="b f15 f1">Top quests</span><Link className="mut f13" href="/console/quests">All quests</Link></div>
            {top.length ? top.map((q) => (
              <div key={q.id} className="rw g10">
                <img className="th" src={media(q.img)} alt="" style={{ width: "34px", height: "34px", borderRadius: "10px" }} />
                <span className="col f1"><span className="b f14 el">{q.title}</span><span className="mut f12 el">{q.brand ?? "Organiser quest"}</span></span>
                <span className="mono lime">{q.n}</span>
              </div>
            )) : <span className="mut f14">No quests in this event yet.</span>}
          </div>
          <div className="card p col g10" style={{ flex: 1, minHeight: "0", overflowY: "auto" }}>
            <div className="rw"><span className="b f15 f1">Live wall</span><Link className="mut f13" href="/console/live">Live ops</Link></div>
            <FeedList feed={feed} />
          </div>
        </div>
      </div>
    </>
  );
}

// ---------- live ops ----------
export function LiveBody({ feed, places, quests, alerts, moment, momentQuests, wide }: V<LiveData>) {
  const pane = { minHeight: "0", overflowY: "auto" } as const;
  return (
    <div className="gr" style={{ gridTemplateColumns: wide ? "repeat(3,minmax(0,1fr))" : "minmax(0,1fr)", gap: "16px", flex: wide ? 1 : undefined, minHeight: wide ? "0" : undefined }}>
      <AutoRefresh seconds={10} />
      <div className="col g16" style={{ minHeight: "0" }}>
        <div className="card p col g10" style={{ flex: 1, ...pane }}>
          <div className="rw g8"><span className="live" /><span className="b f15 f1">Feed</span><span className="mut f12">refreshes every 10 s</span></div>
          <FeedList feed={feed} />
        </div>
        <form action={act.announce} className="card p col g10" style={{ flexShrink: 0 }}>
          <span className="b f15">Quick announcement</span>
          <div className="inp md"><input className="f1" name="title" placeholder="Message to everyone" required /></div>
          <button type="submit" className="bt sm" style={nobr}>Send to all fans</button>
        </form>
      </div>
      <div className="card p col g10" style={pane}>
        <span className="b f15">Places</span>
        {places.length ? places.map((p) => (
          <div key={p.id} className="rw g8">
            <span className="col f1"><span className="b f14 el">{p.name}</span><span className="mut f12 el">{[p.kind, p.brand].filter(Boolean).join(" · ")}</span></span>
            <span className="sg sm">
              {["free", "busy", "full"].map((d) => (
                <form key={d} action={act.setDensity} style={{ display: "flex" }}>
                  <input type="hidden" name="id" value={p.id} /><input type="hidden" name="density" value={d} />
                  <button type="submit" aria-pressed={p.density === d} style={{ ...nobr, padding: "5px 10px", borderRadius: "999px", fontSize: "12px", fontWeight: 600, background: p.density === d ? "#f7f3ea" : "transparent", color: p.density === d ? "#100c24" : "#a9a3c9" }}>{d}</button>
                </form>
              ))}
            </span>
          </div>
        )) : <span className="mut f14">No places in this event yet.</span>}
      </div>
      <div className="col g16" style={{ minHeight: "0" }}>
        <div className={"card p col g10" + (moment ? " sel" : "")} style={{ flexShrink: 0 }}>
          <span className="b f15">Live moment</span>
          {moment ? (
            <div className="rw g10">
              <span className="live red" />
              <span className="col f1"><span className="b f14 el">{moment.title}</span><span className="mut f12">until {new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Bucharest", hour: "2-digit", minute: "2-digit" }).format(new Date(moment.ends_at))}</span></span>
              <Act action={act.endMoment} f={{ id: moment.id }} cls="bt xs dline">End now</Act>
            </div>
          ) : momentQuests.length ? (
            <form action={act.startMoment} className="rw g8 wr">
              <div className="inp md f1" style={{ minWidth: "140px" }}>
                <select className="f1" name="quest_id" aria-label="Quest">{momentQuests.map((q) => <option key={q.id} value={q.id}>{q.title}</option>)}</select>
              </div>
              <div className="inp md" style={{ width: "92px" }}><input className="f1" name="minutes" type="number" min={1} max={120} defaultValue={10} aria-label="Minutes" /><span className="mut f12">min</span></div>
              <button type="submit" className="bt sm" style={nobr}>Start</button>
            </form>
          ) : <span className="mut f14">No quest with a live moment step.</span>}
        </div>
        <div className="card p col g10" style={{ flex: 1, ...pane }}>
          <span className="b f15">Quests running</span>
          {quests.length ? quests.map((q) => (
            <div key={q.id} className="rw g8">
              <span className="col f1"><span className="b f14 el">{q.title}</span><span className="mut f12 el">{[q.form, q.brand].filter(Boolean).join(" · ")}</span></span>
              <Pill v={q.status} />
              {q.status === "live" ? <Act action={act.questAction} f={{ id: q.id, op: "pause" }}>Pause</Act> : <Act action={act.questAction} f={{ id: q.id, op: "resume" }} cls="bt xs">Resume</Act>}
            </div>
          )) : <span className="mut f14">No live quests.</span>}
        </div>
        <div className="card p col g10" style={{ flex: 1, ...pane }}>
          <div className="rw"><span className="b f15 f1">Stock alerts</span><Link className="mut f13" href="/console/rewards">Inventory</Link></div>
          {alerts.length ? alerts.map((r) => (
            <div key={r.id} className="rw g8">
              <span className="b f14 f1 el">{r.name}</span>
              <span className={"cp sm " + (r.left === 0 ? "bad" : "busy")}>{r.left} left</span>
              <Act action={act.adjustStock} f={{ id: r.id, delta: "10" }}>+10</Act>
            </div>
          )) : <span className="mut f14">Stock is healthy.</span>}
        </div>
      </div>
    </div>
  );
}

// ---------- quests ----------
export function QuestTabs({ tabs, status }: Pick<QuestsData, "tabs" | "status">) {
  return (
    <>
      {tabs.map((t) => (
        <Link key={t.key} href={t.key ? `/console/quests?status=${t.key}` : "/console/quests"} className={"ctab" + (t.key === status ? " on" : "")} style={{ whiteSpace: "nowrap" }}>
          {t.label} {t.n}
        </Link>
      ))}
    </>
  );
}

function QuestActions({ q }: { q: QuestsData["quests"][number] }) {
  return (
    <span className="rw g6 wr" style={{ justifyContent: "flex-end" }}>
      {q.status === "pending" || q.status === "draft" ? <Act action={act.questAction} f={{ id: q.id, op: "approve" }} cls="bt xs">{q.status === "pending" ? "Approve" : "Publish"}</Act> : null}
      {q.status === "live" ? <Act action={act.questAction} f={{ id: q.id, op: "pause" }}>Pause</Act> : null}
      {q.status === "paused" ? <Act action={act.questAction} f={{ id: q.id, op: "resume" }} cls="bt xs">Resume</Act> : null}
      {q.status === "live" || q.status === "paused" ? <Act action={act.questAction} f={{ id: q.id, op: "end" }}>End</Act> : null}
      <Link className="bt xs sec" href={`/console/quests/new?id=${encodeURIComponent(q.id)}`}>Edit</Link>
      <Act action={act.questAction} f={{ id: q.id, op: "duplicate" }}>Duplicate</Act>
      {q.status === "draft" || q.status === "pending" ? <Act action={act.questAction} f={{ id: q.id, op: "delete" }} cls="bt xs dline">Delete</Act> : null}
    </span>
  );
}

export function QuestFilters({ q, form, forms, status }: Pick<QuestsData, "q" | "form" | "forms" | "status">) {
  const href = (f: string) => {
    const p = new URLSearchParams();
    if (status) p.set("status", status);
    if (q) p.set("q", q);
    if (f) p.set("form", f);
    const s = p.toString();
    return "/console/quests" + (s ? `?${s}` : "");
  };
  return (
    <div className="rw g10 wr" style={{ flexShrink: 0 }}>
      <form className="fld" action="/console/quests" method="get" role="search">
        {status ? <input type="hidden" name="status" value={status} /> : null}
        {form ? <input type="hidden" name="form" value={form} /> : null}
        <div className="inp md pill">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16l4.5 4.5" />
          </svg>
          <input className="f1" name="q" type="search" defaultValue={q} placeholder="Search quests" aria-label="Search quests" />
        </div>
      </form>
      <Link className={"cp lg " + (form ? "sur" : "lime")} href={href("")}>Form: all</Link>
      {forms.map((f) => (
        <Link key={f} className={"cp lg " + (form === f ? "lime" : "sur")} href={href(f)}>{f}</Link>
      ))}
    </div>
  );
}

export function QuestsBody({ quests, wide }: V<QuestsData>) {
  if (!quests.length) return <Empty>No quests here yet.</Empty>;
  const name = (q: QuestsData["quests"][number]) => (
    <span className="rw g10" style={{ minWidth: 0 }}>
      <img className="th" src={media(q.img)} alt="" style={{ width: "38px", height: "38px", borderRadius: "10px" }} />
      <span className="col" style={{ minWidth: 0 }}><span className="b el">{q.title}</span><span className="mut f12 el">{q.brand ?? "Organiser quest"}</span></span>
    </span>
  );
  if (!wide)
    return (
      <>
        {quests.map((q) => (
          <div key={q.id} className="card p col g10">
            <div className="rw g8">{name(q)}<span className="f1" /><Pill v={q.status} /></div>
            <div className="rw g8 wr">
              <span className="cp sm sur">{q.form}</span>
              <span className="cp sm sur">{q.done} done</span>
              <span className="cp sm sur">{q.reward ? `${q.reward}: ${q.stockLeft} left` : "No prize"}</span>
            </div>
            <QuestActions q={q} />
          </div>
        ))}
      </>
    );
  return (
    <div className="card" style={{ padding: "6px 8px" }}>
      <table className="tbl">
        <thead><tr><th>Quest</th><th>Form</th><th>Status</th><th>Prize</th><th className="num" style={{ textAlign: "right" }}>Completions</th><th className="num" style={{ textAlign: "right" }}>Stock left</th><th /></tr></thead>
        <tbody>
          {quests.map((q) => (
            <tr key={q.id}>
              <td>{name(q)}</td>
              <td><span className="cp sm sur">{q.form}</span></td>
              <td><Pill v={q.status} /></td>
              <td className="mut">{q.reward ?? "None"}</td>
              <td className="num" style={{ textAlign: "right" }}><span className="mono">{q.done}</span></td>
              <td className="num" style={{ textAlign: "right" }}><span className="mono lime">{q.stockLeft ?? "-"}</span></td>
              <td><QuestActions q={q} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- inventory ----------
function RewardFields({ d, r }: { d: InventoryData; r?: InventoryData["rewards"][number] }) {
  return (
    <>
      {r ? <input type="hidden" name="id" value={r.id} /> : null}
      <Field label="Name"><input className="f1" name="name" defaultValue={r?.name} placeholder="Reward name" required /></Field>
      <Field label="Kind"><select className="f1" name="kind" defaultValue={r?.kind ?? "prize"}>{["prize", "shop", "perk"].map((k) => <option key={k} value={k}>{k}</option>)}</select></Field>
      <Field label="Brand"><input className="f1" name="brand" defaultValue={r?.brand ?? ""} placeholder="Brand" list="sq-brands" /></Field>
      <Field label="Cost in points"><input className="f1" name="cost_points" type="number" min={0} defaultValue={r?.cost_points ?? 0} /></Field>
      {r ? null : <Field label="Stock"><input className="f1" name="stock" type="number" min={0} defaultValue={50} /></Field>}
      <Field label="Pickup place"><select className="f1" name="pickup_place_id" defaultValue={r?.pickup_place_id ?? ""}><option value="">No stand</option>{d.places.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
      <Field label="Hold minutes"><input className="f1" name="hold_minutes" type="number" min={1} defaultValue={r?.hold_minutes ?? 30} /></Field>
      <Field label="Fallback points"><input className="f1" name="fallback_points" type="number" min={0} defaultValue={r?.fallback_points ?? 0} /></Field>
      <Field label="Image"><select className="f1" name="img" defaultValue={r?.img ?? ""}><option value="">No image</option>{d.images.map((i) => <option key={i} value={i}>{i}</option>)}</select></Field>
    </>
  );
}

export function InventoryBody(d: V<InventoryData>) {
  const { rewards, totals, wide } = d;
  return (
    <>
      <datalist id="sq-brands">{d.brands.map((b) => <option key={b} value={b} />)}</datalist>
      <div className="gr c3" style={{ flexShrink: 0 }}>
        {[["In stock", totals.stock], ["Held for fans", totals.held], ["Collected", totals.collected]].map(([l, v]) => (
          <div key={l} className="kpi"><span className="mut f13 el">{l}</span><span className="mono lime" style={{ fontSize: "24px" }}>{Number(v).toLocaleString("en-GB")}</span></div>
        ))}
      </div>
      <details className="card p" style={{ flexShrink: 0 }}>
        <summary className="rw g8 b f15" style={{ cursor: "pointer", listStyle: "none" }}><Plus /> New reward</summary>
        <StateForm action={act.saveReward} className="col g12" style={{ marginTop: "14px", gap: "12px" }}>
          <div className={"gr " + (wide ? "c3" : "")} style={{ gap: "12px" }}><RewardFields d={d} /></div>
          <div><Submit pending="Saving">Add to inventory</Submit></div>
        </StateForm>
      </details>
      {rewards.length ? rewards.map((r) => (
        <div key={r.id} className="card p col g10" style={{ flexShrink: 0 }}>
          <div className="rw g10 wr">
            <img className="th" src={media(r.img)} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px" }} />
            <span className="col f1" style={{ minWidth: "140px" }}><span className="b f15 el">{r.name}</span><span className="mut f12 el">{[r.kind, r.brand, r.place, r.cost_points ? `${r.cost_points} points` : null].filter(Boolean).join(" · ")}</span></span>
            <Pill v={r.status} />
            <span className="cp sm sur">{r.left} free</span>
            <span className="cp sm sur">{r.held} held</span>
            <span className="cp sm sur">{r.collected} collected</span>
            <span className="rw g6">
              <Act action={act.adjustStock} f={{ id: r.id, delta: "-1" }} label="One less">-1</Act>
              <Act action={act.adjustStock} f={{ id: r.id, delta: "1" }} label="One more">+1</Act>
              <Act action={act.adjustStock} f={{ id: r.id, delta: "10" }}>+10</Act>
              <form action={act.adjustStock} className="rw g6">
                <input type="hidden" name="id" value={r.id} />
                <div className="inp md" style={{ width: "74px", minHeight: "30px", padding: "0 8px" }}><input className="f1" name="set" type="number" min={0} defaultValue={r.stock ?? 0} aria-label="Stock" /></div>
                <button type="submit" className="bt xs sec" style={nobr}>Set</button>
              </form>
              {r.status === "live" ? <Act action={act.setRewardStatus} f={{ id: r.id, status: "paused" }}>Pause</Act> : <Act action={act.setRewardStatus} f={{ id: r.id, status: "live" }} cls="bt xs">Resume</Act>}
            </span>
          </div>
          <details>
            <summary className="mut f13" style={{ cursor: "pointer" }}>Edit details</summary>
            <StateForm action={act.saveReward} className="col" style={{ marginTop: "12px", gap: "12px" }}>
              <div className={"gr " + (wide ? "c4" : "")} style={{ gap: "12px" }}><RewardFields d={d} r={r} /></div>
              <div><Submit className="bt sm" pending="Saving">Save</Submit></div>
            </StateForm>
          </details>
        </div>
      )) : <Empty>No rewards in this event yet.</Empty>}
    </>
  );
}

// ---------- moderation ----------
function Proof({ i }: { i: ReviewItem }) {
  if (i.photo) return <a href={i.photo} target="_blank" rel="noreferrer" style={{ display: "block" }}><img className="th" src={i.photo} alt={`Proof from ${i.fan}`} style={{ width: "100%", height: "clamp(120px, 24vh, 220px)", borderRadius: "14px" }} /></a>;
  if (i.link) return <a className="cp sur el" href={i.link} target="_blank" rel="noreferrer" style={{ maxWidth: "100%" }}>{i.link}</a>;
  return <span className="mut f13">No attachment on this proof.</span>;
}

export function ModerationBody({ queue, decided, wide }: V<ModerationData>) {
  return (
    <div className="gr" style={{ gridTemplateColumns: wide ? "minmax(0,2fr) minmax(0,1fr)" : "minmax(0,1fr)", gap: "16px", flex: wide ? 1 : undefined, minHeight: wide ? "0" : undefined }}>
      <div className="col g12" style={{ gap: "12px", minHeight: "0", overflowY: wide ? "auto" : undefined }}>
        {queue.length ? (
          <div className={"gr " + (wide ? "c2" : "")} style={{ gap: "12px" }}>
            {queue.map((i) => (
              <div key={i.id} className="card p col g10">
                <div className="rw g10">
                  <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: i.colour ?? "#4cd3ff", fontSize: "13px" }}>{i.fan.slice(0, 1).toUpperCase()}</span>
                  <span className="col f1"><span className="b f14 el">{i.fan}</span><span className="mut f12 el">{i.quest} · {i.step}</span></span>
                  {i.score != null ? <span className="cp sm sun">{Math.round(i.score * 100)}%</span> : null}
                  <span className="mut f12">{i.ago}</span>
                </div>
                <Proof i={i} />
                <form action={act.rejectProof} className="rw g8">
                  <input type="hidden" name="id" value={i.id} />
                  <div className="inp md f1" style={{ minHeight: "38px" }}>
                    <select className="f1" name="reason" aria-label="Reason" defaultValue="not_verified">
                      <option value="not_verified">Does not show the task</option>
                      <option value="blurry">Too blurry</option>
                      <option value="not_original">Not their own</option>
                      <option value="inappropriate">Not appropriate</option>
                    </select>
                  </div>
                  <button type="submit" className="bt sm dline" style={nobr}>Reject</button>
                  <button type="submit" formAction={act.approveProof} className="bt sm" style={nobr}>Approve</button>
                </form>
              </div>
            ))}
          </div>
        ) : <Empty>The review queue is empty.</Empty>}
      </div>
      <div className="card p col g10" style={{ minHeight: "0", overflowY: "auto", alignSelf: wide ? "stretch" : undefined }}>
        <span className="b f15">Recently decided</span>
        {decided.length ? decided.map((i) => (
          <div key={i.id} className="rw g8">
            <span className="col f1"><span className="b f14 el">{i.fan}</span><span className="mut f12 el">{i.step}{i.status === "rejected" && i.reason ? ` · ${i.reason.replace(/_/g, " ")}` : ""}</span></span>
            <Pill v={i.status} />
            <span className="mut f12">{i.ago}</span>
          </div>
        )) : <span className="mut f14">No decisions yet.</span>}
      </div>
    </div>
  );
}

// ---------- push ----------
export function PushBody({ fans, levels, brandQuests, history, wide }: V<PushData>) {
  return (
    <div className="gr" style={{ gridTemplateColumns: wide ? "minmax(0,1fr) minmax(0,1fr)" : "minmax(0,1fr)", gap: "16px", flex: wide ? 1 : undefined, minHeight: wide ? "0" : undefined }}>
      <StateForm action={act.sendPush} className="card p col g12" style={{ gap: "12px", padding: "20px", alignSelf: "start" }}>
        <span className="b f15">New message</span>
        <Field label="Title"><input className="f1" name="title" placeholder="Short and clear" required minLength={3} maxLength={80} /></Field>
        <Field label="Body" cls="inp area"><textarea className="f1" name="body" rows={3} maxLength={240} placeholder="What should fans know" style={{ resize: "none" }} /></Field>
        <Field label="Opens"><input className="f1" name="href" defaultValue="/today" placeholder="/today" /></Field>
        <Field label="Audience">
          <select className="f1" name="audience" defaultValue="everyone">
            <option value="everyone">Everyone ({fans} fans)</option>
            {levels.map((l) => <option key={l.name} value={`level:${l.name}`}>{l.name} level ({l.n})</option>)}
            {brandQuests.map((q) => <option key={q.id} value={`quest:${q.id}`}>Fans of {q.brand}: {q.title}</option>)}
          </select>
        </Field>
        <div><Submit pending="Sending">Send message</Submit></div>
      </StateForm>
      <div className="card p col g10" style={{ minHeight: "0", overflowY: "auto" }}>
        <span className="b f15">Sent</span>
        {history.length ? history.map((m) => (
          <div key={m.key} className="col g6" style={{ paddingBottom: "10px", borderBottom: "1px solid #2a2450" }}>
            <div className="rw g8"><span className="b f14 f1 el">{m.title}</span><span className="mut f12">{m.ago}</span></div>
            {m.body ? <span className="mut f13">{m.body}</span> : null}
            <div className="rw g8 wr"><span className="cp sm sur">{m.audience}</span><span className="cp sm sur">{m.sent} sent</span><span className="cp sm ok">{m.read} read</span></div>
          </div>
        )) : <span className="mut f14">No messages sent yet.</span>}
      </div>
    </div>
  );
}

export { Plus };
