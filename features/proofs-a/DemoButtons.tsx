"use client";
import { useTransition } from "react";
import { submitStep } from "@/features/proofs/actions";

type Mode = "pass" | "review" | "fail";
const LABEL: Record<Mode, string> = { pass: "Simulate a pass", review: "Send to review", fail: "Simulate a fail" };

/** Demo helper (DEMO_HINTS=1): force the outcome when the device cannot do the real thing. */
export function DemoButtons({ stepId, modes = ["pass"], note }: { stepId: string; modes?: Mode[]; note?: string }) {
  const [pending, start] = useTransition();
  return (
    <div className="sq-demo">
      <div className="rw g8" style={{ flexWrap: "wrap" }}>
        <span className="f1">{note ?? "Demo: no device needed"}</span>
        {modes.map((m) => (
          <button key={m} type="button" className={"bt sm sec" + (pending ? " off" : "")} disabled={pending} onClick={() => start(() => submitStep(stepId, { demo: m }))}>
            {LABEL[m]}
          </button>
        ))}
      </div>
    </div>
  );
}
