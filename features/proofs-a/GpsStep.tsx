"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { submitStep } from "@/features/proofs/actions";
import { DemoButtons } from "./DemoButtons";

/** Reads the device position and sends it; the server checks the distance to the place. */
export function GpsStep({ stepId, desk, demo, placeName, radius }: { stepId: string; desk?: boolean; demo?: boolean; placeName?: string | null; radius?: number | null }) {
  const [state, setState] = useState<"idle" | "locating" | "denied" | "error">("idle");
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [pending, start] = useTransition();
  const busy = state === "locating" || pending;
  const locate = () => {
    if (!("geolocation" in navigator)) return setState("error");
    setState("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setAccuracy(Math.round(pos.coords.accuracy));
        start(() => submitStep(stepId, { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: Math.round(pos.coords.accuracy) }));
      },
      (err) => setState(err.code === err.PERMISSION_DENIED ? "denied" : "error"),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 },
    );
  };
  return (
    <div className="col g12">
      <div className="rel hid" style={{ height: desk ? "240px" : "300px", borderRadius: "26px", background: "#1b1638" }}>
        <span style={{ position: "absolute", left: "50%", top: "50%", width: "200px", height: "200px", margin: "-100px 0 0 -100px", borderRadius: "999px", background: "rgba(212,255,58,.14)", border: "2px dashed #d4ff3a" }} />
        <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: "14px", height: "14px", margin: "-7px 0 0 -7px", borderRadius: "99px", background: "#4cd3ff", boxShadow: "0 0 0 5px rgba(76,211,255,.22), 0 0 0 3px #100c24" }} />
        {accuracy !== null ? (
          <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
            Accuracy {accuracy} m
          </span>
        ) : null}
        {radius ? (
          <span className="cp glass" style={{ position: "absolute", right: "12px", top: "12px" }}>
            Within {radius} m
          </span>
        ) : null}
      </div>
      <div className="card" style={{ padding: "16px" }}>
        <div className="col g4">
          <span className="b f17">
            {state === "denied" ? "Location is off for this site" : state === "error" ? "We could not read your location" : busy ? "Checking where you are" : placeName ? `Be at ${placeName}` : "Be at the spot"}
          </span>
          <span className="mut f14">
            {state === "denied" ? (
              <>
                Turn location on for this site and try again. <Link href="/states/no-permission" style={{ color: "#d4ff3a" }}>How to turn it on</Link>
              </>
            ) : state === "error" ? (
              "Step outside or move a little, then try again."
            ) : (
              `We read your position once${radius ? ` and check it is within ${radius} m` : ""}. It is not stored.`
            )}
          </span>
        </div>
      </div>
      {demo ? <DemoButtons stepId={stepId} note="Demo: not at the venue" /> : null}
      <div className={desk ? "rw g12" : "mfoot"}>
        <button type="button" className={"bt grow" + (busy ? " off" : "")} disabled={busy} onClick={locate}>
          {busy ? "Checking" : state === "idle" ? "Check my location" : "Try again"}
        </button>
      </div>
    </div>
  );
}
