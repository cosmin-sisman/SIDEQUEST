import Link from "next/link";
import type { ReactNode } from "react";
import { media } from "@/lib/media";
import { fmt, LEVELS } from "@/lib/levels";
import { obj } from "@/lib/types";
import { ConfirmButton, Submit } from "@/features/console-b/client";
import { addStep, finishQuest, pickProof, saveBasics, saveProofConfig, saveRewards, saveRules, saveStep } from "./actions";
import type { BuilderData } from "./queries";
import { OptionsEditor, QuizEditor } from "./client";
import { FORMS, PROOF_GROUPS, PROOF_NAME, configFields, fieldValue, wiz } from "./shared";

// The quest builder wizard: the design's frame (ftop with the five steps on desktop, cmtop on the phone), sized to
// the viewport so the header stays put and only the form scrolls. Bodies are shared by both screens.

const STEPS = [
  { n: 1, label: "Basics", path: "" },
  { n: 2, label: "Steps and proofs", path: "steps" },
  { n: 3, label: "Rewards", path: "rewards" },
  { n: 4, label: "Rules", path: "rules" },
  { n: 5, label: "Review", path: "review" },
] as const;
const box = { flex: 1, width: "100%" } as const;
const local = (v?: string | null) => (v ? new Date(v).toISOString().slice(0, 16) : "");
const cap = (v: string) => v.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

type P = BuilderData & { wide?: boolean };
// `fresh` (from the query string after "Add a step"): the step has no proof picked yet, the library asks for one.

function Field({ label, children, area }: { label: string; children: ReactNode; area?: boolean }) {
  return (
    <label className="fld">
      <span className="lab">{label}</span>
      <div className={"inp md" + (area ? " area" : "")}>{children}</div>
    </label>
  );
}
const Check = () => (
  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
const Close = ({ href }: { href: string }) => (
  <Link className="ib sm line" href={href} aria-label="Close">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  </Link>
);

export function WizD({ at, data, children }: { at: number; data: BuilderData; children: ReactNode }) {
  const q = data.quest;
  return (
    <div className="sqa sqd" style={{ width: "100%", height: "100dvh", overflow: "hidden", display: "flex", flexDirection: "column", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop" style={{ flexShrink: 0, gap: "16px", padding: "16px 32px" }}>
        <span className="rw g12" style={{ minWidth: 0 }}>
          <Close href={data.isBrand ? "/brand" : "/console/quests"} />
          {q?.img ? <img className="th" src={media(q.img)} alt="" style={{ width: "36px", height: "36px", borderRadius: "10px", objectPosition: "center" }} /> : null}
          <span className="col" style={{ minWidth: 0 }}>
            <span className="b f14 el">{q?.title ?? "New quest"}</span>
            <span className="mut f12 rw g6">
              {q ? `${cap(q.form)}${q.brand ? `, by ${q.brand}` : ""}` : "Not saved yet"}
              {q ? <span className="cp sm">{cap(q.status)}</span> : null}
            </span>
          </span>
        </span>
        <span className="rw g24">
          {STEPS.map((s) => {
            const done = s.n < at;
            const now = s.n === at;
            const inner = (
              <>
                <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: done ? "#d4ff3a" : now ? "#f7f3ea" : "#262050", color: done || now ? "#100c24" : "#a9a3c9" }}>
                  {done ? <Check /> : s.n}
                </span>
                {s.label}
              </>
            );
            return q ? (
              <Link key={s.n} className={"rw g8 f14 sb " + (done || now ? "" : "mut")} href={wiz(s.path, q.id)}>{inner}</Link>
            ) : (
              <span key={s.n} className={"rw g8 f14 sb " + (now ? "" : "mut")}>{inner}</span>
            );
          })}
        </span>
        <span className="mut f13 sb rw g6">{q ? "Saved as you go" : "Step 1 creates the draft"}</span>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "24px 36px 40px" }}>
        <div className="col g16" style={{ maxWidth: "1120px", margin: "0 auto" }}>{children}</div>
      </div>
    </div>
  );
}

export function WizM({ at, data, children }: { at: number; data: BuilderData; children: ReactNode }) {
  const q = data.quest;
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "32px" }}>
      <div className="cmtop">
        <Close href={data.isBrand ? "/brand" : "/console/quests"} />
        <div className="col f1" style={{ minWidth: 0 }}>
          <span className="dsp f20 el">{q?.title ?? "New quest"}</span>
          <span className="mut f12 el">Step {at} of 5: {STEPS[at - 1].label}</span>
        </div>
        {q ? <span className="cp sm">{cap(q.status)}</span> : null}
      </div>
      <div className="rw g6" style={{ padding: "12px 16px 0" }}>
        {STEPS.map((s) =>
          q ? (
            <Link key={s.n} href={wiz(s.path, q.id)} aria-label={s.label} className="f1" style={{ height: "5px", borderRadius: "9px", background: s.n <= at ? "#d4ff3a" : "#3a3368" }} />
          ) : (
            <span key={s.n} className="f1" style={{ height: "5px", borderRadius: "9px", background: s.n <= at ? "#d4ff3a" : "#3a3368" }} />
          ),
        )}
      </div>
      <div className="col g16" style={{ padding: "16px" }}>{children}</div>
    </div>
  );
}

// ---------- QB1 basics ----------
export function BasicsBody({ quest, images, brands, staff, isBrand, wide }: P) {
  return (
    <form action={saveBasics} className={"gr " + (wide ? "c2" : "")} style={{ gap: "16px", alignItems: "start" }}>
      <input type="hidden" name="id" value={quest?.id ?? ""} />
      <div className="card col g14" style={{ padding: "18px" }}>
        <h2 className="b f16" style={{ margin: 0 }}>What is this quest</h2>
        <Field label="Title"><input name="title" defaultValue={quest?.title ?? ""} required maxLength={80} placeholder="A short name fans will remember" style={box} /></Field>
        <Field label="Summary"><input name="summary" defaultValue={quest?.summary ?? ""} maxLength={160} placeholder="One line on the quest card" style={box} /></Field>
        <Field label="Story" area><textarea name="story" defaultValue={quest?.story ?? ""} rows={4} placeholder="The story the fan reads when they open it" style={{ ...box, resize: "vertical" }} /></Field>
        <Field label="Brand">
          {isBrand ? (
            <input name="brand" value={staff.brand ?? ""} readOnly style={box} />
          ) : (
            <>
              <input name="brand" defaultValue={quest?.brand ?? ""} list="qb-brands" placeholder="None, run by the organiser" style={box} />
              <datalist id="qb-brands">{brands.map((b) => <option key={b} value={b} />)}</datalist>
            </>
          )}
        </Field>
      </div>
      <div className="col g16">
        <div className="card col g12" style={{ padding: "18px" }}>
          <h2 className="b f16" style={{ margin: 0 }}>Form</h2>
          <div className="gr c3" style={{ gap: "8px" }}>
            {FORMS.map((f) => (
              <label key={f} className="card rw g8" style={{ padding: "10px 12px", borderRadius: "14px", cursor: "pointer" }}>
                <input type="radio" name="form" value={f} defaultChecked={(quest?.form ?? "daily") === f} style={{ accentColor: "#d4ff3a" }} />
                <span className="sb f14">{cap(f)}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="card col g12" style={{ padding: "18px" }}>
          <h2 className="b f16" style={{ margin: 0 }}>Cover image</h2>
          {images.length === 0 ? <span className="mut f13">No images in the library yet. The quest uses a plain cover.</span> : null}
          <div className="gr" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(84px, 1fr))", gap: "8px", maxHeight: "200px", overflowY: "auto" }}>
            {images.map((img, i) => (
              <label key={img} style={{ position: "relative", cursor: "pointer" }}>
                <img className="th" src={media(img)} alt="" style={{ width: "100%", aspectRatio: "1", borderRadius: "14px", display: "block" }} />
                <input type="radio" name="img" value={img} defaultChecked={quest?.img ? quest.img === img : i === 0} aria-label={`Cover image ${i + 1}`} style={{ position: "absolute", top: "8px", left: "8px", accentColor: "#d4ff3a" }} />
              </label>
            ))}
          </div>
        </div>
        <div className="rw g10" style={{ justifyContent: "flex-end" }}>
          <Submit className="bt md">{quest ? "Save and continue to steps" : "Create draft and continue"}</Submit>
        </div>
      </div>
    </form>
  );
}

// ---------- QB2 steps ----------
export function StepsBody({ quest, steps, places, wide }: P) {
  const id = quest!.id;
  return (
    <>
      {steps.length === 0 ? <div className="card dash mut f14" style={{ padding: "18px", textAlign: "center" }}>No steps yet. A quest needs at least one.</div> : null}
      {steps.map((st, i) => {
        const fields = configFields(st.proof_type);
        const cfg = obj(st.config);
        const missing = fields.filter((f) => f.required && (cfg[f.key] === undefined || cfg[f.key] === "" || (Array.isArray(cfg[f.key]) && cfg[f.key].length === 0)));
        return (
          <form key={st.id} action={saveStep} className="card col g12" style={{ padding: "16px" }}>
            <input type="hidden" name="id" value={id} />
            <input type="hidden" name="step" value={st.id} />
            <div className="rw g10" style={{ flexWrap: "wrap" }}>
              <span className="stn done" style={{ width: "32px", height: "32px" }}>{i + 1}</span>
              <span className="cp sm vio">{PROOF_NAME[st.proof_type] ?? "No proof yet"}</span>
              {missing.length ? <span className="cp sm busy">Proof needs setting up</span> : <span className="cp sm ok">Proof ready</span>}
              <span className="f1" />
              <button type="submit" name="intent" value="up" className="bt xs line" disabled={i === 0} aria-label="Move up">Up</button>
              <button type="submit" name="intent" value="down" className="bt xs line" disabled={i === steps.length - 1} aria-label="Move down">Down</button>
              <ConfirmButton className="bt xs dline" name="intent" value="remove" message={`Remove step ${i + 1}?`}>Remove</ConfirmButton>
            </div>
            <div className={"gr " + (wide ? "c2" : "")} style={{ gap: "10px" }}>
              <Field label="Title"><input name="title" defaultValue={st.title} required style={box} /></Field>
              <Field label="What the fan has to do"><input name="summary" defaultValue={st.summary ?? ""} style={box} /></Field>
              <Field label="Place">
                <select name="place_id" defaultValue={st.place_id ?? ""} style={box}>
                  <option value="">Anywhere</option>
                  {places.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </Field>
              <Field label="XP for this step"><input name="xp" type="number" min={0} defaultValue={st.xp} style={box} /></Field>
            </div>
            <div className="rw g10" style={{ justifyContent: "flex-end" }}>
              <button type="submit" name="intent" value="proof" className="bt sm sec">Choose proof</button>
              <Submit className="bt sm" name="intent" value="save">Save step</Submit>
            </div>
          </form>
        );
      })}
      <div className="rw g10 jb" style={{ flexWrap: "wrap" }}>
        <form action={addStep}>
          <input type="hidden" name="id" value={id} />
          <Submit className="bt md sec">Add a step</Submit>
        </form>
        <Link className="bt md" href={wiz("rewards", id)}>Continue to rewards</Link>
      </div>
    </>
  );
}

// ---------- QBLib proof library ----------
export function LibBody({ quest, step, steps, wide, fresh }: P) {
  const id = quest!.id;
  if (!step) {
    return (
      <div className="card col g12" style={{ padding: "18px" }}>
        <h2 className="b f16" style={{ margin: 0 }}>Pick the step this proof is for</h2>
        {steps.length === 0 ? <span className="mut f14">This quest has no steps yet.</span> : null}
        {steps.map((s, i) => (
          <Link key={s.id} className="rw g10 f14" href={wiz("proofs", id, `&step=${encodeURIComponent(s.id)}`)} style={{ padding: "8px 0", borderTop: "1px solid #2a2450" }}>
            <span className="stn" style={{ width: "30px", height: "30px" }}>{i + 1}</span>
            <span className="sb f1 el">{s.title}</span>
            <span className="cp sm vio">{PROOF_NAME[s.proof_type] ?? "No proof yet"}</span>
          </Link>
        ))}
        <Link className="bt sm sec" href={wiz("steps", id)} style={{ alignSelf: "flex-start" }}>Back to steps</Link>
      </div>
    );
  }
  const fields = fresh ? [] : configFields(step.proof_type);
  const cfg = obj(step.config);
  return (
    <div className="gr" style={{ gap: "16px", alignItems: "start", gridTemplateColumns: wide ? "minmax(0,1fr) 380px" : undefined }}>
      <div className="col g16">
        <div className="col g2">
          <h2 className="dsp f20" style={{ margin: 0 }}>Proof library</h2>
          <span className="mut f13">{fresh ? "Pick how fans prove step" : "Proof for step"} {steps.findIndex((s) => s.id === step.id) + 1}: {step.title}</span>
        </div>
        {PROOF_GROUPS.map((g) => (
          <section key={g.group} className="col g8">
            <span className="lab">{g.group}</span>
            <div className={"gr " + (wide ? "c3" : "c2")} style={{ gap: "8px" }}>
              {g.items.map((it) => (
                <form key={it.type} action={pickProof}>
                  <input type="hidden" name="id" value={id} />
                  <input type="hidden" name="step" value={step.id} />
                  <input type="hidden" name="type" value={it.type} />
                  <button type="submit" className={"card col g4" + (!fresh && step.proof_type === it.type ? " sel" : "")} style={{ padding: "12px 14px", borderRadius: "16px", textAlign: "left", width: "100%", height: "100%", color: "inherit" }}>
                    <span className="b f14">{it.name}</span>
                    <span className="mut f12">{it.text}</span>
                  </button>
                </form>
              ))}
            </div>
          </section>
        ))}
      </div>
      <form action={saveProofConfig} className="card col g12" style={{ padding: "18px", position: wide ? "sticky" : undefined, top: 0 }}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="step" value={step.id} />
        <div className="col g2">
          <h2 className="b f16" style={{ margin: 0 }}>{fresh ? "Pick a proof" : PROOF_NAME[step.proof_type] ?? "Pick a proof"}</h2>
          <span className="mut f13">{fresh ? "Choose a proof type from the library. Its settings show up here." : fields.length ? "Set what counts as a pass. Fans never see these values." : "Nothing to set up for this proof."}</span>
        </div>
        {fields.map((f) => (
          <div key={f.key} className="col g4">
            {f.key === "questions" ? (
              <div className="col g8"><span className="lab">{f.label}</span><QuizEditor initial={cfg.questions} /></div>
            ) : f.key === "options" ? (
              <div className="col g8"><span className="lab">{f.label}</span><OptionsEditor initial={cfg.options} /></div>
            ) : (
            <Field label={f.label} area={f.kind === "area"}>
              {f.kind === "area" ? (
                <textarea name={`cfg_${f.key}`} defaultValue={fieldValue(cfg, f)} rows={4} required={f.required} style={{ ...box, resize: "vertical" }} />
              ) : (
                <input name={`cfg_${f.key}`} type={f.kind} step={f.step} min={f.kind === "number" ? 0 : undefined} defaultValue={fieldValue(cfg, f)} required={f.required} style={box} />
              )}
            </Field>
            )}
            {f.hint && f.key !== "questions" && f.key !== "options" ? <span className="mut f12">{f.hint}</span> : null}
          </div>
        ))}
        <div className="rw g10" style={{ justifyContent: "flex-end" }}>
          <Link className="bt sm sec" href={wiz("steps", id)}>Back to steps</Link>
          {fresh ? null : <Submit className="bt sm">Save proof</Submit>}
        </div>
      </form>
    </div>
  );
}

// ---------- QB3 rewards ----------
export function RewardsBody({ quest, rewards, places, wide }: P) {
  const q = quest!;
  return (
    <form action={saveRewards} className={"gr " + (wide ? "c2" : "")} style={{ gap: "16px", alignItems: "start" }}>
      <input type="hidden" name="id" value={q.id} />
      <div className="card col g14" style={{ padding: "18px" }}>
        <h2 className="b f16" style={{ margin: 0 }}>What the fan earns</h2>
        <div className="gr c2" style={{ gap: "12px" }}>
          <Field label="XP for finishing"><input name="xp" type="number" min={0} defaultValue={q.xp} style={box} /></Field>
          <Field label="Points for the shop"><input name="points" type="number" min={0} defaultValue={q.points} style={box} /></Field>
        </div>
        <Field label="Prize">
          <select name="reward_id" defaultValue={q.reward_id ?? ""} style={box}>
            <option value="">No prize, XP and points only</option>
            {rewards.map((r) => <option key={r.id} value={r.id}>{r.name} ({fmt(r.stock)} of {fmt(r.stock_total)} left)</option>)}
          </select>
        </Field>
        <div className="rw g10 jb" style={{ flexWrap: "wrap" }}>
          <Link className="bt sm sec" href={wiz("steps", q.id)}>Back</Link>
          <Submit className="bt md" name="intent" value="save">Save and continue to rules</Submit>
        </div>
      </div>
      <div className="card col g12" style={{ padding: "18px" }}>
        <div className="col g2">
          <h2 className="b f16" style={{ margin: 0 }}>Or create a new prize</h2>
          <span className="mut f13">It is added to rewards and picked for this quest.</span>
        </div>
        <Field label="Name"><input name="new_name" placeholder="What the fan collects" style={box} /></Field>
        <div className="gr c2" style={{ gap: "12px" }}>
          <Field label="Stock"><input name="new_stock" type="number" min={0} defaultValue={50} style={box} /></Field>
          <Field label="Hold (minutes)"><input name="new_hold" type="number" min={1} defaultValue={30} style={box} /></Field>
          <Field label="Pickup place">
            <select name="new_pickup" defaultValue="" style={box}>
              <option value="">Not set</option>
              {places.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </Field>
          <Field label="Points if stock runs out"><input name="new_fallback" type="number" min={0} defaultValue={100} style={box} /></Field>
        </div>
        <button type="submit" name="intent" value="create" className="bt sm sec" style={{ alignSelf: "flex-start" }}>Create prize and pick it</button>
      </div>
    </form>
  );
}

// ---------- QB4 rules ----------
const TOGGLES = [
  { key: "one_per_fan", name: "One completion per fan", text: "Per day or week for repeating quests." },
  { key: "gps_check", name: "Check the location", text: "The phone has to be near the place of the step." },
  { key: "device_limit", name: "One account per device", text: "Flags several accounts on the same phone." },
  { key: "rate_limit", name: "Slow down retries", text: "Stops rapid guessing of codes." },
  { key: "manual_review", name: "A person checks borderline proofs", text: "They land in moderation instead of failing." },
];
export function RulesBody({ quest, wide }: P) {
  const q = quest!;
  const anti = obj(q.anti_cheat);
  const req = obj(q.requires);
  const fail = obj(q.on_fail);
  return (
    <form action={saveRules} className={"gr " + (wide ? "c2" : "")} style={{ gap: "16px", alignItems: "start" }}>
      <input type="hidden" name="id" value={q.id} />
      <div className="col g16">
        <div className="card col g12" style={{ padding: "18px" }}>
          <h2 className="b f16" style={{ margin: 0 }}>When it runs</h2>
          <div className="gr c2" style={{ gap: "12px" }}>
            <Field label="Starts"><input type="datetime-local" name="starts_at" defaultValue={local(q.starts_at)} style={box} /></Field>
            <Field label="Ends"><input type="datetime-local" name="ends_at" defaultValue={local(q.ends_at)} style={box} /></Field>
          </div>
          <div className="gr c2" style={{ gap: "12px" }}>
            <Field label="Level needed">
              <select name="req_level" defaultValue={typeof req.level === "string" ? req.level : ""} style={box}>
                <option value="">Any level</option>
                {LEVELS.map((l) => <option key={l.name} value={l.name}>{l.name}</option>)}
              </select>
            </Field>
            <Field label="Quest to finish first (id)"><input name="req_quest" defaultValue={typeof req.quest === "string" ? req.quest : ""} placeholder="None" style={box} /></Field>
          </div>
        </div>
        <div className="card col g12" style={{ padding: "18px" }}>
          <h2 className="b f16" style={{ margin: 0 }}>When a proof fails</h2>
          <Field label="What the fan reads" area><textarea name="fail_copy" defaultValue={typeof fail.copy === "string" ? fail.copy : ""} rows={3} placeholder="A kind line that tells them what to try" style={{ ...box, resize: "vertical" }} /></Field>
          <div className="gr c2" style={{ gap: "12px" }}>
            <Field label="Retries"><input name="fail_retries" type="number" min={0} defaultValue={Number(fail.retries ?? 3)} style={box} /></Field>
            <Field label="Wait between tries (minutes)"><input name="fail_cooldown" type="number" min={0} defaultValue={Number(fail.cooldown_minutes ?? 0)} style={box} /></Field>
          </div>
        </div>
      </div>
      <div className="card col" style={{ padding: "8px 18px 18px" }}>
        <h2 className="b f16" style={{ margin: "10px 0 4px" }}>Fair play</h2>
        {TOGGLES.map((t) => (
          <label key={t.key} className="rw jb g12 f14" style={{ padding: "10px 0", borderTop: "1px solid #2a2450", cursor: "pointer" }}>
            <span className="col f1">
              <span className="sb">{t.name}</span>
              <span className="mut f12">{t.text}</span>
            </span>
            <input type="checkbox" name={`anti_${t.key}`} defaultChecked={anti[t.key] === true} style={{ width: "22px", height: "22px", accentColor: "#d4ff3a" }} />
          </label>
        ))}
        <div className="rw g10 jb" style={{ marginTop: "14px", flexWrap: "wrap" }}>
          <Link className="bt sm sec" href={wiz("rewards", q.id)}>Back</Link>
          <Submit className="bt md">Save and review</Submit>
        </div>
      </div>
    </form>
  );
}

// ---------- QB5 review ----------
export function ReviewBody({ quest, steps, rewards, places, problems, isBrand, wide }: P) {
  const q = quest!;
  const reward = rewards.find((r) => r.id === q.reward_id);
  const place = new Map(places.map((p) => [p.id, p.name]));
  const anti = Object.entries(obj(q.anti_cheat)).filter(([, v]) => v === true).map(([k]) => cap(k));
  const note = obj(q.data).review_note;
  const day = (v?: string | null) => (v ? new Date(v).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest" }) : "not set");
  return (
    <div className="gr" style={{ gap: "16px", alignItems: "start", gridTemplateColumns: wide ? "minmax(0,1fr) 360px" : undefined }}>
      <div className="col g16">
        <div className="card rw g14" style={{ padding: "16px", alignItems: "flex-start" }}>
          {q.img ? <img className="th" src={media(q.img)} alt="" style={{ width: "84px", height: "84px", borderRadius: "16px" }} /> : null}
          <div className="col g4 f1">
            <span className="dsp f20">{q.title}</span>
            <span className="mut f13">{cap(q.form)}{q.brand ? `, by ${q.brand}` : ""}</span>
            {q.summary ? <span className="f14">{q.summary}</span> : null}
            <div className="rw g6" style={{ flexWrap: "wrap", marginTop: "4px" }}>
              <span className="cp sm lime">{fmt(q.xp)} XP</span>
              <span className="cp sm sun">{fmt(q.points)} points</span>
              <span className="cp sm line">{reward ? `Prize: ${reward.name}` : "No prize"}</span>
            </div>
          </div>
        </div>
        <div className="card col g10" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ margin: 0 }}>{steps.length} steps</h2>
          {steps.map((s, i) => (
            <div key={s.id} className="rw g10 f14" style={{ padding: "8px 0", borderTop: "1px solid #2a2450" }}>
              <span className="stn done" style={{ width: "30px", height: "30px" }}>{i + 1}</span>
              <span className="col f1" style={{ minWidth: 0 }}>
                <span className="sb el">{s.title}</span>
                <span className="mut f12 el">{s.place_id ? place.get(s.place_id) ?? "Unknown place" : "Anywhere"} · {fmt(s.xp)} XP</span>
              </span>
              <span className="cp sm vio">{PROOF_NAME[s.proof_type] ?? "No proof"}</span>
            </div>
          ))}
        </div>
        <div className="card col g6 f14" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ margin: 0 }}>Rules</h2>
          <span><span className="mut">Runs: </span>{day(q.starts_at)} to {day(q.ends_at)}</span>
          <span><span className="mut">Fair play: </span>{anti.length ? anti.join(", ") : "no extra checks"}</span>
          <span><span className="mut">On fail: </span>{obj(q.on_fail).copy || "default copy"}, {Number(obj(q.on_fail).retries ?? 3)} retries</span>
        </div>
      </div>
      <form action={finishQuest} className="card col g12" style={{ padding: "18px", position: wide ? "sticky" : undefined, top: 0 }}>
        <input type="hidden" name="id" value={q.id} />
        <h2 className="b f16" style={{ margin: 0 }}>{problems.length ? "Not ready yet" : "Ready to go"}</h2>
        {typeof note === "string" && note ? <span className="card rai f13" style={{ padding: "10px 12px" }}><span className="mut">Organiser note: </span>{note}</span> : null}
        {problems.length === 0 ? (
          <span className="ok">{isBrand ? "Everything checks out. The organiser approves it before fans see it." : "Everything checks out. Fans see it as soon as you publish."}</span>
        ) : (
          problems.map((p) => <span key={p} className="err">{p}</span>)
        )}
        {problems.length ? <Link className="bt sm sec" href={wiz("steps", q.id)}>Fix the steps</Link> : null}
        <div className="rw g10" style={{ flexWrap: "wrap" }}>
          <button type="submit" name="intent" value="draft" className="bt md sec">Save draft</button>
          <button type="submit" name="intent" value="publish" className="bt md" disabled={problems.length > 0}>{isBrand ? "Send for approval" : q.status === "live" ? "Publish changes" : "Publish"}</button>
        </div>
      </form>
    </div>
  );
}
