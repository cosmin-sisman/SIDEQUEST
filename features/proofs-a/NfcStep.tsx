"use client";
import { useEffect, useState, useTransition } from "react";
import { submitStep, submitStepForm } from "@/features/proofs/actions";
import { SubmitButton } from "./SubmitButton";
import { DemoButtons } from "./DemoButtons";

const INPUT: React.CSSProperties = { flex: 1, minWidth: 0, background: "transparent", border: "none", outline: "none", color: "inherit", font: "inherit", padding: 0 };

/** Web NFC (NDEFReader) where the browser has it; a typed code and the demo button everywhere else. */
export function NfcStep({ stepId, desk, demo, demoCode, qrHref }: { stepId: string; desk?: boolean; demo?: boolean; demoCode?: string; qrHref?: string }) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [state, setState] = useState<"idle" | "waiting" | "denied">("idle");
  const [pending, start] = useTransition();
  useEffect(() => setSupported("NDEFReader" in window), []);
  const scan = async () => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const reader = new (window as any).NDEFReader();
      await reader.scan();
      setState("waiting");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      reader.onreading = (e: any) => {
        let code = "";
        for (const r of e.message?.records ?? []) {
          if (r.recordType === "text" || r.recordType === "url") {
            code = new TextDecoder(r.encoding ?? "utf-8").decode(r.data).trim();
            if (code) break;
          }
        }
        start(() => submitStep(stepId, { code: code || String(e.serialNumber ?? "") }));
      };
    } catch {
      setState("denied");
    }
  };
  return (
    <div className="col g16">
      <div className="col ac g14">
        <span className="glow" style={{ width: "140px", height: "140px", borderRadius: "999px", background: "#d4ff3a", display: "flex", alignItems: "center", justifyContent: "center", alignSelf: "center" }}>
          <svg aria-hidden="true" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 8a8 8 0 0 1 0 8M10 5a12 12 0 0 1 0 14M14 8a8 8 0 0 1 0 8M18 5a12 12 0 0 1 0 14" />
          </svg>
        </span>
        <p className="tc f14" style={{ color: "#d9d4ee" }}>
          {pending
            ? "Checking the tag"
            : supported
              ? state === "waiting"
                ? "Touch the top of your phone to the pad and hold for a second."
                : state === "denied"
                  ? "NFC is off or blocked for this site. Type the code printed next to the pad."
                  : "Start NFC, then touch the top of your phone to the pad."
              : "This browser has no NFC. Type the code printed next to the pad."}
        </p>
        {supported && state !== "denied" ? (
          <button type="button" className={"bt" + (state === "waiting" || pending ? " off" : "")} disabled={state === "waiting" || pending} onClick={scan}>
            {state === "waiting" ? "Waiting for the tag" : "Start NFC"}
          </button>
        ) : null}
      </div>
      <form action={submitStepForm} className="col g14">
        <input type="hidden" name="stepId" value={stepId} />
        <div className="fld">
          <span className="lab">Code on the post</span>
          <label className="inp on">
            <input name="code" required autoComplete="off" autoCapitalize="characters" spellCheck={false} className="mono" style={INPUT} />
          </label>
        </div>
        {demo && demoCode ? (
          <p className="sq-demo">
            Demo: the code is <b>{demoCode}</b>
          </p>
        ) : null}
        <div className={desk ? "rw g12" : "mfoot"}>
          <SubmitButton>Check the code</SubmitButton>
          {qrHref ? (
            <a className="bt sec" href={qrHref}>
              Scan a QR instead
            </a>
          ) : null}
        </div>
      </form>
      {demo ? <DemoButtons stepId={stepId} note="Demo: no NFC tag here" /> : null}
    </div>
  );
}
