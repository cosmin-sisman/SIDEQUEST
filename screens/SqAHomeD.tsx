import Link from "next/link";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { endMoment, startMoment } from "@/features/brand/actions";
import type { ArtistData } from "@/features/brand/queries";
import { dayLabel, hhmm, Ic, Logo, P } from "@/features/crew/ui";
import { Countdown } from "@/features/wall/Live";

export type AHomeProps = { a: ArtistData; staffName: string };

export function nextSet(a: ArtistData) {
  const now = Date.now();
  return a.sets.find((s) => s.endsAt && new Date(s.endsAt).getTime() > now) ?? a.sets[a.sets.length - 1] ?? null;
}

export function MomentPanel({ a }: { a: ArtistData }) {
  if (a.active) {
    return (
      <div className="card lime col g12" style={{ padding: "22px" }}>
        <span className="f13 sb rw g6">
          <span className="live red" />
          Your live moment is on
        </span>
        <span className="dsp f32">{a.active.title}</span>
        <div className="rw g24">
          <span className="col">
            <span className="mono f44" style={{ lineHeight: 1 }}><Countdown to={a.active.endsAt} /></span>
            <span className="f13 sb">left</span>
          </span>
          <span className="col">
            <span className="mono f44" style={{ lineHeight: 1 }}>{fmt(a.active.caught)}</span>
            <span className="f13 sb">fans caught it</span>
          </span>
        </div>
        <form action={endMoment}>
          <input type="hidden" name="id" value={a.active.id} />
          <button type="submit" className="bt dark full">
            <Ic d={P.x} />
            End now
          </button>
        </form>
      </div>
    );
  }
  return (
    <form action={startMoment} className="card lime col g12" style={{ padding: "22px" }}>
      <input type="hidden" name="artist" value={a.artist} />
      <input type="hidden" name="quest_id" value={a.quest?.id ?? ""} />
      <span className="f13 sb rw g6">
        <Ic d={P.bolt} size={16} />
        Your live moment
      </span>
      <span className="dsp f32">{a.quest?.title ?? "Start a live moment"}</span>
      <span className="f14 sb">
        {a.quest
          ? `Press it when the moment starts. Fans in the crowd can catch it with their phone until the timer ends. It pays ${a.quest.xp} XP.`
          : "No live quest is tied to live moments yet. You can still start one: it shows on the wall."}
      </span>
      <div className="rw g8">
        <label className="inp md f1" style={{ background: "rgba(16,12,36,.12)", borderColor: "rgba(16,12,36,.35)", color: "#100c24", minWidth: 0 }}>
          <input className="f1" name="title" placeholder="What is the moment" maxLength={60} required aria-label="Title of the moment" style={{ width: "100%" }} />
        </label>
        <label className="inp md" style={{ background: "rgba(16,12,36,.12)", borderColor: "rgba(16,12,36,.35)", color: "#100c24", width: "104px" }}>
          <input className="mono" type="number" name="minutes" min={1} max={60} defaultValue={2} required aria-label="Minutes" style={{ width: "36px" }} />
          <span className="f13 sb">min</span>
        </label>
      </div>
      <button type="submit" className="bt dark full">
        <Ic d={P.bolt} />
        Start the moment
      </button>
    </form>
  );
}

export function PastMoments({ a }: { a: ArtistData }) {
  if (!a.past.length) return <p className="mut f13">No moment yet. Your first one shows up here with the number of fans who caught it.</p>;
  return (
    <>
      {a.past.map((m, i) => (
        <div key={m.id} className="rw jb g12" style={{ padding: "10px 0", borderTop: i ? "1px solid #2a2450" : undefined }}>
          <span className="col" style={{ minWidth: 0 }}>
            <span className="b f14 el">{m.title}</span>
            <span className="mut f12">{`${dayLabel(m.startsAt)} at ${hhmm(m.startsAt)}`}</span>
          </span>
          <span className="mono f22 lime">{fmt(m.caught)}</span>
        </div>
      ))}
    </>
  );
}

export function Sets({ a }: { a: ArtistData }) {
  if (!a.sets.length) return <p className="mut f13">No set in the schedule yet.</p>;
  return (
    <>
      {a.sets.map((s, i) => (
        <div key={s.id} className="rw jb g12" style={{ padding: "10px 0", borderTop: i ? "1px solid #2a2450" : undefined }}>
          <span className="col" style={{ minWidth: 0 }}>
            <span className="b f14 el">{s.stage ?? "Stage"}</span>
            <span className="mut f12">{s.genre ?? "Set"}</span>
          </span>
          <span className="mono f13">{s.startsAt ? `${dayLabel(s.startsAt).slice(0, 3)} ${hhmm(s.startsAt)}${s.endsAt ? ` to ${hhmm(s.endsAt)}` : ""}` : ""}</span>
        </div>
      ))}
    </>
  );
}

// Design: design-ref/SqAHomeD.dc.html (desktop, 1440)
export default function SqAHomeD({ a, staffName }: AHomeProps) {
  const set = nextSet(a);
  const when = set?.startsAt ? `${set.stage ?? "Stage"}, ${hhmm(set.startsAt)}` : "No set scheduled";
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "100vh" }}>
        <aside className="cside" style={{ position: "sticky", top: 0, alignSelf: "start", height: "100vh", boxSizing: "border-box" }}>
          <span style={{ padding: "6px 10px 16px", display: "block" }}>
            <Logo box={28} font={18} />
          </span>
          <span className="rw g10" style={{ padding: "8px 10px", borderRadius: "14px", background: "#1b1638", border: "1px solid #3a3368", marginBottom: "6px" }}>
            <img className="th" src={media(set?.img)} alt="" style={{ width: "34px", height: "34px", borderRadius: "10px", objectPosition: "center", background: "#262050" }} />
            <span className="col f1">
              <span className="b f14">{a.artist}</span>
              <span className="mut f12">{when}</span>
            </span>
          </span>
          <span className="cnavl">{a.artist}</span>
          <Link className="cnav on" href="/artist">
            <Ic d={P.bolt} />
            Tonight
            {a.active ? <span className="live" style={{ marginLeft: "auto" }} /> : null}
          </Link>
          <Link className="cnav" href="/wall">
            <Ic d={P.star} />
            Live wall
          </Link>
          <span className="f1" />
          <Link href="/logout" className="rw g10" style={{ padding: "10px" }} aria-label="Sign out">
            <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ff5b3a", fontSize: "13px" }}>
              {staffName.slice(0, 1).toUpperCase()}
            </span>
            <span className="col f1">
              <span className="b f13">{staffName}</span>
              <span className="mut f12">Artist</span>
            </span>
            <Ic d={P.out} size={16} stroke="#a9a3c9" />
          </Link>
        </aside>
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">Tonight</h1>
              <span className="mut f13">{`${a.day} at ${a.eventName}`}</span>
            </div>
          </header>
          <div className="ccont col g20" style={{ paddingBottom: "28px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 400px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
                <div className="ph" style={{ height: "clamp(180px, 32vh, 300px)" }}>
                  <img src={media(set?.img)} alt="" style={{ objectPosition: "center 30%" }} />
                  <div className="scr" />
                  {a.active ? (
                    <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
                      <span className="live red" />
                      Live moment running
                    </span>
                  ) : null}
                  <div className="col g6" style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px" }}>
                    <h1 className="dsp f64">{a.artist}</h1>
                    <span className="f15" style={{ color: "#d9d4ee" }}>
                      {set?.startsAt ? `${set.stage ?? "Stage"}, ${dayLabel(set.startsAt)} ${hhmm(set.startsAt)}${set.endsAt ? ` to ${hhmm(set.endsAt)}` : ""}` : "No set scheduled"}
                    </span>
                  </div>
                </div>
                <div className="gr c2" style={{ gap: "20px", alignItems: "start" }}>
                  <section className="card" style={{ padding: "18px" }}>
                    <div className="col g2" style={{ marginBottom: "8px" }}>
                      <h2 className="b f16">Earlier moments</h2>
                      <span className="mut f13">Fans who caught each one</span>
                    </div>
                    <PastMoments a={a} />
                  </section>
                  <section className="card" style={{ padding: "18px" }}>
                    <div className="col g2" style={{ marginBottom: "8px" }}>
                      <h2 className="b f16">Your sets</h2>
                      <span className="mut f13">{`From the ${a.eventName} schedule`}</span>
                    </div>
                    <Sets a={a} />
                  </section>
                </div>
              </div>
              <div className="col g20">
                <MomentPanel a={a} />
                <section className="card" style={{ padding: "18px" }}>
                  <h2 className="b f16" style={{ marginBottom: "8px" }}>The quest behind it</h2>
                  {a.quest ? (
                    <div className="col g6">
                      <span className="b f14">{a.quest.title}</span>
                      <span className="mut f13">{a.quest.summary ?? "Fans catch your live moment from the crowd."}</span>
                      <span className="rw g8">
                        <span className="cp sm ok">{`${a.quest.xp} XP`}</span>
                        <span className="cp sm ">{`${a.quest.points} points`}</span>
                      </span>
                    </div>
                  ) : (
                    <p className="mut f13">The organizer has not published a live moment quest yet.</p>
                  )}
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
