"use client";
import { useEffect, useRef } from "react";
import jsQR from "jsqr";

/**
 * Camera QR reader: back camera -> frames on a canvas -> jsQR. Calls onCode once with the decoded text.
 * onError gets a short message when the camera is denied or missing (show the typed-code fallback then).
 * Does nothing while its element is hidden (phone and desktop variants are both in the page).
 */
export function QrScanner({ onCode, onError }: { onCode: (code: string) => void; onError?: (message: string) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const cb = useRef({ onCode, onError });
  useEffect(() => {
    cb.current = { onCode, onError };
  });
  useEffect(() => {
    const el = video.current;
    if (!el || el.getClientRects().length === 0) return;
    let stream: MediaStream | null = null;
    let raf = 0;
    let done = false;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const stop = () => {
      done = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
    };
    const tick = () => {
      if (done) return;
      if (ctx && el.readyState >= 2 && el.videoWidth > 0) {
        const w = Math.min(480, el.videoWidth);
        const h = Math.round((el.videoHeight / el.videoWidth) * w);
        canvas.width = w;
        canvas.height = h;
        ctx.drawImage(el, 0, 0, w, h);
        const hit = jsQR(ctx.getImageData(0, 0, w, h).data, w, h);
        if (hit?.data?.trim()) {
          stop();
          cb.current.onCode(hit.data.trim());
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    if (!navigator.mediaDevices?.getUserMedia) {
      cb.current.onError?.("This browser cannot open the camera.");
      return;
    }
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: "environment" }, audio: false })
      .then((s) => {
        if (done) return s.getTracks().forEach((t) => t.stop());
        stream = s;
        el.srcObject = s;
        el.play().catch(() => {});
        raf = requestAnimationFrame(tick);
      })
      .catch((e: unknown) => {
        const name = e instanceof Error ? e.name : "";
        cb.current.onError?.(name === "NotAllowedError" ? "Camera access is off for this site." : "No camera was found on this device.");
      });
    return stop;
  }, []);
  return <video ref={video} muted playsInline style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />;
}

/** A scanned QR may hold the bare code or a link that carries it (?code=...). */
export function codeFromQr(text: string): string {
  try {
    const u = new URL(text);
    return u.searchParams.get("code") ?? u.searchParams.get("c") ?? u.pathname.split("/").filter(Boolean).pop() ?? text;
  } catch {
    return text;
  }
}
