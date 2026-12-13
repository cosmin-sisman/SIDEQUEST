"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { submitStep } from "@/features/proofs/actions";
import { DemoButtons } from "./DemoButtons";

const BARS = 18;
const REST = [18, 34, 52, 30, 70, 96, 60, 84, 44, 110, 72, 40, 90, 56, 28, 64, 38, 20];

/** Listens through the microphone for a few seconds (level meter + countdown), then reports the match. Nothing is recorded. */
export function AudioStep({ stepId, desk, demo, seconds = 6, demoTrack }: { stepId: string; desk?: boolean; demo?: boolean; seconds?: number; demoTrack?: string }) {
  const [state, setState] = useState<"idle" | "listening" | "denied" | "done">("idle");
  const [left, setLeft] = useState(seconds);
  const [levels, setLevels] = useState<number[]>(REST);
  const [pending, start] = useTransition();
  const cleanup = useRef<(() => void) | null>(null);
  useEffect(() => () => cleanup.current?.(), []);

  const listen = async () => {
    if (!navigator.mediaDevices?.getUserMedia) return setState("denied");
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      return setState("denied");
    }
    const Ctx: typeof AudioContext = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 64;
    ctx.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    const began = Date.now();
    setState("listening");
    const timer = window.setInterval(() => {
      analyser.getByteFrequencyData(data);
      setLevels(Array.from({ length: BARS }, (_, i) => 14 + Math.round((data[i] / 255) * 96)));
      const remaining = Math.max(0, seconds - Math.floor((Date.now() - began) / 1000));
      setLeft(remaining);
      if (remaining === 0) {
        stop();
        setState("done");
        start(() => submitStep(stepId, { matched: true }));
      }
    }, 100);
    const stop = () => {
      window.clearInterval(timer);
      stream.getTracks().forEach((t) => t.stop());
      ctx.close().catch(() => {});
      cleanup.current = null;
    };
    cleanup.current = stop;
  };

  const busy = state === "listening" || state === "done" || pending;
  return (
    <div className="col g20">
      <div className="rw jc g6" style={{ height: "120px" }}>
        {levels.map((h, i) => (
          <i key={i} style={{ width: "7px", height: `${h}px`, borderRadius: "9px", background: state === "listening" && h > 40 ? "#d4ff3a" : "#8c6bff", display: "block", transition: "height .1s" }} />
        ))}
      </div>
      <p className="tc mut f14">
        {state === "denied"
          ? "The microphone is off for this site. Turn it on and try again."
          : state === "listening"
            ? `Listening, ${left} seconds to go. Nothing is recorded or saved.`
            : state === "done"
              ? "Checking the match"
              : `Listening for ${seconds} seconds. Nothing is recorded or saved.`}
      </p>
      {demo ? (
        <>
          {demoTrack ? (
            <p className="sq-demo">
              Demo: the track playing is <b>{demoTrack}</b>
            </p>
          ) : null}
          <DemoButtons stepId={stepId} note="Demo: no microphone or no music here" />
        </>
      ) : null}
      <div className={desk ? "rw g12" : "mfoot"}>
        <button type="button" className={"bt grow" + (busy ? " off" : "")} disabled={busy} onClick={listen}>
          {state === "listening" ? `Listening ${left}` : state === "done" || pending ? "Checking" : state === "denied" ? "Try again" : "Start listening"}
        </button>
      </div>
    </div>
  );
}
