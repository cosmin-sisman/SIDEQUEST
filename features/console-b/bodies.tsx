import Link from "next/link";
import type { ReactNode } from "react";
import { fmt } from "@/lib/levels";
import { AddMemberForm, ConfirmButton, Submit } from "./client";
import { changeRole, decideFlag, deletePlace, grantFan, holdFan, releaseFan, removeMember, resetSeasonXp, reviewQuest, saveSeason, savePlace, toggleIntegration } from "./actions";
import type { AnalyticsData, FansData, FraudData, IntegrationsData, PartnersData, PlacesData, SeasonData, TeamData } from "./queries";

// Content of the console B screens, shared by the phone and the desktop screen (`wide` = desktop grid).
// Built from the design's parts: card, kpi, tbl, cp, bt, inp, fld.

const box = { flex: 1, width: "100%" } as const;
const local = (v?: string | null) => (v ? new Date(v).toISOString().slice(0, 16) : "");
const when = (v?: string | null) => (v ? new Date(v).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest" }) : "never");
const pct = (x: number) => `${Math.round(x * 100)}%`;
const label = (v: string) => v.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

function Field({ label: l, children }: { label: string; children: ReactNode }) {
  return (
    <label className="fld">
      <span className="lab">{l}</span>
      <div className="inp md">{children}</div>
    </label>
  );
}
function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="card dash mut f14" style={{ padding: "18px", textAlign: "center" }}>
      {children}
    </div>
  );
}
function Kpi({ label: l, value, hint }: { label: string; value: ReactNode; hint?: ReactNode }) {
  return (
    <div className="kpi">
      <span className="mut f12 sb">{l}</span>
      <span className="dsp f26">{value}</span>
      {hint ? <span className="mut f12">{hint}</span> : null}
    </div>
  );
}
const statusChip = (s: string) => (s === "live" || s === "active" || s === "passed" || s === "cleared" ? "ok" : s === "pending" || s === "review" || s === "open" ? "busy" : s === "hold" || s === "rejected" || s === "upheld" ? "bad" : "line");

// ---------- Season ----------
export function SeasonBody({ quest, tiers, leaders, event, staff, wide }: SeasonData & { wide?: boolean }) {
  const top = Math.max(1, ...leaders.map((l) => l.seasonXp));
  return (
    <div className={"gr " + (wide ? "c2" : "")} style={{ gap: "16px", alignItems: "start" }}>
      <form action={saveSeason} className="card col g14" style={{ padding: "18px" }}>
        <input type="hidden" name="id" value={quest?.id ?? ""} />
        <div className="rw jb g12">
          <div className="col g2">
            <h2 className="b f16" style={{ margin: 0 }}>Season of {event.name}</h2>
            <span className="mut f13">{quest ? "Fans climb these tiers with season XP." : "No season yet: save to create it as a draft."}</span>
          </div>
          {quest ? <span className={"cp sm " + statusChip(quest.status)}>{label(quest.status)}</span> : null}
        </div>
        <Field label="Title"><input name="title" defaultValue={quest?.title ?? ""} required style={box} placeholder="Season title" /></Field>
        <Field label="Summary"><input name="summary" defaultValue={quest?.summary ?? ""} style={box} placeholder="One line for the fan" /></Field>
        <div className="gr c2" style={{ gap: "12px" }}>
          <Field label="Starts"><input type="datetime-local" name="starts_at" defaultValue={local(quest?.starts_at)} style={box} /></Field>
          <Field label="Ends"><input type="datetime-local" name="ends_at" defaultValue={local(quest?.ends_at)} style={box} /></Field>
        </div>
        <span className="lab">Tiers</span>
        {tiers.length === 0 ? <Empty>No tiers yet. Add the first one.</Empty> : null}
        {tiers.map((t, i) => (
          <div key={i} className="rw g8" style={{ alignItems: "center" }}>
            <div className="inp md" style={{ flex: 2 }}><input name="tier_name" defaultValue={t.name} aria-label="Tier name" style={box} /></div>
            <div className="inp md" style={{ flex: 1 }}><input name="tier_xp" type="number" min={0} defaultValue={t.xp} aria-label="XP needed" style={box} /></div>
            <div className="inp md" style={{ flex: 3 }}><input name="tier_reward" defaultValue={t.reward} aria-label="Reward" placeholder="Reward" style={box} /></div>
            <button type="submit" name="intent" value={`remove:${i}`} className="ib sm line" aria-label={`Remove ${t.name}`}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        ))}
        <div className="rw g10" style={{ flexWrap: "wrap" }}>
          <Submit className="bt sm" name="intent" value="save">Save season</Submit>
          <button type="submit" name="intent" value="add" className="bt sm sec">Add a tier</button>
        </div>
      </form>
      <section className="card col g12" style={{ padding: "18px" }}>
        <div className="rw jb g12">
          <div className="col g2">
            <h2 className="b f16" style={{ margin: 0 }}>Live leaderboard</h2>
            <span className="mut f13">By season XP</span>
          </div>
          {["owner", "organizer"].includes(staff.role) ? (
            <form action={resetSeasonXp}>
              <ConfirmButton className="bt xs dline" message="Reset season XP to zero for every fan? Total XP and points stay.">Reset season XP</ConfirmButton>
            </form>
          ) : null}
        </div>
        {leaders.length === 0 ? <Empty>No fans yet.</Empty> : null}
        {leaders.map((l, i) => (
          <div key={l.id} className="rw g10 f14">
            <span className="mono mut f12" style={{ width: "22px" }}>{i + 1}</span>
            <span className="av f12" style={{ width: "30px", height: "30px", background: l.colour ?? "#8c6bff" }}>{l.name.slice(0, 1)}</span>
            <span className="col f1" style={{ minWidth: 0 }}>
              <span className="sb el">{l.name}</span>
              <span style={{ display: "block", height: "5px", borderRadius: "9px", background: "#262050" }}>
                <span style={{ display: "block", height: "5px", borderRadius: "9px", background: "#d4ff3a", width: `${Math.round((l.seasonXp / top) * 100)}%` }} />
              </span>
            </span>
            <span className="cp sm line">{l.level}</span>
            <span className="mono b">{fmt(l.seasonXp)}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

// ---------- Places ----------
const KINDS = ["stage", "stand", "food", "chill", "gate", "art", "bar", "merch"];
function PlaceForm({ p }: { p?: PlacesData["places"][number] }) {
  return (
    <form action={savePlace} className="col g10">
      <input type="hidden" name="id" value={p?.id ?? ""} />
      <div className="gr c2" style={{ gap: "10px" }}>
        <Field label="Name"><input name="name" defaultValue={p?.name ?? ""} required style={box} placeholder="Place name" /></Field>
        <Field label="Kind">
          <select name="kind" defaultValue={p?.kind ?? "stand"} style={box}>
            {[...new Set([...(p?.kind ? [p.kind] : []), ...KINDS])].map((k) => <option key={k} value={k}>{label(k)}</option>)}
          </select>
        </Field>
        <Field label="Brand"><input name="brand" defaultValue={p?.brand ?? ""} style={box} placeholder="None" /></Field>
        <Field label="Crowd">
          <select name="density" defaultValue={p?.density ?? "free"} style={box}>
            <option value="free">Free</option><option value="busy">Busy</option><option value="full">Full</option>
          </select>
        </Field>
        <Field label="Latitude"><input name="lat" type="number" step="any" defaultValue={p?.lat ?? ""} style={box} /></Field>
        <Field label="Longitude"><input name="lng" type="number" step="any" defaultValue={p?.lng ?? ""} style={box} /></Field>
        <Field label="Radius (m)"><input name="radius_m" type="number" min={5} defaultValue={p?.radius_m ?? 80} style={box} /></Field>
        <div className="gr c2" style={{ gap: "10px" }}>
          <Field label="Map X (0-100)"><input name="map_x" type="number" min={0} max={100} step="any" defaultValue={p?.map_x ?? 50} style={box} /></Field>
          <Field label="Map Y (0-100)"><input name="map_y" type="number" min={0} max={100} step="any" defaultValue={p?.map_y ?? 50} style={box} /></Field>
        </div>
      </div>
      <div className="rw g10"><Submit className="bt sm">{p ? "Save place" : "Add place"}</Submit></div>
    </form>
  );
}
export function PlacesBody({ places, uses, wide }: PlacesData & { wide?: boolean }) {
  const dot = (d?: string | null) => (d === "full" ? "#ff5a5a" : d === "busy" ? "#ffb020" : "#3ddc84");
  return (
    <div className={"gr " + (wide ? "c2" : "")} style={{ gap: "16px", alignItems: "start" }}>
      <div className="col g16" style={wide ? { position: "sticky", top: 0 } : undefined}>
        <div className="card" style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden", background: "radial-gradient(circle at 30% 30%, #262050, #1b1638 70%)" }}>
          {places.length === 0 ? <span className="mut f14" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>The map is empty</span> : null}
          {places.map((p) => (
            <span key={p.id} title={p.name} style={{ position: "absolute", left: `${p.map_x ?? 50}%`, top: `${p.map_y ?? 50}%`, transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
              <span style={{ width: "14px", height: "14px", borderRadius: "99px", background: dot(p.density), boxShadow: "0 0 0 4px rgba(16,12,36,.6)" }} />
              <span className="f12 sb" style={{ whiteSpace: "nowrap", background: "rgba(16,12,36,.7)", padding: "1px 6px", borderRadius: "8px" }}>{p.name}</span>
            </span>
          ))}
        </div>
        <details className="card" style={{ padding: "16px" }} open={places.length === 0}>
          <summary className="b f15" style={{ cursor: "pointer" }}>Add a place</summary>
          <div style={{ marginTop: "14px" }}><PlaceForm /></div>
        </details>
      </div>
      <div className="col g10">
        {places.length === 0 ? <Empty>No places for this event yet.</Empty> : null}
        {places.map((p) => (
          <details key={p.id} className="card" style={{ padding: "14px 16px" }}>
            <summary className="rw g10" style={{ cursor: "pointer", listStyle: "none" }}>
              <span style={{ width: "10px", height: "10px", borderRadius: "99px", background: dot(p.density), flexShrink: 0 }} />
              <span className="col f1" style={{ minWidth: 0 }}>
                <span className="b f15 el">{p.name}</span>
                <span className="mut f12 el">{label(p.kind)}{p.brand ? `, ${p.brand}` : ""} · {p.radius_m ?? 80} m · {uses[p.id] ?? 0} steps</span>
              </span>
              <span className="cp sm line">{label(p.density ?? "free")}</span>
              <span className="f13 sb lime">Edit</span>
            </summary>
            <div className="col g10" style={{ marginTop: "14px" }}>
              <PlaceForm p={p} />
              <form action={deletePlace} className="rw g10">
                <input type="hidden" name="id" value={p.id} />
                <ConfirmButton className="bt xs dline" message={`Delete ${p.name}?`} disabled={(uses[p.id] ?? 0) > 0}>Delete place</ConfirmButton>
                {(uses[p.id] ?? 0) > 0 ? <span className="mut f12">Used by {uses[p.id]} quest steps: move them first.</span> : null}
              </form>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

// ---------- Partners ----------
export function PartnersBody({ brands, pending, wide }: PartnersData & { wide?: boolean }) {
  return (
    <>
      <section className="card col g12" style={{ padding: "18px" }}>
        <div className="col g2">
          <h2 className="b f16" style={{ margin: 0 }}>Waiting for your approval</h2>
          <span className="mut f13">Brand quests go live only after you approve them.</span>
        </div>
        {pending.length === 0 ? <Empty>Nothing is waiting.</Empty> : null}
        {pending.map((q) => (
          <form key={q.id} action={reviewQuest} className="rw g10" style={{ flexWrap: "wrap", padding: "10px 0", borderTop: "1px solid #2a2450" }}>
            <input type="hidden" name="id" value={q.id} />
            <span className="col f1" style={{ minWidth: "180px" }}>
              <span className="b f15">{q.title}</span>
              <span className="mut f12">{label(q.form)}{q.brand ? `, by ${q.brand}` : ""}{q.summary ? ` · ${q.summary}` : ""}</span>
            </span>
            <div className="inp md" style={{ flex: 1, minWidth: "180px" }}><input name="note" placeholder="Note for the brand if you send it back" style={box} /></div>
            <Link className="bt xs line" href={`/console/quests/new/review?id=${encodeURIComponent(q.id)}`}>Open</Link>
            <button type="submit" name="decision" value="reject" className="bt xs sec">Send back</button>
            <button type="submit" name="decision" value="approve" className="bt xs">Approve</button>
          </form>
        ))}
      </section>
      {brands.length === 0 ? <Empty>No partner brands on this event yet.</Empty> : null}
      <div className={"gr " + (wide ? "c3" : "")} style={{ gap: "14px" }}>
        {brands.map((b) => (
          <div key={b.brand} className="card col g12" style={{ padding: "16px", borderRadius: "20px" }}>
            <div className="rw jb g10">
              <span className="b f16 el">{b.brand}</span>
              {b.pending ? <span className="cp sm busy">{b.pending} pending</span> : <span className="cp sm ok">{b.live} live</span>}
            </div>
            <span className="mut f13">{b.contacts.length ? b.contacts.map((c) => `${c.name}${c.email ? ` (${c.email})` : ""}`).join(", ") : "No contact on the team yet"}</span>
            <div className="gr c2" style={{ gap: "8px" }}>
              <span className="col"><span className="dsp f20">{fmt(b.completions)}</span><span className="mut f12">Quest completions</span></span>
              <span className="col"><span className="dsp f20">{fmt(b.redemptions)}</span><span className="mut f12">Prizes collected</span></span>
            </div>
            <div className="rw g6" style={{ flexWrap: "wrap" }}>
              <span className="cp sm line">{b.live} live</span>
              <span className="cp sm line">{b.pending} pending</span>
              <span className="cp sm line">{b.draft} draft</span>
              {b.other ? <span className="cp sm line">{b.other} paused or ended</span> : null}
              <span className="cp sm line">{b.rewards} rewards</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ---------- Fraud ----------
export function FraudBody({ flags, open, onHold, fans, wide }: FraudData & { wide?: boolean }) {
  return (
    <>
      <div className={"gr " + (wide ? "c4" : "c2")} style={{ gap: "12px" }}>
        <Kpi label="Open flags" value={fmt(open)} />
        <Kpi label="Fans on hold" value={fmt(onHold)} hint="They cannot play until released" />
        <Kpi label="Upheld" value={fmt(flags.filter((f) => f.status === "upheld").length)} />
        <Kpi label="Cleared" value={fmt(flags.filter((f) => f.status === "cleared").length)} />
      </div>
      <div className={"gr " + (wide ? "" : "")} style={{ gap: "16px", gridTemplateColumns: wide ? "minmax(0,1fr) 340px" : undefined, alignItems: "start" }}>
        <section className="col g10">
          {flags.length === 0 ? <Empty>No flags. Nothing looks off.</Empty> : null}
          {flags.map((f) => (
            <div key={f.id} className="card col g10" style={{ padding: "14px 16px" }}>
              <div className="rw g10">
                <span className="av f12" style={{ width: "32px", height: "32px", background: f.colour }}>{f.fanName.slice(0, 1)}</span>
                <span className="col f1" style={{ minWidth: 0 }}>
                  <Link className="b f15 el" href={`/console/fans?fan=${f.fan_id}`}>{f.fanName}</Link>
                  <span className="mut f12">{label(f.rule)} · {when(f.created_at)}</span>
                </span>
                <span className={"cp sm " + statusChip(f.status)}>{label(f.status)}</span>
              </div>
              {f.detail ? <span className="f14">{f.detail}</span> : null}
              {f.fan_reply ? <span className="card rai f13" style={{ padding: "10px 12px", display: "block" }}><span className="mut">Fan reply: </span>{f.fan_reply}</span> : null}
              {f.status === "open" ? (
                <form action={decideFlag} className="rw g8">
                  <input type="hidden" name="id" value={f.id} />
                  <button type="submit" name="decision" value="clear" className="bt xs sec">Clear, let them play</button>
                  <button type="submit" name="decision" value="uphold" className="bt xs danger">Uphold, put on hold</button>
                </form>
              ) : (
                <div className="rw g10 jb">
                  <span className="mut f12">Decided by {f.decided_by ?? "the team"} · {when(f.decided_at)}</span>
                  {f.fanStatus === "hold" ? (
                    <form action={releaseFan}><input type="hidden" name="fan_id" value={f.fan_id} /><button type="submit" className="bt xs sec">Release fan</button></form>
                  ) : null}
                </div>
              )}
            </div>
          ))}
        </section>
        <form action={holdFan} className="card col g12" style={{ padding: "16px" }}>
          <div className="col g2">
            <h2 className="b f16" style={{ margin: 0 }}>Put a fan on hold</h2>
            <span className="mut f13">Creates a flag and stops them from playing.</span>
          </div>
          <Field label="Fan">
            <select name="fan_id" required defaultValue="" style={box}>
              <option value="" disabled>Pick a fan</option>
              {fans.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </Field>
          <Field label="Why"><input name="detail" style={box} placeholder="What you saw" /></Field>
          <ConfirmButton className="bt sm danger" message="Put this fan on hold?">Put on hold</ConfirmButton>
        </form>
      </div>
    </>
  );
}

// ---------- Analytics ----------
function Bars({ rows, colour = "#d4ff3a" }: { rows: { label: string; n: number; hint?: string }[]; colour?: string }) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  if (!rows.length) return <Empty>No data yet.</Empty>;
  return (
    <div className="col g8">
      {rows.map((r) => (
        <div key={r.label} className="rw g10 f13">
          <span className="el" style={{ width: "34%", flexShrink: 0 }}>{r.label}</span>
          <span className="f1" style={{ height: "10px", borderRadius: "9px", background: "#262050" }}>
            <span style={{ display: "block", height: "10px", borderRadius: "9px", background: colour, width: `${Math.max(2, Math.round((r.n / max) * 100))}%` }} />
          </span>
          <span className="mono b" style={{ minWidth: "44px", textAlign: "right" }}>{fmt(r.n)}</span>
          {r.hint ? <span className="mut f12" style={{ minWidth: "56px", textAlign: "right" }}>{r.hint}</span> : null}
        </div>
      ))}
    </div>
  );
}
export function AnalyticsBody({ funnel, totals, rates, medianAi, aiCount, byProof, byQuest, byDay, wide }: AnalyticsData & { wide?: boolean }) {
  const maxDay = Math.max(1, ...byDay.map((d) => d.n));
  const first = funnel[0]?.n || 0;
  return (
    <>
      <div className={"gr " + (wide ? "c4" : "c2")} style={{ gap: "12px" }}>
        <Kpi label="Proofs sent" value={fmt(totals.total)} hint={`${fmt(totals.questsDone)} quests completed`} />
        <Kpi label="Passed" value={pct(rates.pass)} hint={`${fmt(totals.passed)} proofs`} />
        <Kpi label="Sent to review" value={pct(rates.review)} hint={`${fmt(totals.review)} proofs`} />
        <Kpi label="Rejected" value={pct(rates.reject)} hint={`${fmt(totals.rejected)} proofs`} />
      </div>
      <div className={"gr " + (wide ? "c2" : "")} style={{ gap: "16px", alignItems: "start" }}>
        <section className="card col g12" style={{ padding: "18px" }}>
          <h2 className="b f16" style={{ margin: 0 }}>Funnel</h2>
          <Bars rows={funnel.map((f) => ({ label: f.label, n: f.n, hint: first ? pct(f.n / first) : "" }))} />
        </section>
        <section className="card col g12" style={{ padding: "18px" }}>
          <div className="rw jb g12">
            <h2 className="b f16" style={{ margin: 0 }}>Proofs by day</h2>
            <span className="mut f13">Median AI score: {medianAi === null ? "no AI proofs yet" : `${medianAi.toFixed(2)} over ${fmt(aiCount)}`}</span>
          </div>
          {byDay.length === 0 ? <Empty>No proofs yet.</Empty> : (
            <div className="rw g6" style={{ alignItems: "flex-end", height: "120px" }}>
              {byDay.map((d) => (
                <span key={d.day} className="col f1" style={{ alignItems: "center", gap: "4px", height: "100%", justifyContent: "flex-end" }} title={`${d.day}: ${d.n}`}>
                  <span className="mono f12 mut">{d.n}</span>
                  <span style={{ width: "100%", maxWidth: "36px", borderRadius: "8px 8px 3px 3px", background: "#8c6bff", height: `${Math.max(4, Math.round((d.n / maxDay) * 80))}px` }} />
                  <span className="mut f12">{d.day.slice(8)}</span>
                </span>
              ))}
            </div>
          )}
        </section>
        <section className="card col g12" style={{ padding: "18px" }}>
          <h2 className="b f16" style={{ margin: 0 }}>By proof type</h2>
          <Bars colour="#4cd3ff" rows={byProof.map((p) => ({ label: label(p.proof), n: p.n, hint: p.n ? `${pct(p.passed / p.n)} pass` : "" }))} />
        </section>
        <section className="card col g12" style={{ padding: "18px" }}>
          <h2 className="b f16" style={{ margin: 0 }}>By quest</h2>
          <Bars colour="#ffc83a" rows={byQuest.map((q) => ({ label: q.title, n: q.steps, hint: `${fmt(q.done)} done` }))} />
        </section>
      </div>
    </>
  );
}

// ---------- Fans ----------
export function FansBody({ fans, q, level, status, levels, open, wide }: FansData & { wide?: boolean }) {
  const keep = (extra: Record<string, string>) => {
    const p = new URLSearchParams();
    const all = { q, level, status, ...extra };
    for (const [k, v] of Object.entries(all)) if (v) p.set(k, v);
    const str = p.toString();
    return "/console/fans" + (str ? `?${str}` : "");
  };
  return (
    <>
      <form action="/console/fans" className="rw g10" style={{ flexWrap: "wrap" }}>
        <div className="inp md" style={{ flex: 2, minWidth: "180px" }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input name="q" defaultValue={q} placeholder="Search by name or city" style={box} />
        </div>
        <div className="inp md" style={{ flex: 1, minWidth: "120px" }}>
          <select name="level" defaultValue={level} style={box} aria-label="Level">
            <option value="">All levels</option>
            {levels.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div className="inp md" style={{ flex: 1, minWidth: "120px" }}>
          <select name="status" defaultValue={status} style={box} aria-label="Status">
            <option value="">Any status</option><option value="active">Active</option><option value="hold">On hold</option><option value="deleting">Deleting</option>
          </select>
        </div>
        <button type="submit" className="bt md sec">Filter</button>
      </form>
      {open ? (
        <section className="card col g12" style={{ padding: "16px" }}>
          <div className="rw jb g10">
            <div className="col g2">
              <h2 className="b f16" style={{ margin: 0 }}>{open.name}</h2>
              <span className="mut f13">Recent proofs</span>
            </div>
            <Link className="bt xs line" href={keep({})}>Close</Link>
          </div>
          {open.completions.length === 0 ? <Empty>No proofs from this fan yet.</Empty> : null}
          {open.completions.map((c) => (
            <div key={c.id} className="rw g10 f13" style={{ padding: "6px 0", borderTop: "1px solid #2a2450" }}>
              <span className="col f1" style={{ minWidth: 0 }}><span className="sb el">{c.step}</span><span className="mut f12 el">{c.quest}</span></span>
              {c.score !== null ? <span className="mono f12">{c.score.toFixed(2)}</span> : null}
              <span className={"cp sm " + statusChip(c.status)}>{label(c.status)}</span>
              <span className="mut f12">{when(c.at)}</span>
            </div>
          ))}
          <form action={grantFan} className="rw g8" style={{ flexWrap: "wrap" }}>
            <input type="hidden" name="fan_id" value={open.id} />
            <div className="inp md" style={{ width: "110px" }}><input name="xp" type="number" placeholder="XP" style={box} aria-label="XP" /></div>
            <div className="inp md" style={{ width: "110px" }}><input name="points" type="number" placeholder="Points" style={box} aria-label="Points" /></div>
            <div className="inp md" style={{ flex: 1, minWidth: "160px" }}><input name="reason" placeholder="Reason, shown in the ledger" required style={box} /></div>
            <Submit className="bt sm">Grant</Submit>
          </form>
        </section>
      ) : null}
      {fans.length === 0 ? <Empty>No fans match.</Empty> : wide ? (
        <div className="card" style={{ overflow: "hidden" }}>
          <table className="tbl">
            <thead>
              <tr><th>Fan</th><th>Level</th><th className="num">XP</th><th className="num">Points</th><th className="num">Streak</th><th className="num">Quests</th><th>Status</th><th /></tr>
            </thead>
            <tbody>
              {fans.map((f) => (
                <tr key={f.id}>
                  <td>
                    <span className="rw g10">
                      <span className="av f12" style={{ width: "30px", height: "30px", background: f.colour ?? "#8c6bff" }}>{f.name.slice(0, 1)}</span>
                      <span className="col"><span className="sb">{f.name}</span><span className="mut f12">{f.city ?? ""}</span></span>
                    </span>
                  </td>
                  <td><span className="cp sm line">{f.level}</span></td>
                  <td className="num">{fmt(f.xp)}</td>
                  <td className="num">{fmt(f.points)}</td>
                  <td className="num">{f.streak}</td>
                  <td className="num">{f.quests}</td>
                  <td><span className={"cp sm " + statusChip(f.status)}>{f.status === "hold" ? "On hold" : label(f.status)}</span></td>
                  <td><FanActions f={f} href={keep({ fan: f.id })} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="col g10">
          {fans.map((f) => (
            <div key={f.id} className="card col g10" style={{ padding: "14px" }}>
              <div className="rw g10">
                <span className="av f12" style={{ width: "34px", height: "34px", background: f.colour ?? "#8c6bff" }}>{f.name.slice(0, 1)}</span>
                <span className="col f1" style={{ minWidth: 0 }}>
                  <span className="b f15 el">{f.name}</span>
                  <span className="mut f12 el">{f.level} · {fmt(f.xp)} XP · {fmt(f.points)} pts · streak {f.streak} · {f.quests} quests</span>
                </span>
                <span className={"cp sm " + statusChip(f.status)}>{f.status === "hold" ? "On hold" : label(f.status)}</span>
              </div>
              <FanActions f={f} href={keep({ fan: f.id })} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
function FanActions({ f, href }: { f: FansData["fans"][number]; href: string }) {
  return (
    <span className="rw g6" style={{ justifyContent: "flex-end" }}>
      <Link className="bt xs line" href={href}>Proofs and grant</Link>
      {f.status === "hold" ? (
        <form action={releaseFan}><input type="hidden" name="fan_id" value={f.id} /><button type="submit" className="bt xs sec">Release</button></form>
      ) : f.status === "active" ? (
        <form action={holdFan}><input type="hidden" name="fan_id" value={f.id} /><ConfirmButton className="bt xs dline" message={`Put ${f.name} on hold?`}>Hold</ConfirmButton></form>
      ) : null}
    </span>
  );
}

// ---------- Team ----------
export function TeamBody({ groups, places, roles, canManage, wide }: TeamData & { wide?: boolean }) {
  return (
    <>
      {canManage ? (
        <section className="card col g12" style={{ padding: "18px" }}>
          <div className="col g2">
            <h2 className="b f16" style={{ margin: 0 }}>Add a team member</h2>
            <span className="mut f13">Console, brand and artist roles sign in with email. Stand crew get a stand code and a PIN.</span>
          </div>
          <AddMemberForm roles={roles} places={places.map((p) => ({ id: p.id, name: p.name }))} wide={wide} />
        </section>
      ) : null}
      {groups.length === 0 ? <Empty>No one on the team yet.</Empty> : null}
      <div className={"gr " + (wide ? "c2" : "")} style={{ gap: "14px", alignItems: "start" }}>
        {groups.map((g) => (
          <section key={g.role} className="card col g10" style={{ padding: "16px" }}>
            <div className="rw jb"><h2 className="b f16" style={{ margin: 0 }}>{label(g.role)}</h2><span className="cp sm line">{g.members.length}</span></div>
            {g.members.map((m) => (
              <div key={m.id} className="rw g10" style={{ padding: "8px 0", borderTop: "1px solid #2a2450", flexWrap: "wrap" }}>
                <span className="av f12" style={{ width: "32px", height: "32px", background: "#8c6bff" }}>{m.name.slice(0, 1)}</span>
                <span className="col f1" style={{ minWidth: "120px" }}>
                  <span className="sb f14 el">{m.name}{m.me ? " (you)" : ""}</span>
                  <span className="mut f12 el">{[m.email, m.brand, m.artist, m.stand ? `${m.stand}${m.stand_code ? `, code ${m.stand_code}` : ""}` : null].filter(Boolean).join(" · ") || "No details"}</span>
                </span>
                {canManage && !m.me ? (
                  <>
                    <form action={changeRole} className="rw g6">
                      <input type="hidden" name="id" value={m.id} />
                      <div className="inp md" style={{ minHeight: "30px", padding: "0 10px" }}>
                        <select name="role" defaultValue={m.role} aria-label={`Role of ${m.name}`}>
                          {roles.filter((r) => (r === "crew" || r === "crew_lead") === !m.user_id).map((r) => <option key={r} value={r}>{label(r)}</option>)}
                        </select>
                      </div>
                      <button type="submit" className="bt xs sec">Change</button>
                    </form>
                    <form action={removeMember}>
                      <input type="hidden" name="id" value={m.id} />
                      <ConfirmButton className="bt xs dline" message={`Remove ${m.name} from the team? Their sign-in is deleted.`}>Remove</ConfirmButton>
                    </form>
                  </>
                ) : null}
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}

// ---------- Integrations ----------
export function IntegrationsBody({ items, wide }: IntegrationsData & { wide?: boolean }) {
  return (
    <div className={"gr " + (wide ? "c4" : "")} style={{ gap: wide ? "14px" : "10px" }}>
      {items.map((i) => (
        <form key={i.key} action={toggleIntegration} className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
          <input type="hidden" name="key" value={i.key} />
          <div className="rw jb">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: i.colour, color: "#100c24" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={i.icon} /></svg>
            </span>
            <span className={"cp sm " + (i.on ? "ok" : "busy")}>{i.on ? "Connected" : "Demo mode"}</span>
          </div>
          <span className="b f15">{i.name}</span>
          <span className="mut f13" style={{ minHeight: wide ? "36px" : "0px" }}>{i.text}</span>
          <span className="mut f12">Used by: {i.used}</span>
          <div className="rw jb">
            <span className="mut f12">{i.syncedAt ? `Last synced ${when(i.syncedAt)}${i.by ? ` by ${i.by}` : ""}` : "Never synced"}</span>
            <button type="submit" className={"tg" + (i.on ? " on" : "")} role="switch" aria-checked={i.on} aria-label={`${i.on ? "Disconnect" : "Connect"} ${i.name}`} style={{ border: 0, padding: 0 }}>
              <i />
            </button>
          </div>
        </form>
      ))}
    </div>
  );
}
