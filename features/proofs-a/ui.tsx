import Link from "next/link";
import { headers } from "next/headers";
import QRCode from "qrcode";
import type { ReactNode } from "react";
import { media } from "@/lib/media";
import { questHref, stepHref } from "@/lib/routes";
import { fmt } from "@/lib/levels";
import type { ProofData } from "@/features/proofs/load";
import { submitStepForm } from "@/features/proofs/actions";
import { SubmitButton } from "./SubmitButton";

export type P = { d: ProofData };
export const INPUT: React.CSSProperties = { flex: 1, minWidth: 0, background: "transparent", border: "none", outline: "none", color: "inherit", font: "inherit", padding: 0 };

export const stepLabel = (d: ProofData) => `Step ${d.stepNumber} of ${d.steps.length}`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const questLine = (d: ProofData) => `${cap(d.quest.form)} quest${d.quest.brand ? `, by ${d.quest.brand}` : ""}`;
export const cover = (d: ProofData) => d.step.img ?? d.quest.img ?? d.place?.img ?? null;

/** "What counts" lines, all from the step / place / quest / reward rows. */
export function facts(d: ProofData): string[] {
  const out: string[] = [];
  if (Array.isArray(d.cfg.rules)) out.push(...d.cfg.rules.map(String));
  if (d.step.summary) out.push(d.step.summary);
  if (d.place) out.push(`Where: ${d.place.name}${d.place.radius_m ? `, within ${d.place.radius_m} m` : ""}`);
  out.push(`This step gives ${fmt(d.step.xp)} XP. The whole quest gives ${fmt(d.quest.xp)} XP and ${fmt(d.quest.points)} points.`);
  if (d.reward) out.push(`Reward: ${d.reward.name}`);
  return out;
}

const X = (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const Check = ({ color = "currentColor", size = 16 }: { color?: string; size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

function Review() {
  return (
    <div className="card" style={{ padding: "16px" }}>
      <div className="col g10">
        <span className="b f17">Your proof is in review</span>
        <span className="mut f14">A person is checking it. You get a message as soon as it is done.</span>
        <Link className="bt sec" href="/quests">
          Back to quests
        </Link>
      </div>
    </div>
  );
}

/** Phone frame of a proof screen. `photo`: full-bleed step image behind the content (camera style screens). */
export function PhoneShell({ d, title, sub, photo, children }: P & { title?: string; sub?: ReactNode; photo?: boolean; children: ReactNode }) {
  const img = photo ? cover(d) : null;
  const glass = img ? " glass" : "";
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      {img ? <img src={media(img)} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} /> : null}
      {img ? <div className="scr dk" /> : null}
      <div className="rel">
        <div className="mhd" style={{}}>
          <Link className={"ib" + glass} href={questHref(d.quest)} aria-label="Close">
            {X}
          </Link>
          <span className={"cp" + glass}>{stepLabel(d)}</span>
        </div>
        <div className={"px col g8" + (img ? " tc" : "")} style={{ paddingTop: img ? "12px" : "18px" }}>
          <h1 className="dsp f30">{title ?? d.step.title}</h1>
          {sub ? <p className={img ? "f15" : "mut f15"}>{sub}</p> : null}
          <p className="mut f13">
            {d.quest.title} · <span className="mono">+{fmt(d.step.xp)} XP</span>
            {d.reward ? ` · ${d.reward.name}` : ""}
          </p>
        </div>
        <div className="px" style={{ paddingTop: "20px" }}>{d.state === "review" ? <Review /> : children}</div>
      </div>
    </div>
  );
}

/** Desktop frame: quest card + "what counts" on the left, the proof control in the panel on the right. */
export async function DeskShell({ d, title, sub, children }: P & { title?: string; sub?: ReactNode; children: ReactNode }) {
  const img = cover(d);
  // Hand-off: a QR of this very page so the fan can continue on the phone (camera, GPS, NFC live there).
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (/^(localhost|127\.|\[::1\])/.test(host) ? "http" : "https");
  const handoff = await QRCode.toDataURL(`${proto}://${host}${stepHref(d.step)}`, { margin: 0, width: 192, color: { dark: "#100c24", light: "#f7f3ea" } });
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <Link href="/today">
          <span className="rw g10">
            <span className="it" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
              </svg>
            </span>
            <span className="dsp" style={{ fontSize: "20px", color: "#f7f3ea" }}>
              sidequest
            </span>
          </span>
        </Link>
        <span className="rw g12">
          <span className="b f16">{d.quest.title}</span>
          <span className="cp">{stepLabel(d)}</span>
        </span>
        <Link className="ib" href={questHref(d.quest)} aria-label="Close">
          {X}
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,640px)", gap: "32px", justifyContent: "center", alignItems: "start", padding: "48px 40px 64px" }}>
        <div className="col g16">
          <div className="ph" style={{ height: "210px" }}>
            {img ? <img src={media(img)} alt="" style={{ objectPosition: "center" }} /> : null}
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              {stepLabel(d)}
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
              +{fmt(d.step.xp)} XP
            </span>
            <div className="col g4" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
              <span className="f13" style={{ color: "#d9d4ee" }}>
                {questLine(d)}
              </span>
              <h2 className="dsp f26">{d.quest.title}</h2>
            </div>
          </div>
          <div className="card" style={{ padding: "18px" }}>
            <span className="b f16">What counts</span>
            <div className="col g10" style={{ marginTop: "12px" }}>
              {facts(d).map((line, i) => (
                <div className="rw g10 as f14" key={i}>
                  <Check color="#d4ff3a" />
                  <span className="f1 mut">{line}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{ padding: "16px" }}>
            <div className="rw g16">
              <span className="card cream" style={{ padding: "10px", borderRadius: "16px", flexShrink: 0 }}>
                <img src={handoff} alt="QR code that opens this step on your phone" width={96} height={96} style={{ display: "block", width: "96px", height: "96px" }} />
              </span>
              <span className="col f1 g4">
                <span className="b f16">Continues on your phone</span>
                <span className="mut f13">Scan this with your phone camera to open this step there. You can also finish it here.</span>
              </span>
            </div>
          </div>
          <div className="card" style={{ padding: "12px 14px" }}>
            <Link className="rw g12" href="/help">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">Something not working?</span>
                <span className="mut f13">See other ways to prove this step</span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="modal col g24">
          <div className="col g8">
            <h1 className="dsp f36">{title ?? d.step.title}</h1>
            {sub ? <p className="mut f16">{sub}</p> : null}
          </div>
          {d.state === "review" ? <Review /> : children}
        </div>
      </div>
    </div>
  );
}

/** Demo hint with the expected code (only when DEMO_HINTS=1 put it in cfg). */
export function DemoCode({ d }: P) {
  if (!d.cfg.demo || !d.cfg.demoCode) return null;
  return (
    <p className="sq-demo">
      Demo: the code is <b>{d.cfg.demoCode}</b>
    </p>
  );
}

/** A real text field + submit button, posted to submitStepForm (works without client JS). */
export function FieldForm({
  d, desk, name = "code", label, placeholder, cta, type = "text", mono, before, children,
}: P & { desk?: boolean; name?: string; label: string; placeholder?: string; cta: string; type?: string; mono?: boolean; before?: ReactNode; children?: ReactNode }) {
  return (
    <form action={submitStepForm} className="col g14">
      <input type="hidden" name="stepId" value={d.step.id} />
      {before}
      <div className="fld">
        <span className="lab">{label}</span>
        <label className="inp on">
          <input name={name} type={type} required placeholder={placeholder} autoComplete="off" autoCapitalize={type === "url" ? "none" : "characters"} spellCheck={false} className={mono ? "mono" : undefined} style={INPUT} />
        </label>
      </div>
      {children}
      <div className={desk ? "rw g12" : "mfoot"}>
        <SubmitButton>{cta}</SubmitButton>
      </div>
    </form>
  );
}

export function Ticks({ lines }: { lines: string[] }) {
  return (
    <div className="col g10">
      {lines.map((line, i) => (
        <div className="rw g10" key={i}>
          <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24", flexShrink: 0 }}>
            <Check size={14} />
          </span>
          <span className="f15 f1">{line}</span>
        </div>
      ))}
    </div>
  );
}
