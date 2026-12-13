import Link from "next/link";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { claimStreak } from "@/features/quests/actions";
import { H2, Ic, WeekDots } from "@/features/quests/parts";
import type { FailedView, ReviewView, SeasonView, StreakView, SuccessView } from "@/features/quests/queries";

// Sections shared by the phone and desktop variants of season, streak and the three proof outcomes.

/* ---------- season ---------- */

export function SeasonHero({ v }: { v: SeasonView }) {
  return (
    <Link className="card vio col g12" href="/levels" style={{ padding: "18px", position: "relative", overflow: "hidden" }}>
      <span className="f13 sb">{v.quest?.title ?? v.eventName}</span>
      <div className="rw jb ae">
        <span className="dsp f44">{v.tiers.length ? `Tier ${v.reachedCount}` : "Season"}</span>
        <span className="mono f20">{fmt(v.fan.season_xp)} XP</span>
      </div>
      <div className="pb" style={{ height: "10px", background: "rgba(16,12,36,.16)" }}>
        <i style={{ width: `${Math.round(v.progress * 100)}%`, background: "#100c24" }} />
      </div>
      <div className="rw jb f13 sb">
        <span>{v.nextTier ? `Tier ${v.nextTier.n} at ${fmt(v.nextTier.at)}` : v.tiers.length ? "Every tier reached" : "No tiers yet"}</span>
        <span>{v.timeLeft ?? ""}</span>
      </div>
    </Link>
  );
}

export function SeasonAbout({ v }: { v: SeasonView }) {
  if (!v.quest?.summary && !v.quest?.story) return null;
  return (
    <div className="card" style={{ padding: "14px 16px" }}>
      <div className="rw g12">
        <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
          <Ic n="star" />
        </span>
        <span className="col f1">
          <span className="b">{v.quest.summary ?? v.quest.title}</span>
          {v.quest.story ? <span className="mut f13">{v.quest.story}</span> : null}
        </span>
      </div>
    </div>
  );
}

export function SeasonTiers({ v }: { v: SeasonView }) {
  if (!v.tiers.length) {
    return (
      <div className="card" style={{ padding: "16px" }}>
        <span className="mut f14">No season tiers have been set up yet.</span>
      </div>
    );
  }
  return (
    <div className="card">
      {v.tiers.map((t) => {
        const isNext = v.nextTier?.n === t.n;
        return (
          <div key={t.n} className="lr" style={!t.reached && !isNext ? { opacity: ".6" } : undefined}>
            <span className="it mono f14" style={{ width: "44px", height: "44px", borderRadius: "14px", background: t.reached ? "#d4ff3a" : isNext ? "#8c6bff" : "#262050", color: t.reached || isNext ? "#100c24" : "#a9a3c9" }}>
              {t.n}
            </span>
            <span className="col f1">
              <span className="b">{t.label}</span>
              <span className="mut f13">
                Tier {t.n}, at {fmt(t.at)} season XP
              </span>
            </span>
            {t.reached ? (
              <span className="cp sm ok">
                <Ic n="check" s={12} />
                Reached
              </span>
            ) : isNext ? (
              <span className="mono f13 lime">{fmt(Math.max(0, t.at - v.fan.season_xp))} XP to go</span>
            ) : (
              <Ic n="lock" s={18} c="#a9a3c9" />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function SeasonBoard({ v }: { v: SeasonView }) {
  if (!v.board.length) {
    return (
      <div className="card" style={{ padding: "16px" }}>
        <span className="mut f14">Nobody has season XP yet. Finish a quest to be first.</span>
      </div>
    );
  }
  return (
    <div className="card">
      {v.board.map((b) => (
        <div key={b.id} className="lr" style={b.me ? { background: "rgba(212,255,58,.08)" } : undefined}>
          <span className="mono f14 mut" style={{ width: "24px", textAlign: "center" }}>{b.rank}</span>
          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: b.colour, fontSize: "14px" }}>
            {b.initial}
          </span>
          <span className="col f1">
            <span className="b">{b.me ? "You" : b.name}</span>
          </span>
          <span className={"mono f13 " + (b.me ? "lime" : "mut")}>{fmt(b.xp)} XP</span>
        </div>
      ))}
      {!v.meOnBoard ? (
        <div className="lr" style={{ background: "rgba(212,255,58,.08)" }}>
          <span className="mono f14 mut" style={{ width: "24px", textAlign: "center" }}>{v.rank}</span>
          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: v.fan.colour, fontSize: "14px" }}>
            {(v.fan.first_name[0] ?? "?").toUpperCase()}
          </span>
          <span className="col f1">
            <span className="b">You</span>
          </span>
          <span className="mono f13 lime">{fmt(v.fan.season_xp)} XP</span>
        </div>
      ) : null}
    </div>
  );
}

export function SeasonOthers({ v }: { v: SeasonView }) {
  return (
    <>
      {v.others.map((q) => (
        <Link key={q.id} className="card rw g12" href={q.href} style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src={media(q.img)} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">{q.title}</span>
            <span className="mut f13">{q.summary ?? `${q.form} quest`}</span>
          </span>
          <Ic n="chev" s={18} c="#a9a3c9" />
        </Link>
      ))}
      <Link className="card rw g12" href="/streak" style={{ padding: "10px", borderRadius: "20px" }}>
        <span className="it" style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#262050", color: "#d4ff3a" }}>
          <Ic n="flame" />
        </span>
        <span className="col f1">
          <span className="b">Your streak</span>
          <span className="mut f13">
            {v.fan.streak} day{v.fan.streak === 1 ? "" : "s"} in a row
          </span>
        </span>
        <Ic n="chev" s={18} c="#a9a3c9" />
      </Link>
    </>
  );
}

/* ---------- streak ---------- */

export function StreakHero({ v }: { v: StreakView }) {
  const next = v.milestones.find((m) => m.state !== "claimed");
  const r = 40;
  const circ = 2 * Math.PI * r;
  const part = next ? Math.min(1, v.streak / next.days) : 1;
  return (
    <div className="card lime rw g16" style={{ padding: "18px" }}>
      <span className="rel" style={{ width: "92px", height: "92px", display: "block", flexShrink: "0" }}>
        <svg aria-hidden="true" width="92" height="92" viewBox="0 0 92 92">
          <circle cx="46" cy="46" r={r} fill="none" stroke="rgba(16,12,36,.16)" strokeWidth="8" />
          <circle cx="46" cy="46" r={r} fill="none" stroke="#100c24" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${circ * part} ${circ}`} transform="rotate(-90 46 46)" />
        </svg>
        <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <span className="mono f28">{v.streak}</span>
        </span>
      </span>
      <div className="col f1 g4">
        <span className="dsp f26">
          {v.streak} day{v.streak === 1 ? "" : "s"} in a row
        </span>
        <span className="f14 sb">
          {v.doneToday ? "Today is done. Come back tomorrow to keep it going." : v.streak > 0 ? "Finish one quest before midnight to keep it." : "Finish one quest today to start a streak."}
        </span>
      </div>
    </div>
  );
}

export function StreakPick({ v }: { v: StreakView }) {
  if (!v.pick) {
    return (
      <div className="card" style={{ padding: "16px" }}>
        <span className="mut f14">You have finished every open quest. New ones arrive at midnight.</span>
      </div>
    );
  }
  return (
    <div className="card hid">
      <div className="ph" style={{ height: "150px", borderRadius: "0" }}>
        <img src={media(v.pick.img)} alt="" style={{ objectPosition: "center" }} />
        <div className="scr" />
        <span className="cp lime" style={{ position: "absolute", left: "12px", top: "12px" }}>{v.doneToday ? "Next up" : "Today"}</span>
        <span className="cp glass mono" style={{ position: "absolute", right: "12px", top: "12px" }}>+{fmt(v.pick.xp)} XP</span>
        <span className="dsp f24" style={{ position: "absolute", left: "14px", right: "14px", bottom: "12px" }}>{v.pick.title}</span>
      </div>
      <div className="rw g10" style={{ padding: "12px 14px" }}>
        <span className="cp">{v.pick.form}</span>
        {v.pick.brand ? <span className="cp">{v.pick.brand}</span> : null}
        <span className="f1" />
        <Link className="bt sm" href={v.pick.href}>
          Open
        </Link>
      </div>
    </div>
  );
}

export function StreakWeek({ v }: { v: StreakView }) {
  return (
    <div className="gr c4" style={{ gap: "8px" }}>
      {v.week.map((d) => (
        <span key={d.key} className={"door" + (d.done ? " done" : d.isToday ? " now" : " lock")}>
          {d.done ? <Ic n="check" s={18} /> : <span className="mono f16">{d.num}</span>}
          <span className="f11">{d.isToday ? "today" : d.name}</span>
        </span>
      ))}
    </div>
  );
}

export function StreakFreezes({ v }: { v: StreakView }) {
  return (
    <div className="card" style={{ padding: "14px 16px" }}>
      <div className="rw g12">
        <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#4cd3ff", color: "#100c24" }}>
          <Ic n="snow" />
        </span>
        <span className="col f1">
          <span className="b">
            {v.freezes} freeze{v.freezes === 1 ? "" : "s"} left
          </span>
          <span className="mut f13">A freeze covers one missed day.</span>
        </span>
        <Link className="bt xs sec" href="/shop">
          Get one
        </Link>
      </div>
    </div>
  );
}

export function StreakMilestones({ v }: { v: StreakView }) {
  if (!v.milestones.length) {
    return (
      <div className="card" style={{ padding: "16px" }}>
        <span className="mut f14">No streak milestones are live right now.</span>
      </div>
    );
  }
  return (
    <div className="card">
      {v.milestones.map((m) => (
        <div key={m.id} className="lr">
          <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: m.state === "locked" ? "#a9a3c9" : "#d4ff3a" }}>
            <Ic n={m.state === "locked" ? "lock" : "flame"} />
          </span>
          <span className="col f1">
            <span className="b">
              {m.days} days{m.title ? `: ${m.title}` : ""}
            </span>
            <span className="mut f13">
              +{fmt(m.xp + m.questXp)} XP{m.questPoints ? ` and ${fmt(m.questPoints)} points` : ""}
            </span>
          </span>
          {m.state === "claimed" ? (
            <span className="cp sm ok">
              <Ic n="check" s={12} />
              Claimed
            </span>
          ) : m.state === "ready" ? (
            <form action={claimStreak}>
              <input type="hidden" name="stepId" value={m.id} />
              <button type="submit" className="bt xs">
                Claim
              </button>
            </form>
          ) : (
            <span className="mono f13 lime">
              {m.toGo} day{m.toGo === 1 ? "" : "s"} to go
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- outcome: success ---------- */

export function successTitle(v: SuccessView) {
  return v.questDone ? `${v.quest.title} complete` : `${v.step.title}: done`;
}

export function SuccessBadge({ v }: { v: SuccessView }) {
  const points = v.questPoints + v.fallbackPoints;
  return (
    <div className="col ac g14">
      <span className="rel" style={{ width: "190px", height: "190px", borderRadius: "999px", border: "2px dashed #100c24", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span className="col ac jc" style={{ width: "150px", height: "150px", borderRadius: "999px", background: "#100c24" }}>
          <span className="mono lime f44">+{fmt(v.xp)}</span>
          <span className="f13 sb" style={{ color: "#f7f3ea" }}>XP</span>
        </span>
      </span>
      {points > 0 ? <span className="cp dark mono lg">+{fmt(points)} points</span> : null}
    </div>
  );
}

export function SuccessDetails({ v }: { v: SuccessView }) {
  const box = { padding: "14px 16px", borderRadius: "22px", background: "rgba(16,12,36,.1)" };
  return (
    <>
      <div className="col g12" style={box}>
        <div className="rw jb">
          <span className="b rw g6">
            <Ic n="flame" s={16} />
            {v.totals.streak} day{v.totals.streak === 1 ? "" : "s"} in a row
          </span>
          <span className="f13 sb">
            {v.questDone ? `Step +${fmt(v.stepXp)}, quest +${fmt(v.questXp)} XP` : v.step.of > 1 ? `Step ${v.step.number} of ${v.step.of}` : `+${fmt(v.stepXp)} XP`}
          </span>
        </div>
        <WeekDots week={v.week} dark />
      </div>
      <div className="col g8" style={box}>
        <div className="rw jb">
          <span className="b">{v.level.name} level</span>
          <span className="mono f13">
            {fmt(v.totals.xp)} XP, {fmt(v.totals.points)} pts
          </span>
        </div>
        <div className="pb" style={{ height: "8px", background: "rgba(16,12,36,.16)" }}>
          <i style={{ width: `${Math.round(v.level.progress * 100)}%`, background: "#100c24" }} />
        </div>
        <span className="f13 sb">{v.level.next ? `${fmt(v.level.toNext)} XP to ${v.level.next}` : "Top level reached"}</span>
      </div>
      {v.ticket && v.reward ? (
        <Link className="rw g12" href={`/rewards/ticket?id=${v.ticket.id}`} style={{ padding: "10px", borderRadius: "20px", background: "rgba(16,12,36,.1)" }}>
          <img className="th" src={media(v.reward.img)} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="f12 sb">You won{v.reward.pickup ? `, pick up at ${v.reward.pickup}` : ""}</span>
            <span className="dsp f20">{v.reward.name}</span>
          </span>
          <span className="it" style={{ width: "40px", height: "40px", borderRadius: "99px", background: "#100c24", color: "#d4ff3a" }}>
            <Ic n="gift" />
          </span>
        </Link>
      ) : v.fallbackPoints > 0 && v.reward ? (
        <div className="rw g12" style={{ padding: "12px 14px", borderRadius: "20px", background: "rgba(16,12,36,.1)" }}>
          <Ic n="info" />
          <span className="f14 f1 sb">
            {v.reward.name} ran out, so you got {fmt(v.fallbackPoints)} points instead.
          </span>
        </div>
      ) : null}
    </>
  );
}

/* ---------- outcome: review ---------- */

export function ReviewBody({ v }: { v: ReviewView }) {
  const row = (icon: string, colour: string, title: string, sub: string, chip?: string) => (
    <div className="lr">
      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: colour }}>
        <Ic n={icon} />
      </span>
      <span className="col f1">
        <span className="b">{title}</span>
        <span className="mut f13">{sub}</span>
      </span>
      {chip ? <span className="cp sm busy">{chip}</span> : null}
    </div>
  );
  return (
    <>
      <div className="ph" style={{ height: "180px" }}>
        <img src={v.photo ?? media(v.step.img ?? v.quest.img)} alt="" style={{ objectPosition: "center" }} />
        <div className="scr dk" />
        {v.score != null ? <span className="cp glass mono" style={{ position: "absolute", right: "12px", top: "12px" }}>{v.score.toFixed(2)}</span> : null}
        <span className="b f14" style={{ position: "absolute", left: "14px", right: "14px", bottom: "12px" }}>{v.step.title}</span>
      </div>
      <div className="card">
        {row("check", "#d4ff3a", `${v.step.proofLabel} sent`, v.sentAt)}
        {v.score != null
          ? row("info", "#ffc83a", "The automatic check was not sure", `It scored ${v.score.toFixed(2)}, which is not enough to pass on its own.`)
          : row("info", "#ffc83a", "This kind of proof is checked by a person", v.link ?? "Public posts always go to a moderator.")}
        {row("eye", "#4cd3ff", "A person takes a look", "A moderator approves or rejects it from the console.", "In review")}
        {row("gift", "#a9a3c9", "Reward", `+${fmt(v.step.xp)} XP for the step if it passes. The quest pays +${fmt(v.quest.xp)} XP and ${fmt(v.quest.points)} points when complete.`)}
      </div>
      <div className="card" style={{ padding: "14px 16px" }}>
        <div className="rw g12">
          <Ic n="bell" c="#d4ff3a" />
          <span className="f14 f1">Nothing more to do. The answer arrives in your inbox.</span>
        </div>
      </div>
    </>
  );
}

/* ---------- outcome: failed ---------- */

export function FailedBody({ v }: { v: FailedView }) {
  return (
    <>
      <div className="card" style={{ padding: "16px", borderColor: "#ff5a5a" }}>
        <div className="rw g12">
          <span className="it" style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#ff5a5a", color: "#100c24" }}>
            <Ic n="x" />
          </span>
          <span className="col f1">
            <span className="b f17">{v.title}</span>
            <span className="mut f14">{v.body}</span>
          </span>
        </div>
        {v.place ? (
          <>
            <div className="rel hid" style={{ height: "130px", borderRadius: "16px", marginTop: "14px" }}>
              <svg aria-hidden="true" viewBox="0 0 342 130" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                <rect width="342" height="130" fill="#151031" />
                <path d="M212 0 C239 23 335 21 342 44 L342 0 Z" fill="#1a2552" />
                <path d="M-10 39 C103 34 171 65 352 60" stroke="#221c47" strokeWidth="10" fill="none" />
                <path d="M123 -10 C137 52 103 91 144 140" stroke="#221c47" strokeWidth="8" fill="none" />
                <path d="M-10 101 C137 91 239 117 352 96" stroke="#1d1840" strokeWidth="6" fill="none" />
                <path d="M253 39 C239 72 274 104 246 140" stroke="#1d1840" strokeWidth="6" fill="none" />
              </svg>
              <span style={{ position: "absolute", left: `${v.place.x}%`, top: `${v.place.y}%`, width: "70px", height: "70px", margin: "-35px 0 0 -35px", borderRadius: "99px", border: "2px dashed #d4ff3a", background: "rgba(212,255,58,.12)" }} />
              <span style={{ position: "absolute", left: `${v.place.x}%`, top: `${v.place.y}%`, width: "34px", height: "34px", margin: "-17px 0 0 -17px" }}>
                <img src={media(v.place.img)} alt="" style={{ width: "34px", height: "34px", borderRadius: "99px", objectFit: "cover", border: "3px solid #d4ff3a", boxSizing: "border-box" }} />
              </span>
            </div>
            <Link className="rw g8 f13 mut" href="/map" style={{ marginTop: "10px" }}>
              <Ic n="pin" s={15} />
              <span className="f1">
                {v.place.name}
                {v.place.radius ? `, inside ${v.place.radius} m` : ""}
              </span>
              <Ic n="chev" s={15} />
            </Link>
          </>
        ) : null}
      </div>
      {v.step ? (
        <div className="rw g12">
          <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
            <Ic n="info" />
          </span>
          <span className="col f1">
            <span className="b">{v.step.title}</span>
            <span className="mut f13">
              {v.step.proofLabel}
              {v.tries > 0 ? `. ${v.tries} failed ${v.tries === 1 ? "try" : "tries"} so far.` : ""}
            </span>
          </span>
        </div>
      ) : null}
      {v.onFail.message || v.onFail.rules.length ? (
        <>
          <span className="lab">If a proof fails on this quest</span>
          <div className="card" style={{ padding: "14px 16px" }}>
            <div className="col g6">
              {v.onFail.message ? <span className="f14">{v.onFail.message}</span> : null}
              {v.onFail.rules.map((r) => (
                <span key={r.key} className="rw jb f13">
                  <span className="mut" style={{ textTransform: "capitalize" }}>{r.key}</span>
                  <span className="sb">{r.value}</span>
                </span>
              ))}
            </div>
          </div>
        </>
      ) : null}
      <span className="lab">Other reasons a proof can fail</span>
      <div className="card">
        {v.others.map((o) => (
          <div key={o.code} className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
              <Ic n="help" />
            </span>
            <span className="col f1">
              <span className="b">{o.title}</span>
              <span className="mut f13">{o.body}</span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- season: chapters (events.data.chapters) ---------- */

export function SeasonChapters({ v }: { v: SeasonView }) {
  if (!v.chapters.length) return null;
  const pos = { position: "absolute", left: "8px", top: "8px" } as const;
  return (
    <div className="gr c3" style={{ gap: "10px" }}>
      {v.chapters.map((c) => (
        <div key={c.name} className="ph" style={{ height: "118px", borderRadius: "18px", ...(c.status === "now" ? { boxShadow: "0 0 0 2px #d4ff3a" } : {}) }}>
          <img src={media(c.img)} alt="" style={{ objectPosition: "center" }} />
          <div className="scr" />
          {c.status === "done" ? (
            <span className="cp sm lime" style={pos}>Done</span>
          ) : c.status === "now" ? (
            <span className="cp sm cream" style={pos}>Now</span>
          ) : (
            <span className="cp sm glass" style={pos}>
              <Ic n="lock" s={12} />
              {c.month}
            </span>
          )}
          <span className="col" style={{ position: "absolute", left: "10px", right: "8px", bottom: "8px" }}>
            <span className="f11" style={{ color: "#d9d4ee" }}>{c.month}</span>
            <span className="dsp f17">{c.name}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- streak: the month as doors, from the fan's quest_completions days ---------- */

export function StreakMonth({ v }: { v: StreakView }) {
  return (
    <div className="gr c4" style={{ gap: "8px" }}>
      {v.month.map((d) => (
        <span key={d.key} className={"door" + (d.done ? " done" : d.isToday ? " now" : " lock")}>
          {d.done ? (
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          ) : d.future ? (
            <Ic n="lock" s={16} />
          ) : null}
          <span className={d.done || d.future ? "f11" : "mono f16"}>{d.num}</span>
        </span>
      ))}
    </div>
  );
}

export { H2 };
