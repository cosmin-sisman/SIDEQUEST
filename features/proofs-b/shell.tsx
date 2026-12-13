import type { ReactNode } from "react";
import Link from "next/link";

/** What every proof screen shows around its control. Built on the server by `baseOf` (queries.ts). */
export type Base = {
  stepId: string;
  back: string;
  chip: string;
  formLabel: string;
  questTitle: string;
  questImg: string;
  title: string;
  summary: string;
  xp: number;
  place: string | null;
  reward: string | null;
};

const X = (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
const Tick = (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

function Facts({ base, glass }: { base: Base; glass?: boolean }) {
  const cp = glass ? "cp glass" : "cp";
  return (
    <div className="rw g8" style={{ flexWrap: "wrap", justifyContent: glass ? "center" : undefined }}>
      <span className={`${cp} mono`} style={glass ? undefined : { color: "#d4ff3a" }}>
        +{base.xp} XP
      </span>
      {base.place ? <span className={cp}>{base.place}</span> : null}
      {base.reward ? <span className={cp}>{base.reward}</span> : null}
    </div>
  );
}

/** Phone frame of a proof screen (390). `bg` = full-bleed photo variant (live moment). */
export function ShellM({ base, bg, children }: { base: Base; bg?: string; children: ReactNode }) {
  if (bg) {
    return (
      <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px" }}>
        <img src={bg} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        <div className="scr dk" />
        <div className="rel">
          <div className="mhd">
            <Link className="ib glass" href={base.back} aria-label="Close">
              {X}
            </Link>
            <span className="cp glass">{base.chip}</span>
          </div>
          <div className="px col g8 tc" style={{ paddingTop: "12px" }}>
            <h1 className="dsp f30">{base.title}</h1>
            <span className="f14" style={{ color: "#d9d4ee" }}>
              {base.questTitle}
            </span>
            <Facts base={base} glass />
          </div>
        </div>
        {children}
      </div>
    );
  }
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd">
        <Link className="ib" href={base.back} aria-label="Close">
          {X}
        </Link>
        <span className="cp">{base.chip}</span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <span className="mut f13">{base.questTitle}</span>
        <h1 className="dsp f30">{base.title}</h1>
        {base.summary ? <p className="mut f15">{base.summary}</p> : null}
        <Facts base={base} />
      </div>
      {children}
    </div>
  );
}

/** Desktop frame of a proof screen (1440): quest card + what counts on the left, the control in the modal. */
export function ShellD({ base, rules, children }: { base: Base; rules: string[]; children: ReactNode }) {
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
          <span className="b f16">{base.questTitle}</span>
          <span className="cp">{base.chip}</span>
        </span>
        <Link className="ib" href={base.back} aria-label="Close">
          {X}
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,640px)", gap: "32px", justifyContent: "center", alignItems: "start", padding: "48px 40px 64px" }}>
        <div className="col g16">
          <div className="ph" style={{ height: "210px" }}>
            <img src={base.questImg} alt="" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              {base.formLabel}
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
              +{base.xp} XP
            </span>
            <div className="col g4" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
              <span className="f13" style={{ color: "#d9d4ee" }}>
                {base.formLabel} quest
              </span>
              <h2 className="dsp f26">{base.questTitle}</h2>
            </div>
          </div>
          <div className="card" style={{ padding: "18px" }}>
            <span className="b f16">What counts</span>
            <div className="col g10" style={{ marginTop: "12px" }}>
              {[...rules, base.place ? `Where: ${base.place}.` : "", base.reward ? `Prize for the quest: ${base.reward}.` : ""].filter(Boolean).map((r) => (
                <div className="rw g10 as f14" key={r}>
                  {Tick}
                  <span className="f1 mut">{r}</span>
                </div>
              ))}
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
            <h1 className="dsp f36">{base.title}</h1>
            {base.summary ? <p className="mut f15">{base.summary}</p> : null}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Where a control puts its body and its buttons in each frame. */
export function Slot({ v, body, foot, footClass }: { v: "m" | "d"; body: ReactNode; foot: ReactNode; footClass?: string }) {
  if (v === "m") {
    return (
      <>
        <div className="px" style={{ paddingTop: "20px" }}>
          {body}
        </div>
        <div className={`mfoot ${footClass ?? ""}`}>{foot}</div>
      </>
    );
  }
  return (
    <>
      {body}
      <div className="rw g12">{foot}</div>
    </>
  );
}
