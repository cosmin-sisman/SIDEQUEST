"use client";
import { useActionState, useEffect, useState, type ReactNode } from "react";
import { replyToFlag, sendFeedback, type FormState } from "@/features/states/actions";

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

export function FeedbackForm({ page }: { page: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendFeedback, {});
  const [rating, setRating] = useState(0);
  if (state.ok) {
    return (
      <div className="card col ac tc g12" style={{ padding: "28px 20px", background: "rgba(61,220,132,.08)", borderColor: "rgba(61,220,132,.4)" }} role="status">
        <h2 className="dsp f24">Thank you</h2>
        <p className="mut f15">{state.ok}</p>
        <a className="bt md" href="/today">Back to today</a>
      </div>
    );
  }
  return (
    <form action={action} className="col g16">
      <input type="hidden" name="page" value={page} />
      <input type="hidden" name="rating" value={rating} />
      <div className="fld">
        <span className="lab">How is SIDEQUEST so far</span>
        <div className="rw g8" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} of 5`} className={"ib lg" + (rating >= n ? "" : " line")} onClick={() => setRating(n)} style={rating >= n ? { background: "#d4ff3a", color: "#100c24" } : undefined}>
              <span className="mono b">{n}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="fld">
        <span className="lab">What should we know</span>
        <label className="inp" style={{ alignItems: "flex-start", padding: "14px 18px" }}>
          <textarea className="f1" name="message" rows={4} maxLength={1000} placeholder="A bug, an idea, something you liked" aria-label="Message" style={{ resize: "none", width: "100%" }} />
        </label>
      </div>
      {state.error ? <span className="err" role="alert">{state.error}</span> : null}
      <button type="submit" className="bt full" disabled={pending}>
        {pending ? "Sending" : "Send feedback"}
      </button>
    </form>
  );
}
