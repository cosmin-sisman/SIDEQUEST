import Link from "next/link";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { Ico } from "./icons";
import { Empty, xpText } from "./ui";
import type { SearchData } from "./queries";

/** Result groups of /search, shared by the phone and the desktop screen (design: lab + card of .lr rows). */
export function SearchResults({ d, cols }: { d: SearchData; cols?: boolean }) {
  if (!d.q) return <span className="mut f14">Type a quest, a place, an artist or a prize.</span>;
  if (!d.count) return <Empty title={`Nothing found for "${d.q}"`} text="Check the spelling or try one of the suggestions." href="/quests" cta="Browse all quests" />;
  const groups = [
    d.quests.length ? (
      <div key="q" className="col g10">
        <span className="lab">Quests</span>
        <div className="card">
          {d.quests.map((q) => (
            <Link key={q.id} className="lr" href={q.href}>
              <img className="th" src={media(q.img)} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="b">{q.title}</span>
                <span className="mut f13">{[q.formLabel, q.brand, q.complete ? "done" : q.total > 1 ? `${q.done} of ${q.total}` : null].filter(Boolean).join(", ")}</span>
              </span>
              {xpText(q) ? <span className="mono lime f13">{xpText(q)}</span> : null}
            </Link>
          ))}
        </div>
      </div>
    ) : null,
    d.places.length ? (
      <div key="p" className="col g10">
        <span className="lab">Places</span>
        <div className="card">
          {d.places.map((p) => (
            <Link key={p.id} className="lr" href={p.href}>
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                <Ico k="i16" s={20} />
              </span>
              <span className="col f1">
                <span className="b">{p.name}</span>
                <span className="mut f13">{p.sub}</span>
              </span>
              <Ico k="i6" s={18} c="#a9a3c9" />
            </Link>
          ))}
        </div>
      </div>
    ) : null,
    d.shows.length ? (
      <div key="s" className="col g10">
        <span className="lab">Artists</span>
        <div className="card">
          {d.shows.map((s) => (
            <Link key={s.id} className="lr" href={s.href}>
              <img className="th" src={media(s.img)} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="b">{s.artist}</span>
                <span className="mut f13">{[s.stage, s.genre].filter(Boolean).join(", ")}</span>
              </span>
              <span className="mono mut f13">
                {s.dayLabel} {s.time}
              </span>
            </Link>
          ))}
        </div>
      </div>
    ) : null,
    d.rewards.length ? (
      <div key="r" className="col g10">
        <span className="lab">Prizes</span>
        <div className="card">
          {d.rewards.map((r) => (
            <Link key={r.id} className="lr" href={r.href}>
              <img className="th" src={media(r.img)} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="b">{r.name}</span>
                <span className="mut f13">{r.sub}</span>
              </span>
              {r.cost ? <span className="mono lime f13">{fmt(r.cost)} pts</span> : <Ico k="i7" s={18} c="#ffc83a" />}
            </Link>
          ))}
        </div>
      </div>
    ) : null,
    d.people.length ? (
      <div key="f" className="col g10">
        <span className="lab">People</span>
        <div className="card">
          {d.people.map((f) => (
            <Link key={f.id} className="lr" href={f.href}>
              <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: f.colour, fontSize: "16px" }}>
                {f.initial}
              </span>
              <span className="col f1">
                <span className="b">{f.name}</span>
                <span className="mut f13">{f.sub}</span>
              </span>
              <Ico k="i6" s={18} c="#a9a3c9" />
            </Link>
          ))}
        </div>
      </div>
    ) : null,
  ].filter(Boolean);
  return cols ? <div className="gr c2" style={{ alignItems: "start" }}>{groups}</div> : <>{groups}</>;
}
