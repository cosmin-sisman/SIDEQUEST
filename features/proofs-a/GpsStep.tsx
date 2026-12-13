"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { submitStep } from "@/features/proofs/actions";
import { DemoButtons } from "./DemoButtons";

const metres = (aLat: number, aLng: number, bLat: number, bLng: number) => {
  const r = Math.PI / 180;
  const h = Math.sin(((bLat - aLat) * r) / 2) ** 2 + Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin(((bLng - aLng) * r) / 2) ** 2;
  return Math.round(2 * 6371000 * Math.asin(Math.sqrt(h)));
};
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * Reads the device position. Inside the zone: counts the dwell down on the client, then sends lat / lng
 * (the server checks the distance again). Outside: sends right away so the server answers with the reason.
 */
export function GpsStep({
  stepId, desk, demo, placeName, radius, lat, lng, dwell = 10, img,
}: { stepId: string; desk?: boolean; demo?: boolean; placeName?: string | null; radius?: number | null; lat?: number | null; lng?: number | null; dwell?: number; img?: string | null }) {
  const [state, setState] = useState<"idle" | "locating" | "inside" | "denied" | "error">("idle");
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [dist, setDist] = useState<number | null>(null);
  const [left, setLeft] = useState(dwell);
  const fix = useRef<{ lat: number; lng: number; accuracy: number } | null>(null);
  const sent = useRef(false);
  const [pending, start] = useTransition();
  const busy = state === "locating" || state === "inside" || pending;
  const send = () => {
    const p = fix.current;
    if (!p || sent.current) return;
    sent.current = true;
    start(() => submitStep(stepId, p));
  };
  useEffect(() => {
    if (state !== "inside") return;
    if (left <= 0) return send();
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, left]);
  const locate = () => {
    if (!("geolocation" in navigator)) return setState("error");
    setState("locating");
    sent.current = false;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const acc = Math.round(pos.coords.accuracy);
        fix.current = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: acc };
        setAccuracy(acc);
        const d = typeof lat === "number" && typeof lng === "number" ? metres(pos.coords.latitude, pos.coords.longitude, lat, lng) : null;
        setDist(d);
        const inside = d === null || !radius || d <= radius;
        if (inside && dwell > 0) {
          setLeft(dwell);
          setState("inside");
        } else send();
      },
      (err) => setState(err.code === err.PERMISSION_DENIED ? "denied" : "error"),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 },
    );
  };
  const C = 2 * Math.PI * 36;
  const done = state === "inside" && dwell > 0 ? (dwell - left) / dwell : 0;
  return (
    <div className="col g12">
      <div className="rel hid" style={{ height: desk ? "240px" : "300px", borderRadius: "26px", background: "#1b1638" }}>
        <span style={{ position: "absolute", left: "50%", top: "50%", width: "200px", height: "200px", margin: "-100px 0 0 -100px", borderRadius: "999px", background: "rgba(212,255,58,.14)", border: "2px dashed #d4ff3a" }} />
        {img ? (
          <span style={{ position: "absolute", left: "50%", top: "50%", width: "54px", height: "54px", margin: "-27px 0 0 -27px" }}>
            <img src={img} alt="" style={{ width: "54px", height: "54px", borderRadius: "99px", objectFit: "cover", border: "3px solid #d4ff3a", boxSizing: "border-box" }} />
          </span>
        ) : null}
        {fix.current ? (
          <span aria-hidden="true" style={{ position: "absolute", left: state === "inside" ? "60%" : "86%", top: state === "inside" ? "63%" : "84%", width: "14px", height: "14px", margin: "-7px 0 0 -7px", borderRadius: "99px", background: "#4cd3ff", boxShadow: "0 0 0 5px rgba(76,211,255,.22), 0 0 0 3px #100c24" }} />
        ) : null}
        {accuracy !== null ? (
          <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
            Accuracy {accuracy} m
          </span>
        ) : null}
        <span className="cp glass" style={{ position: "absolute", right: "12px", top: "12px" }}>
          {dist !== null ? `${dist} m from ${placeName ?? "the spot"}` : radius ? `Within ${radius} m` : placeName ?? "The spot"}
        </span>
      </div>
      <div className="card" style={{ padding: "16px" }}>
        <div className="rw g16">
          <span className="rel" style={{ width: "84px", height: "84px", display: "block", flexShrink: 0 }}>
            <svg aria-hidden="true" width="84" height="84" viewBox="0 0 84 84">
              <circle cx="42" cy="42" r="36" fill="none" stroke="#3a3368" strokeWidth="7" />
              <circle cx="42" cy="42" r="36" fill="none" stroke="#d4ff3a" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${C * done} ${C}`} transform="rotate(-90 42 42)" />
            </svg>
            <span style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <span className="mono f20">{clock(state === "inside" ? left : dwell)}</span>
            </span>
          </span>
          <div className="col f1 g4">
            <span className="b f17">
              {state === "denied" ? "Location is off for this site" : state === "error" ? "We could not read your location" : state === "inside" ? (left > 0 ? "You are inside the zone" : "Checking your spot") : state === "locating" || pending ? "Checking where you are" : placeName ? `Be at ${placeName}` : "Be at the spot"}
            </span>
            <span className="mut f14">
              {state === "denied" ? (
                <>
                  Turn location on for this site and try again. <Link href="/states/no-permission" style={{ color: "#d4ff3a" }}>How to turn it on</Link>
                </>
              ) : state === "error" ? (
                "Step outside or move a little, then try again."
              ) : state === "inside" ? (
                `Stay for ${left} more seconds. Have a look around while you wait.`
              ) : (
                `We read your position${radius ? `, check it is within ${radius} m` : ""}${dwell > 0 ? ` and ask you to stay for ${dwell} seconds` : ""}. It is not stored.`
              )}
            </span>
          </div>
        </div>
      </div>
      {demo ? <DemoButtons stepId={stepId} note="Demo: not at the venue" /> : null}
      <div className={desk ? "rw g12" : "mfoot"}>
        <button type="button" className={"bt grow" + (busy ? " off" : "")} disabled={busy} onClick={locate}>
          {state === "inside" && left > 0 ? `${left} seconds to go` : busy ? "Checking" : state === "idle" ? "Check my location" : "Try again"}
        </button>
      </div>
    </div>
  );
}
