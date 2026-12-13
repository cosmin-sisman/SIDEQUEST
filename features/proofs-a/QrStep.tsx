"use client";
import { useState, useTransition, type ReactNode } from "react";
import { submitStep, submitStepForm } from "@/features/proofs/actions";
import { QrScanner, codeFromQr } from "./QrScanner";
import { SubmitButton } from "./SubmitButton";
import { DemoButtons } from "./DemoButtons";

const INPUT: React.CSSProperties = { flex: 1, minWidth: 0, background: "transparent", border: "none", outline: "none", color: "inherit", font: "inherit", padding: 0 };
const corner = (pos: React.CSSProperties, radius: string): React.CSSProperties => ({ ...pos, borderRadius: radius, borderColor: "#d4ff3a" });

/** Scan a code with the camera, or type it. Used by the QR step and as the camera option of the ticket step. */
export function QrStep({
  stepId, desk, demo, demoCode, hint, typeLabel = "Type the code", fieldLabel = "Code", cta = "Check the code", startTyping, extra,
}: { stepId: string; desk?: boolean; demo?: boolean; demoCode?: string; hint?: string; typeLabel?: string; fieldLabel?: string; cta?: string; startTyping?: boolean; extra?: ReactNode }) {
  const [mode, setMode] = useState<"scan" | "type">(startTyping ? "type" : "scan");
  const [camError, setCamError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  return (
    <div className="col g16">
      <div className="sg full">
        <span role="button" tabIndex={0} className={mode === "scan" ? "on" : ""} onClick={() => { setCamError(null); setMode("scan"); }} style={{ cursor: "pointer" }}>
          Scan
        </span>
        <span role="button" tabIndex={0} className={mode === "type" ? "on" : ""} onClick={() => setMode("type")} style={{ cursor: "pointer" }}>
          {typeLabel}
        </span>
      </div>
      {mode === "scan" ? (
        <div className="col g14 ac">
          <div className="rel" style={{ width: "218px", height: "218px", alignSelf: "center" }}>
            <div style={{ position: "absolute", inset: "8px", borderRadius: "12px", overflow: "hidden", background: "#1b1638" }}>
              {pending ? null : (
                <QrScanner
                  onCode={(text) => start(() => submitStep(stepId, { code: codeFromQr(text) }))}
                  onError={(m) => { setCamError(m); setMode("type"); }}
                />
              )}
            </div>
            <span className="vf" style={corner({ left: "0", top: "0", borderRight: "none", borderBottom: "none" }, "16px 0 0 0")} />
            <span className="vf" style={corner({ right: "0", top: "0", borderLeft: "none", borderBottom: "none" }, "0 16px 0 0")} />
            <span className="vf" style={corner({ left: "0", bottom: "0", borderRight: "none", borderTop: "none" }, "0 0 0 16px")} />
            <span className="vf" style={corner({ right: "0", bottom: "0", borderLeft: "none", borderTop: "none" }, "0 0 16px 0")} />
          </div>
          <p className="tc f14" style={{ color: "#d9d4ee" }}>
            {pending ? "Checking the code" : hint ?? "Point the camera at the code."}
          </p>
        </div>
      ) : (
        <form action={submitStepForm} className="col g14">
          <input type="hidden" name="stepId" value={stepId} />
          {camError ? <p className="f14" style={{ color: "#ffc83a" }}>{camError} Type the code instead.</p> : null}
          <div className="fld">
            <span className="lab">{fieldLabel}</span>
            <label className="inp on">
              <input name="code" required autoComplete="off" autoCapitalize="characters" spellCheck={false} className="mono" style={INPUT} />
            </label>
          </div>
          <div className={desk ? "rw g12" : "mfoot"}>
            <SubmitButton>{cta}</SubmitButton>
          </div>
        </form>
      )}
      {extra}
      {demo ? (
        <>
          {demoCode ? (
            <p className="sq-demo">
              Demo: the code is <b>{demoCode}</b>
            </p>
          ) : null}
          <DemoButtons stepId={stepId} note="Demo: no code to scan here" />
        </>
      ) : null}
    </div>
  );
}
