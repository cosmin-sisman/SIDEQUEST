"use client";
import { useActionState, useState } from "react";
import { Ic, P } from "@/features/crew/ui";
import { createBrandQuest, type BuilderState } from "./actions";
import type { BuilderData } from "./queries";

const TEMPLATES = [
  { v: "qr_scan", t: "Scan at the stand", s: "A code on your counter.", c: "#4cd3ff", d: P.scan },
  { v: "hidden_code", t: "Hunt for a code", s: "Hidden under a cap or on a cup.", c: "#8c6bff", d: P.star },
  { v: "limited_drop", t: "Limited drop", s: "A small stock, first come.", c: "#ffc83a", d: P.gift },
  { v: "gps_geofence", t: "Be at a place", s: "Fans check in where you are.", c: "#ff5b3a", d: P.pin },
  { v: "photo_ai", t: "Photo with the product", s: "A photo that is checked.", c: "#d4ff3a", d: P.box },
  { v: "crew_scan", t: "Scanned by your crew", s: "Your crew confirms it.", c: "#4cd3ff", d: P.person },
  { v: "partner_payment", t: "Buy and get", s: "A purchase unlocks a reward.", c: "#d4ff3a", d: P.bolt },
  { v: "timed_quiz", t: "Timed quiz", s: "Three questions against the clock.", c: "#8c6bff", d: P.clock },
  { v: "live_moment", t: "Live moment", s: "Open only while the moment runs.", c: "#ff5b3a", d: P.cal },
];

/** The partner quest form (phone: stacked; desktop: templates, fields, live preview). */
export function BuilderForm({ data, wide = false }: { data: BuilderData; wide?: boolean }) {
  const [state, action, pending] = useActionState<BuilderState, FormData>(createBrandQuest, null);
  const [proof, setProof] = useState("qr_scan");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [prize, setPrize] = useState("");
  const [place, setPlace] = useState("");
  const placeName = data.places.find((p) => p.id === place)?.name;

  const templates = (
    <div className="card" style={{ padding: "12px" }}>
      <div className="rw jb" style={{ padding: "4px 4px 10px" }}>
        <span className="b">How fans prove it</span>
        <span className="mut f12">{`${TEMPLATES.length} for partners`}</span>
      </div>
      <div className={wide ? "col g8" : "gr c2"} style={wide ? undefined : { gap: "8px" }}>
        {TEMPLATES.map((t) => (
          <label key={t.v} className="rw g10" style={{ padding: "10px", borderRadius: "14px", cursor: "pointer", background: proof === t.v ? "#262050" : undefined, boxShadow: proof === t.v ? "inset 0 0 0 1.5px #d4ff3a" : "inset 0 0 0 1px #3a3368" }}>
            <input type="radio" name="proof_type" value={t.v} checked={proof === t.v} onChange={() => setProof(t.v)} style={{ position: "absolute", opacity: 0, width: 1, height: 1 }} />
            <span className="it" style={{ width: "34px", height: "34px", borderRadius: "10px", background: t.c, color: "#100c24", flexShrink: 0 }}>
              <Ic d={t.d} size={16} />
            </span>
            <span className="col f1" style={{ minWidth: 0 }}>
              <span className="b f13">{t.t}</span>
              {wide ? <span className="mut f12">{t.s}</span> : null}
            </span>
          </label>
        ))}
      </div>
    </div>
  );

  const fields = (
    <>
      <div className="fld">
        <span className="lab">Name</span>
        <label className="inp on">
          <input className="f1" name="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Name of the quest" maxLength={60} required style={{ width: "100%" }} />
        </label>
      </div>
      <div className="fld">
        <span className="lab">What fans read</span>
        <label className="inp area">
          <textarea className="f1" name="summary" value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="One or two lines about what to do" rows={2} maxLength={180} required style={{ width: "100%", resize: "none" }} />
        </label>
      </div>
      {proof === "timed_quiz" ? (
        <div className="card col g12" style={{ padding: "16px" }}>
          <div className="rw jb g12">
            <span className="b f16">Three questions</span>
            <label className="rw g6 f13 mut">
              Seconds
              <input className="mono" type="number" name="quiz_seconds" min={15} max={300} defaultValue={60} style={{ width: "64px", background: "transparent", color: "#f7f3ea", border: "1px solid #3a3368", borderRadius: "8px", padding: "4px 6px" }} />
            </label>
          </div>
          {[1, 2, 3].map((n) => (
            <div key={n} className="fld">
              <span className="lab">{`Question ${n}`}</span>
              <label className="inp md">
                <input className="f1" name={`q${n}`} placeholder="What you ask" maxLength={120} required style={{ width: "100%" }} />
              </label>
              {[1, 2, 3].map((o) => (
                <label key={o} className="inp md">
                  <input type="radio" name={`q${n}_answer`} value={o - 1} defaultChecked={o === 1} aria-label={`Option ${o} is the right answer`} style={{ accentColor: "#d4ff3a" }} />
                  <input className="f1" name={`q${n}_o${o}`} placeholder={`Option ${o}`} maxLength={60} required style={{ width: "100%" }} />
                </label>
              ))}
            </div>
          ))}
          <span className="mut f13">Mark the right option of each question. Fans pass with two of three.</span>
        </div>
      ) : null}
      {proof === "live_moment" ? (
        <p className="mut f13">Fans can claim it only while a live moment runs for this quest. The organizer or the artist starts it from their side.</p>
      ) : null}
      <div className="gr c2">
        <div className="fld">
          <span className="lab">Where</span>
          <label className="inp md">
            <Ic d={P.pin} stroke="#a9a3c9" size={16} />
            <select className="f1" name="place_id" value={place} onChange={(e) => setPlace(e.target.value)} style={{ width: "100%" }}>
              <option value="">Anywhere at the event</option>
              {data.places.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="fld">
          <span className="lab">Repeats</span>
          <label className="inp md">
            <select className="f1" name="form" defaultValue="collection" style={{ width: "100%" }}>
              <option value="collection">Once per fan</option>
              <option value="daily">Every day</option>
              <option value="weekly">Every week</option>
            </select>
          </label>
        </div>
        <div className="fld">
          <span className="lab">Starts</span>
          <label className="inp md">
            <Ic d={P.cal} stroke="#a9a3c9" size={16} />
            <input className="f1" type="datetime-local" name="starts_at" style={{ width: "100%", colorScheme: "dark" }} />
          </label>
        </div>
        <div className="fld">
          <span className="lab">Ends</span>
          <label className="inp md">
            <Ic d={P.cal} stroke="#a9a3c9" size={16} />
            <input className="f1" type="datetime-local" name="ends_at" style={{ width: "100%", colorScheme: "dark" }} />
          </label>
        </div>
        <div className="fld">
          <span className="lab">XP</span>
          <label className="inp md">
            <input className="f1 mono" type="number" name="xp" min={0} max={500} defaultValue={40} required style={{ width: "100%" }} />
          </label>
        </div>
        <div className="fld">
          <span className="lab">Points</span>
          <label className="inp md">
            <input className="f1 mono" type="number" name="points" min={0} max={500} defaultValue={25} required style={{ width: "100%" }} />
          </label>
        </div>
      </div>
      <div className="card col g12" style={{ padding: "16px" }}>
        <div className="rw jb">
          <span className="b">Prize</span>
          <span className="mut f13">You bring the stock</span>
        </div>
        <div className="fld">
          <label className="inp md">
            <Ic d={P.gift} stroke="#a9a3c9" size={16} />
            <input className="f1" name="prize" value={prize} onChange={(e) => setPrize(e.target.value)} placeholder="What the fan gets" maxLength={60} required style={{ width: "100%" }} />
          </label>
        </div>
        <div className="gr c2">
          <div className="fld">
            <span className="lab">Stock</span>
            <label className="inp md">
              <Ic d={P.box} stroke="#a9a3c9" size={16} />
              <input className="f1 mono" type="number" name="stock" min={1} max={100000} defaultValue={50} required style={{ width: "100%" }} />
            </label>
          </div>
          <div className="fld">
            <span className="lab">Points when it runs out</span>
            <label className="inp md">
              <input className="f1 mono" type="number" name="fallback" min={0} max={1000} defaultValue={25} style={{ width: "100%" }} />
            </label>
          </div>
        </div>
      </div>
      <div className="card col g10" style={{ padding: "16px", borderColor: "#d4ff3a" }}>
        <span className="b f16">Send it for approval</span>
        <span className="mut f13">{`${data.organizer} checks every partner quest before fans see it.`}</span>
        {state?.error ? <p className="err" role="alert">{state.error}</p> : null}
        <button type="submit" className="bt full md" disabled={pending}>
          <Ic d={P.send} />
          {pending ? "Sending" : "Send to the organizer"}
        </button>
      </div>
    </>
  );

  if (!wide) {
    return (
      <form action={action} className="col g14">
        <input type="hidden" name="brand" value={data.brand} />
        {templates}
        {fields}
      </form>
    );
  }
  const tpl = TEMPLATES.find((t) => t.v === proof)!;
  return (
    <form action={action} style={{ display: "grid", gridTemplateColumns: "288px minmax(0,1fr) 300px", gap: "32px", alignItems: "start", padding: "28px 36px 40px" }}>
      <input type="hidden" name="brand" value={data.brand} />
      <div className="col g16">{templates}</div>
      <div className="col g20">
        <div className="col g6">
          <h1 className="dsp f36">Fill in the details</h1>
          <p className="mut f16">A few fields and a prize. The organizer does the rest.</p>
        </div>
        {fields}
      </div>
      <div className="col g12" style={{ position: "sticky", top: "24px" }}>
        <div className="card col g10" style={{ padding: "18px", borderRadius: "26px" }}>
          <span className="cp sm coral" style={{ alignSelf: "flex-start" }}>{data.brand}</span>
          <span className="dsp f24" style={{ overflowWrap: "anywhere" }}>{title || "Name of the quest"}</span>
          <span className="mut f14" style={{ overflowWrap: "anywhere" }}>{summary || "What fans read shows up here."}</span>
          <span className="rw g8 f13 sb">
            <Ic d={tpl.d} size={16} />
            {tpl.t}
          </span>
          <span className="rw g8 f13 sb">
            <Ic d={P.pin} size={16} />
            {placeName ?? "Anywhere at the event"}
          </span>
          <span className="rw g8 f13 sb lime">
            <Ic d={P.gift} size={16} />
            {prize || "The prize"}
          </span>
        </div>
        <span className="mut f13 tc">How the quest card reads to a fan</span>
      </div>
    </form>
  );
}
