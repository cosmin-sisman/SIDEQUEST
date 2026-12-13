"use client";
import { useActionState, useEffect, useState, type ReactNode } from "react";
import { replyToFlag, type FormState } from "@/features/states/actions";

/** Button of a system state: reload the page, or ask the browser for the permission again. */
export function StateButton({ kind = "reload", className, children }: { kind?: "reload" | "permission"; className: string; children: ReactNode }) {
  const [note, setNote] = useState("");
  function run() {
    if (kind === "permission" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => (window.location.href = "/today"),
        () => setNote("Still blocked. Allow it in the browser settings of this site, then reload."),
      );
      return;
    }
    window.location.reload();
  }
  return (
    <>
      <button type="button" className={className} onClick={run}>
        {children}
      </button>
      {note ? <span className="err" role="alert">{note}</span> : null}
    </>
  );
}

/** Goes back to where the fan was as soon as the connection returns. */
export function OnlineWatcher() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    setOnline(navigator.onLine);
    const up = () => {
      setOnline(true);
      window.location.reload();
    };
    const down = () => setOnline(false);
    window.addEventListener("online", up);
    window.addEventListener("offline", down);
    return () => {
      window.removeEventListener("online", up);
      window.removeEventListener("offline", down);
    };
  }, []);
  return (
    <span className="f12 mut" role="status">
      {online ? "Connection is back. Retry to reload." : "Waiting for the connection."}
    </span>
  );
}

export function HoldReplyForm({ flagId, saved }: { flagId: string; saved: string | null }) {
  const [state, action, pending] = useActionState<FormState, FormData>(replyToFlag, {});
  return (
    <form id="reply" action={action} className="col g8" style={{ width: "100%", maxWidth: "420px", textAlign: "left" }}>
      <input type="hidden" name="flag" value={flagId} />
      <span className="lab">Your side of it</span>
      <label className="inp" style={{ alignItems: "flex-start", padding: "12px 18px" }}>
        <textarea className="f1" name="reply" rows={2} maxLength={600} defaultValue={saved ?? ""} placeholder="Tell us what happened" aria-label="Your reply" required style={{ resize: "none", width: "100%" }} />
      </label>
      <button type="submit" className="bt sm" disabled={pending} style={{ alignSelf: "flex-start" }}>
        {pending ? "Sending" : saved ? "Update the reply" : "Send the reply"}
      </button>
      {state.error ? <span className="err" role="alert">{state.error}</span> : null}
      {state.ok ? <span className="ok" role="status">{state.ok}</span> : null}
    </form>
  );
}

