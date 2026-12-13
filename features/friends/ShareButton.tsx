"use client";
import { useState, type ReactNode } from "react";

/** Copy / share button. mode "copy" writes to the clipboard, "share" opens the native sheet (clipboard fallback),
 *  "message" opens the messages app with the text filled in. */
export function ShareButton({ mode, text, url, title, className, label, children, done = "Copied" }: {
  mode: "copy" | "share" | "message";
  text: string;
  url?: string;
  title?: string;
  className: string;
  label?: string;
  children: ReactNode;
  done?: string;
}) {
  const [msg, setMsg] = useState("");
  const full = url ? `${text} ${url}`.trim() : text;
  async function copy() {
    try {
      await navigator.clipboard.writeText(url && mode === "copy" ? url : full);
      setMsg(done);
    } catch {
      setMsg("Could not copy");
    }
    setTimeout(() => setMsg(""), 2000);
  }
  async function run() {
    if (mode === "message") {
      window.location.href = `sms:?&body=${encodeURIComponent(full)}`;
      return;
    }
    if (mode === "share" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (e) {
        if ((e as Error)?.name === "AbortError") return;
      }
    }
    await copy();
  }
  return (
    <button type="button" className={className} aria-label={label} onClick={run}>
      {msg && !label ? msg : children}
      {msg && label ? <span className="f11" style={{ position: "absolute", marginTop: "64px", color: "#d4ff3a", whiteSpace: "nowrap" }} role="status">{msg}</span> : null}
    </button>
  );
}
