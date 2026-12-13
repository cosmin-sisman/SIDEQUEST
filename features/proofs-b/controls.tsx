"use client";
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { submitStep } from "@/features/proofs/actions";
import { browserClient } from "@/lib/supabase/browser";
import { QrScanner, codeFromQr } from "@/features/proofs-a/QrScanner";
import { challengeFriend } from "./actions";
import { Slot } from "./shell";

type V = "m" | "d";
type Common = { v: V; stepId: string; demo: boolean };
type P<T> = Common & T;

function useSubmit(stepId: string) {
  const [pending, start] = useTransition();
  const go = (proof: Record<string, unknown> = {}) =>
    start(async () => {
      await submitStep(stepId, proof);
    });
  return { pending, go };
}

/** Both the phone and the desktop copy are in the page; only the one on screen should run timers. */
const shown = (el: HTMLElement | null) => !!el && el.offsetParent !== null;
const clock = (s: number) => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, "0")}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;
/** A time of day in the timezone of the event, not of the browser. */
const EVENT_TZ = "Europe/Bucharest";
const timeIn = (iso: string, tz?: string | null) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz || EVENT_TZ });
const Ico = ({ d, c = "#d4ff3a" }: { d: string; c?: string }) => (
  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: c }}>
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  </span>
);
const bare = { background: "none", border: "0", outline: "none", color: "inherit", font: "inherit", width: "100%" } as const;

function Demo({ on, pending, go, children }: { on: boolean; pending: boolean; go: (p: Record<string, unknown>) => void; children?: ReactNode }) {
  if (!on) return null;
  return (
    <div className="sq-demo rw g10">
      <span className="f1">{children ?? "Demo helper: pass this step without the device."}</span>
      <button type="button" className="bt xs sec" disabled={pending} onClick={() => go({ demo: "pass" })}>
        Simulate
      </button>
    </div>
  );
}

const Info = ({ children }: { children: ReactNode }) => (
  <div className="rw g10 f13 mut as">
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7.500v.5" />
    </svg>
    <span className="f1">{children}</span>
  </div>
);

/* ---------- timed quiz ---------- */
export type QuizProps = P<{ questions: { q: string; options: string[] }[]; seconds: number; pass: number; demoAnswers?: number[] }>;
export function QuizGame({ v, stepId, demo, questions, seconds, pass, demoAnswers }: QuizProps) {
  const { pending, go } = useSubmit(stepId);
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [ms, setMs] = useState(0);
  const st = useRef({ answers: [] as number[], t0: 0, sent: false, pick: null as number | null, i: 0, go });
  st.current.go = go;
  st.current.pick = pick;
  st.current.i = i;
  const finish = () => {
    const s = st.current;
    if (s.sent) return;
    s.sent = true;
    if (s.pick !== null) s.answers[s.i] = s.pick;
    s.go({ answers: Array.from(s.answers, (a) => a ?? -1), ms: s.t0 ? Date.now() - s.t0 : 0 });
  };
  useEffect(() => {
    if (!questions.length) return;
    const id = setInterval(() => {
      const s = st.current;
      if (s.sent || !shown(ref.current)) return;
      if (!s.t0) s.t0 = Date.now();
      const el = Date.now() - s.t0;
      setMs(el);
      if (el >= seconds * 1000) finish();
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds, questions.length]);
  const left = Math.max(0, seconds - Math.floor(ms / 1000));
  const q = questions[i];
  const C = 201.1;
  const lock = () => {
    if (pick === null) return;
    st.current.answers[i] = pick;
    if (i + 1 < questions.length) {
      setI(i + 1);
      setPick(null);
    } else finish();
  };
  if (!q) {
    return (
      <Slot
        v={v}
        body={
          <div className="card" style={{ padding: "16px" }}>
            <span className="mut f14">This quiz has no questions yet.</span>
          </div>
        }
        foot={
          <Link className="bt grow sec" href="/quests">
            Back to quests
          </Link>
        }
      />
    );
  }
  return (
    <Slot
      v={v}
      body={
        <div className="col g20" ref={ref}>
          <div className="rw g12">
            <div className="f1">
              <div className="rw" style={{ gap: "5px" }}>
                {questions.map((_, k) => (
                  <i className="f1" key={k} style={{ height: "8px", borderRadius: "99px", background: k <= i ? "#d4ff3a" : "#262050" }} />
                ))}
              </div>
            </div>
            <span className="mono f14 mut">
              {i + 1}/{questions.length}
            </span>
          </div>
          <div className="rw g16" style={{ marginTop: "8px" }}>
            <span className="rel" style={{ width: "72px", height: "72px", display: "block", flexShrink: 0 }}>
              <svg aria-hidden="true" width="72" height="72">
                <circle cx="36.0" cy="36.0" r="32.0" fill="none" stroke="#262050" strokeWidth="8" />
                <circle cx="36.0" cy="36.0" r="32.0" fill="none" stroke="#ffc83a" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${((left / Math.max(1, seconds)) * C).toFixed(1)} ${C}`} transform="rotate(-90 36.0 36.0)" />
              </svg>
              <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <span className="mono f20">
                  {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
                </span>
              </span>
            </span>
            <h2 className={`dsp ${v === "d" ? "f30" : "f24"} f1`}>{q.q}</h2>
          </div>
          <div className="gr c2" style={{ gap: "10px" }}>
            {q.options.map((o, k) => (
              <button type="button" key={k} onClick={() => setPick(k)} aria-pressed={pick === k} className={`card ${pick === k ? "sel " : ""}col g6`} style={{ padding: v === "d" ? "22px" : "16px", borderRadius: "20px", textAlign: "left", color: "inherit", cursor: "pointer" }}>
                <span className="mono f12 mut">{"ABCDEFGH"[k]}</span>
                <span className="dsp f28">{o}</span>
              </button>
            ))}
          </div>
          <p className="mut f13 tc">
            {pass} of {questions.length} right is enough. {seconds} seconds for the whole quiz.
          </p>
          {demo && demoAnswers ? (
            <div className="sq-demo">
              Demo helper: the right answer here is <b>{"ABCDEFGH"[demoAnswers[i]] ?? "?"}</b>
            </div>
          ) : null}
        </div>
      }
      foot={
        <button type="button" className={`bt grow${pick === null || pending ? " off" : ""}`} disabled={pick === null || pending} onClick={lock}>
          {pending ? "Checking" : pick === null ? "Pick an answer" : `Lock in ${"ABCDEFGH"[pick]}`}
        </button>
      }
    />
  );
}

/* ---------- photo clue ---------- */
export type ClueProps = P<{ img: string; places: { id: string; name: string; kind: string }[]; hint: string | null; demoCode?: string }>;
export function CluePick({ v, stepId, demo, img, places, hint, demoCode }: ClueProps) {
  const { pending, go } = useSubmit(stepId);
  const [place, setPlace] = useState("");
  const [code, setCode] = useState("");
  const ready = !!place || code.trim().length > 0;
  return (
    <Slot
      v={v}
      body={
        <div className="col g12">
          <div className="ph" style={{ height: "250px" }}>
            <img src={img} alt="The clue: a small part of a place at the event" style={{ objectPosition: "center" }} />
            <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6" />
                <circle cx="8.500" cy="9.500" r="1.500" />
              </svg>
              The clue
            </span>
          </div>
          {hint ? (
            <div className="card">
              <div className="lr">
                <Ico d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                <span className="col f1">
                  <span className="b">Hint: {hint}</span>
                  <span className="mut f13">Free</span>
                </span>
              </div>
            </div>
          ) : null}
          <span className="lab">Where is it?</span>
          {places.length ? (
            <div className="card">
              {places.map((p) => (
                <label className="lr" key={p.id} style={{ cursor: "pointer" }}>
                  <input type="radio" name={`place-${v}`} value={p.id} checked={place === p.id} onChange={() => setPlace(p.id)} style={{ accentColor: "#d4ff3a", width: "18px", height: "18px" }} />
                  <span className="col f1">
                    <span className="b">{p.name}</span>
                    <span className="mut f13">{p.kind}</span>
                  </span>
                </label>
              ))}
            </div>
          ) : (
            <div className="card" style={{ padding: "16px" }}>
              <span className="mut f14">No places on the map yet. Type the code you find there instead.</span>
            </div>
          )}
          <div className="fld">
            <span className="lab">Or type the code you found there</span>
            <div className="inp">
              <input className="f1 mono" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code on the sign" autoCapitalize="characters" autoComplete="off" aria-label="Code found at the place" style={bare} />
            </div>
          </div>
          {demo && demoCode ? (
            <div className="sq-demo">
              Demo helper: the code at the place is <b>{demoCode}</b>
            </div>
          ) : null}
        </div>
      }
      foot={
        <button type="button" className={`bt grow${!ready || pending ? " off" : ""}`} disabled={!ready || pending} onClick={() => go(code.trim() ? { code: code.trim() } : { place_id: place })}>
          {pending ? "Checking" : "I think I am here"}
        </button>
      }
    />
  );
}

/* ---------- live moment ---------- */
type Moment = { id: string; title: string; artist: string | null; starts_at: string; ends_at: string };
export type LiveProps = P<{ live: Moment | null; next: Moment | null; now0: number; tz?: string | null }>;
export function LiveNow({ v, stepId, demo, live, next, now0, tz }: LiveProps) {
  const { pending, go } = useSubmit(stepId);
  const router = useRouter();
  const [now, setNow] = useState(now0);
  const target = live ? Date.parse(live.ends_at) : next ? Date.parse(next.starts_at) : null;
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, []);
  const left = target ? Math.ceil((target - now) / 1000) : 0;
  const flipped = useRef<number | null>(null);
  useEffect(() => {
    if (target && left <= 0 && flipped.current !== target) {
      flipped.current = target;
      router.refresh();
    }
  }, [left, target, router]);
  const m = live ?? next;
  const abs = (top: string, side: string) => (v === "m" ? ({ position: "absolute", left: side, right: side, top } as const) : undefined);
  return (
    <>
      <div className="col ac g6" style={abs("250px", "0")}>
        <span className="f15 sb" style={{ color: "#d9d4ee" }}>
          {live ? `${live.artist ?? live.title} ends in` : next ? `${next.artist ?? next.title} starts in` : "Nothing is live yet"}
        </span>
        <span className={`mono ${live ? "lime " : ""}f96`} style={{ lineHeight: "1" }} suppressHydrationWarning>
          {target ? clock(left) : "--:--"}
        </span>
      </div>
      <div className="col g8" style={abs("440px", "24px")}>
        {m ? (
          <div className="cp glass lg st" style={{ display: "flex" }}>
            {live ? <span className="live red" /> : null}
            <span className="f1">{m.title}</span>
            <span className="mono">{live ? `until ${timeIn(live.ends_at, tz)}` : timeIn(m.starts_at, tz)}</span>
          </div>
        ) : null}
        <p className="tc f14" style={{ color: "#d9d4ee", marginTop: "6px" }}>
          {live ? "You have to be here while it is on. Tap before the countdown ends." : "This screen switches by itself the moment the artist starts it."}
        </p>
        <Demo on={demo && !live} pending={pending} go={go}>
          Demo helper: pass without waiting for an artist to start the moment.
        </Demo>
      </div>
      <div className={v === "m" ? "mfoot clear" : "rw g12"}>
        <button type="button" className={`bt grow${!live || pending ? " off" : ""}`} disabled={!live || pending} onClick={() => go({})}>
          {pending ? "Checking" : live ? "I am here" : next ? `Starts in ${clock(left)}` : "Not live yet"}
        </button>
      </div>
    </>
  );
}

/** Rendered once per page: flips the screen the moment a live moment is started or ended. */
export function LiveWatch() {
  const router = useRouter();
  useEffect(() => {
    const sb = browserClient();
    const ch = sb
      .channel("proof-live-moments")
      .on("postgres_changes", { event: "*", schema: "public", table: "live_moments" }, () => router.refresh())
      .subscribe();
    return () => {
      sb.removeChannel(ch);
    };
  }, [router]);
  return null;
}

/* ---------- limited drop ---------- */
export type DropProps = P<{ img: string; left: number; capacity: number; item: string; fallback: number }>;
export function DropClaim({ v, stepId, img, left, capacity, item, fallback }: DropProps) {
  const { pending, go } = useSubmit(stepId);
  const out = left <= 0;
  return (
    <Slot
      v={v}
      body={
        <div className="col g12">
          <div className="ph" style={{ height: "300px" }}>
            <img src={img} alt={item} style={{ objectPosition: "center" }} />
            <span className={`cp ${out ? "glass" : "coral"}`} style={{ position: "absolute", left: "12px", top: "12px" }}>
              {out ? null : <span className="live red" style={{ background: "#100c24", boxShadow: "none" }} />}
              {out ? "Sold out" : "Live now"}
            </span>
          </div>
          <div className="card" style={{ padding: "16px" }}>
            <div className="rw jb">
              <span className="b f16">
                {left.toLocaleString("en-US")} of {capacity.toLocaleString("en-US")} left
              </span>
              <span className="mut f13">{(capacity - left).toLocaleString("en-US")} claimed</span>
            </div>
            <div style={{ marginTop: "10px" }}>
              <div className="pb" style={{ height: "10px", background: "#262050" }}>
                <i style={{ width: `${capacity ? Math.round((left / capacity) * 100) : 0}%`, background: "#ffc83a" }} />
              </div>
            </div>
          </div>
          <Info>{out ? "Every one of them is claimed. Other quests still have prizes." : fallback > 0 ? `One per fan. If they run out while you claim, you get ${fallback} points instead.` : "One per fan, first come first served."}</Info>
        </div>
      }
      foot={
        out ? (
          <Link className="bt grow sec" href="/quests">
            All claimed. See other quests
          </Link>
        ) : (
          <button type="button" className={`bt grow${pending ? " off" : ""}`} disabled={pending} onClick={() => go({})}>
            {pending ? "Claiming" : "Claim mine"}
          </button>
        )
      }
    />
  );
}

/* ---------- adaptive ---------- */
export type AdaptiveProps = P<{ options: { id: string; title: string; summary: string }[] }>;
export function AdaptivePick({ v, stepId, options }: AdaptiveProps) {
  const { pending, go } = useSubmit(stepId);
  const [choice, setChoice] = useState<string | null>(options[0]?.id ?? null);
  return (
    <Slot
      v={v}
      body={
        <div className="col g14">
          <span className="lab">Pick your own path</span>
          {options.length ? (
            <div className="col g10">
              {options.map((o) => (
                <button type="button" key={o.id} onClick={() => setChoice(o.id)} aria-pressed={choice === o.id} className={`card ${choice === o.id ? "sel " : ""}col g6`} style={{ padding: "16px", borderRadius: "20px", textAlign: "left", color: "inherit", cursor: "pointer" }}>
                  <span className="rw g8">
                    <span className="b f16 f1">{o.title}</span>
                    {choice === o.id ? <span className="cp lime sm">Picked</span> : null}
                  </span>
                  <span className="mut f13">{o.summary}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="card" style={{ padding: "16px" }}>
              <span className="mut f14">No paths to pick from yet.</span>
            </div>
          )}
        </div>
      }
      foot={
        <button type="button" className={`bt grow${!choice || pending ? " off" : ""}`} disabled={!choice || pending} onClick={() => go({ choice })}>
          {pending ? "Saving" : "Take this path"}
        </button>
      }
    />
  );
}

/* ---------- meet someone ---------- */
export type MeetProps = P<{ myCode: string; qr: string; initial: string; colour: string }>;
export function MeetForm({ v, stepId, myCode, qr, initial, colour }: MeetProps) {
  const { pending, go } = useSubmit(stepId);
  const [code, setCode] = useState("");
  const [scan, setScan] = useState(false);
  const ok = code.trim().length >= 3;
  return (
    <form
      style={{ display: "contents" }}
      onSubmit={(e) => {
        e.preventDefault();
        if (ok) go({ code: code.trim() });
      }}
    >
      <Slot
        v={v}
        body={
          <div className="col g14">
            <div className="rw jc g12" style={{ margin: "4px 0" }}>
              <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: colour, fontSize: "23px" }}>
                {initial}
              </span>
              <span className="rw g4">
                {[0, 1, 2, 3].map((k) => (
                  <i key={k} style={{ width: "8px", height: "8px", borderRadius: "9px", background: ok && k < 2 ? "#d4ff3a" : "#3a3368", display: "block" }} />
                ))}
              </span>
              <span className="av" style={{ width: "56px", height: "56px", border: "2px dashed #3a3368", color: "#a9a3c9", fontSize: "23px" }}>
                ?
              </span>
            </div>
            <div className="card cream col ac g8" style={{ padding: "16px", borderRadius: "24px" }}>
              {qr ? <img src={qr} width={150} height={150} alt="Your code as a QR" /> : null}
              <span className="mono f24" style={{ letterSpacing: "2px" }}>
                {myCode || "No code yet"}
              </span>
              <span className="b f14">Your code. They scan it or type it</span>
            </div>
            <div className="fld">
              <span className="lab">Their code</span>
              <div className="inp">
                <input className="f1 mono" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code on their screen" autoCapitalize="characters" autoComplete="off" aria-label="The other person's code" style={bare} />
              </div>
            </div>
            {scan ? (
              <div className="col g8">
                <QrScanner
                  onCode={(raw) => {
                    const c = codeFromQr(raw).trim();
                    setScan(false);
                    if (!c) return;
                    setCode(c);
                    go({ code: c });
                  }}
                  onError={() => setScan(false)}
                />
                <span className="mut f13 tc">Point the camera at the code on their screen.</span>
              </div>
            ) : null}
            <Info>Both of you get the step, and you become friends.</Info>
          </div>
        }
        foot={
          <>
            <button type="button" className="bt sec" disabled={pending} onClick={() => setScan((x) => !x)} aria-pressed={scan}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M8 9h3v3H8zM13 12h3v3h-3z" />
              </svg>
              {scan ? "Stop" : "Scan"}
            </button>
            <button type="submit" className={`bt grow${!ok || pending ? " off" : ""}`} disabled={!ok || pending}>
              {pending ? "Checking" : "We met"}
            </button>
          </>
        }
      />
    </form>
  );
}

/* ---------- friend challenge ---------- */
export type FriendProps = P<{ friends: { id: string; name: string; initial: string; colour: string; level: string }[]; xp: number; points: number }>;
export function FriendPick({ v, stepId, friends, xp, points }: FriendProps) {
  const [pending, start] = useTransition();
  const go = (p: { friend_id: string | null }) =>
    start(async () => {
      if (p.friend_id) await challengeFriend(stepId, p.friend_id);
    });
  const [id, setId] = useState<string | null>(friends[0]?.id ?? null);
  const f = friends.find((x) => x.id === id) ?? null;
  if (!friends.length) {
    return (
      <Slot
        v={v}
        body={
          <div className="card col g8" style={{ padding: "18px" }}>
            <span className="b f16">No friends here yet</span>
            <span className="mut f14">Invite someone or scan a friend at the event, then come back to this step.</span>
          </div>
        }
        foot={
          <Link className="bt grow" href="/invite">
            Invite a friend
          </Link>
        }
      />
    );
  }
  return (
    <Slot
      v={v}
      body={
        <div className="col g16">
          <span className="lab">Who are you bringing?</span>
          <div className="rw g14" style={{ flexWrap: "wrap" }}>
            {friends.map((x) => (
              <button type="button" key={x.id} className="col ac g6" onClick={() => setId(x.id)} aria-pressed={id === x.id} style={{ background: "none", border: "0", color: "inherit", cursor: "pointer", padding: "0" }}>
                <span className="rel">
                  <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: x.colour, fontSize: "23px", boxShadow: id === x.id ? "0 0 0 3px #d4ff3a" : undefined }}>
                    {x.initial}
                  </span>
                </span>
                <span className="f13 sb">{x.name}</span>
                <span className="f12 mut">{x.level}</span>
              </button>
            ))}
            <Link className="col ac g6" href="/invite">
              <span className="av" style={{ width: "56px", height: "56px", border: "2px dashed #3a3368", color: "#a9a3c9" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
              <span className="f13 sb">New</span>
            </Link>
          </div>
          <div className="card">
            <div className="lr">
              <Ico d="M4 6h16v12H4zM4 7l8 6 8-6" />
              <span className="col f1">
                <span className="b">{f ? `${f.name} gets your challenge` : "Pick a friend"}</span>
                <span className="mut f13">A message in their inbox that opens the challenge</span>
              </span>
            </div>
            <div className="lr">
              <Ico c="#ffc83a" d="M12 3l2.600 5.600 6.100.700-4.500 4.200 1.200 6-5.400-3-5.400 3 1.200-6L3.300 9.300l6.100-.700z" />
              <span className="col f1">
                <span className="b">This step is worth</span>
                <span className="mut f13">
                  +{xp} XP{points ? ` and ${points} points for the quest` : ""}
                </span>
              </span>
            </div>
          </div>
        </div>
      }
      foot={
        <button type="button" className={`bt grow${!f || pending ? " off" : ""}`} disabled={!f || pending} onClick={() => go({ friend_id: id })}>
          {pending ? "Sending" : f ? `Challenge ${f.name}` : "Pick a friend"}
        </button>
      }
    />
  );
}

/* ---------- listening ---------- */
export type ListenProps = P<{ seconds: number; track: string | null; artist: string | null; img?: string }>;
export function ListenTimer({ v, stepId, demo, seconds, track, artist, img }: ListenProps) {
  const { pending, go } = useSubmit(stepId);
  const [sec, setSec] = useState(0);
  const [on, setOn] = useState(false);
  const sent = useRef(false);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [on]);
  useEffect(() => {
    if (sec >= seconds && !sent.current) {
      sent.current = true;
      setOn(false);
      go({ seconds: sec });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sec, seconds]);
  const C = 292.2;
  const big = seconds >= 120;
  const show = (s: number) => (big ? Math.floor(s / 60) : s);
  const unit = big ? "min" : "sec";
  return (
    <Slot
      v={v}
      body={
        <div className="col g12">
          <div className="card" style={{ padding: "16px" }}>
            <div className="rw g16">
              <span className="rel" style={{ width: "104px", height: "104px", display: "block", flexShrink: 0 }}>
                <svg aria-hidden="true" width="104" height="104">
                  <circle cx="52.0" cy="52.0" r="46.5" fill="none" stroke="#262050" strokeWidth="11" />
                  <circle cx="52.0" cy="52.0" r="46.5" fill="none" stroke="#d4ff3a" strokeWidth="11" strokeLinecap="round" strokeDasharray={`${(Math.min(1, sec / Math.max(1, seconds)) * C).toFixed(1)} ${C}`} transform="rotate(-90 52.0 52.0)" />
                </svg>
                <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <span className="mono f24">{show(sec)}</span>
                  <span className="mut f12">
                    of {show(seconds)} {unit}
                  </span>
                </span>
              </span>
              <div className="col f1 g6">
                <span className="b f17">{sec >= seconds ? "Done" : `${clock(seconds - sec)} to go`}</span>
                <span className="mut f13">Time counts only while it is playing here.</span>
                <span className={`cp ${on ? "ok" : ""}`} style={{ alignSelf: "flex-start" }}>
                  {on ? "Listening" : sec ? "Paused" : "Not started"}
                </span>
              </div>
            </div>
          </div>
          {track || artist ? (
            <div className="card">
              <div className="lr">
                {img ? <img className="th" src={img} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectPosition: "center" }} /> : null}
                <span className="col f1">
                  <span className="b">{track ?? artist}</span>
                  {track && artist ? <span className="mut f13">{artist}</span> : null}
                </span>
                <span className={`mono f13 ${sec ? "lime" : "mut"}`}>{sec ? clock(sec) : "not yet"}</span>
              </div>
            </div>
          ) : null}
          <Demo on={demo} pending={pending} go={go}>
            Demo helper: pass without listening to the end.
          </Demo>
        </div>
      }
      foot={
        <button type="button" className={`bt grow${pending ? " off" : ""}`} disabled={pending} onClick={() => setOn((x) => !x)}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={on ? "M8 5v14M16 5v14" : "M7 4l13 8-13 8z"} />
          </svg>
          {pending ? "Checking" : on ? "Pause" : sec ? "Keep listening" : "Start listening"}
        </button>
      }
    />
  );
}

/* ---------- movement ---------- */
export type MoveProps = P<{ goal: number }>;
export function MoveCounter({ v, stepId, demo, goal }: MoveProps) {
  const { pending, go } = useSubmit(stepId);
  const [steps, setSteps] = useState(0);
  const [on, setOn] = useState(false);
  const [sensor, setSensor] = useState<"unknown" | "yes" | "no">("unknown");
  const m = useRef({ high: false, last: 0, sent: false });
  const hold = useRef<ReturnType<typeof setInterval> | null>(null);
  const add = (n: number) => setSteps((s) => Math.min(goal, s + n));
  const holdEnd = () => {
    if (hold.current) clearInterval(hold.current);
    hold.current = null;
  };
  const holdStart = () => {
    holdEnd();
    hold.current = setInterval(() => add(25), 180);
  };
  useEffect(() => holdEnd, []);
  useEffect(() => {
    if (!on) return;
    const onMotion = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity;
      if (!a || a.x === null) return;
      setSensor("yes");
      const mag = Math.sqrt((a.x ?? 0) ** 2 + (a.y ?? 0) ** 2 + (a.z ?? 0) ** 2);
      const now = Date.now();
      if (mag > 12.5 && !m.current.high && now - m.current.last > 280) {
        m.current.high = true;
        m.current.last = now;
        setSteps((s) => s + 1);
      } else if (mag < 10.5) m.current.high = false;
    };
    window.addEventListener("devicemotion", onMotion);
    const t = setTimeout(() => setSensor((s) => (s === "unknown" ? "no" : s)), 1500);
    return () => {
      window.removeEventListener("devicemotion", onMotion);
      clearTimeout(t);
    };
  }, [on]);
  useEffect(() => {
    if (steps >= goal && !m.current.sent) {
      m.current.sent = true;
      go({ steps });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [steps, goal]);
  const start = async () => {
    try {
      const DM = typeof DeviceMotionEvent !== "undefined" ? (DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> }) : null;
      if (DM?.requestPermission) await DM.requestPermission();
    } catch {
      setSensor("no");
    }
    setOn(true);
  };
  return (
    <Slot
      v={v}
      body={
        <div className="col g12">
          <div className="card" style={{ padding: "16px" }}>
            <div className="rw jb">
              <span className="b f17">
                {steps.toLocaleString("en-US")} of {goal.toLocaleString("en-US")} steps
              </span>
              <span className="mut f13">{on ? (sensor === "yes" ? "Counting from your phone" : sensor === "no" ? "No motion sensor here" : "Looking for the sensor") : "Not started"}</span>
            </div>
            <div style={{ marginTop: "10px" }}>
              <div className="pb" style={{ height: "10px", background: "#262050" }}>
                <i style={{ width: `${Math.min(100, Math.round((steps / Math.max(1, goal)) * 100))}%`, background: "#d4ff3a" }} />
              </div>
            </div>
          </div>
          <div className="card">
            <div className="lr">
              <Ico d="M13 4a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM7 21l3-6 2-3-1-4 4 2 3 1M10 12l-3 1-1 3M12 12l3 4 1 5" />
              <span className="col f1">
                <span className="b">Count by hand</span>
                <span className="mut f13">25 steps a tap, or hold the button, when the phone cannot count</span>
              </span>
              <button type="button" className="bt xs sec" disabled={pending} onClick={() => add(25)} onPointerDown={holdStart} onPointerUp={holdEnd} onPointerLeave={holdEnd} onPointerCancel={holdEnd}>
                +25 steps
              </button>
            </div>
          </div>
          <Demo on={demo} pending={pending} go={go}>
            Demo helper: pass without walking the distance.
          </Demo>
        </div>
      }
      foot={
        <button type="button" className={`bt grow${pending ? " off" : ""}`} disabled={pending} onClick={() => (on ? setOn(false) : start())}>
          {pending ? "Checking" : on ? "Pause counting" : steps ? "Keep counting" : "Start counting"}
        </button>
      }
    />
  );
}

/* ---------- partner payment ---------- */
export type PayProps = P<{ partner: string | null }>;
export function PayForm({ v, stepId, partner }: PayProps) {
  const { pending, go } = useSubmit(stepId);
  const [receipt, setReceipt] = useState("");
  const [focus, setFocus] = useState(false);
  const chars = receipt.replace(/[\s-]+/g, "").toUpperCase();
  const boxes = Math.max(6, Math.min(12, chars.length));
  const ok = chars.length >= 4;
  return (
    <form
      style={{ display: "contents" }}
      onSubmit={(e) => {
        e.preventDefault();
        if (ok) go({ receipt: receipt.trim() });
      }}
    >
      <Slot
        v={v}
        body={
          <div className="col g18" style={{ gap: "18px" }}>
            <div className="tk" style={{ padding: "16px 18px", borderRadius: "18px", transform: "rotate(-1.5deg)" }}>
              <div className="rw jb f13 sb">
                <span>{partner ?? "Partner receipt"}</span>
                <span className="mono">receipt</span>
              </div>
              <div className="dotl" style={{ margin: "8px 0" }} />
              <div className="rw jb">
                <span className="f12 sb">order number</span>
                <span className="mono f16" style={{ background: "#d4ff3a", padding: "2px 8px", borderRadius: "6px" }}>
                  {receipt.trim().toUpperCase() || "at the bottom"}
                </span>
              </div>
            </div>
            <label className="rel" style={{ display: "block", cursor: "text" }}>
              <div className="rw g8 jc">
                {Array.from({ length: boxes }, (_, k) => (
                  <span key={k} className={`otp mono${focus && k === Math.min(chars.length, boxes - 1) ? " on" : ""}`} style={boxes > 6 ? { flex: "1 1 0", minWidth: "0" } : { width: "48px" }}>
                    {chars[k] ?? ""}
                  </span>
                ))}
              </div>
              <input name="receipt" value={receipt} onChange={(e) => setReceipt(e.target.value.slice(0, 24))} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} autoCapitalize="characters" autoComplete="off" inputMode="text" aria-label="Receipt or order number" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", opacity: 0, border: "0", fontSize: "16px", cursor: "text" }} />
            </label>
            <Info>{partner ? `${partner} confirms the purchase. At least four characters.` : "The partner confirms the purchase. At least four characters."}</Info>
          </div>
        }
        foot={
          <button type="submit" className={`bt grow${!ok || pending ? " off" : ""}`} disabled={!ok || pending}>
            {pending ? "Checking" : "Check the number"}
          </button>
        }
      />
    </form>
  );
}
