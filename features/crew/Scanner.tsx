"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import jsQR from "jsqr";
import { redeemCode } from "./actions";

/** Camera viewfinder: fills its (relative) parent, reads QR codes and sends them to redeemCode. */
export function ScanCamera() {
  const video = useRef<HTMLVideoElement>(null);
  const [note, setNote] = useState("");
  const [, start] = useTransition();
  useEffect(() => {
    const el = video.current;
    // Phone and desktop layouts are both in the page: only the visible one opens the camera.
    if (!el || el.offsetParent === null) return;
    let stream: MediaStream | null = null;
    let timer: ReturnType<typeof setInterval> | null = null;
    let sent = false;
    const canvas = document.createElement("canvas");
    (async () => {
      if (!navigator.mediaDevices?.getUserMedia) return setNote("This browser cannot open the camera. Type the code.");
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
        el.srcObject = stream;
        await el.play().catch(() => {});
        timer = setInterval(() => {
          if (sent || el.readyState < 2 || !el.videoWidth) return;
          const scale = Math.min(1, 640 / el.videoWidth);
          canvas.width = Math.round(el.videoWidth * scale);
          canvas.height = Math.round(el.videoHeight * scale);
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          if (!ctx) return;
          ctx.drawImage(el, 0, 0, canvas.width, canvas.height);
          const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const hit = jsQR(img.data, img.width, img.height);
          if (hit?.data) {
            sent = true;
            setNote("Checking the ticket");
            const fd = new FormData();
            fd.set("code", hit.data);
            start(() => redeemCode(fd));
          }
        }, 220);
      } catch {
        setNote("Camera is blocked. Allow it for this page, or type the code.");
      }
    })();
    return () => {
      if (timer) clearInterval(timer);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);
  return (
    <>
      <video ref={video} muted playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      {note ? (
        <span className="cp glass" role="status" style={{ position: "absolute", left: "24px", right: "24px", top: "88px", zIndex: 3, height: "auto", padding: "8px 14px", whiteSpace: "normal", textAlign: "center", justifyContent: "center", lineHeight: 1.3 }}>
          {note}
        </span>
      ) : null}
    </>
  );
}
