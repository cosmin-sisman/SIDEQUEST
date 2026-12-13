"use client";
import { useActionState, useState } from "react";
import Link from "next/link";
import { sendFeedback, type FormState } from "@/features/states/actions";

const WORDS = ["Bad", "Meh", "Fine", "Good", "Great"];
const TOAST = { padding: "12px 16px", borderRadius: "16px", background: "#262050", boxShadow: "0 12px 30px rgba(0,0,0,.4)" } as const;
const S = { fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** The real feedback form, drawn with the designed feedback patterns: toast, inline message, bottom sheet, dialog. */
export function FeedbackForm({ page, desktop = false }: { page: string; desktop?: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendFeedback, {});
  const [rating, setRating] = useState(0);

  const toasts = (
    <div className="col g10">
      <span className="lab">Status</span>
      <div className="col g10" aria-live="polite">
        {state.ok ? (
          <div className="rw g10" style={TOAST} role="status">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="#3ddc84" {...S}>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <span className="f1 f14 sb">Feedback sent</span>
            <Link className="b lime f14 u" href="/today">
              Back to today
            </Link>
          </div>
        ) : state.error ? (
          <div className="rw g10" style={TOAST} role="alert">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="#ff5a5a" {...S}>
              <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
            </svg>
            <span className="f1 f14 sb">{state.error}</span>
          </div>
        ) : (
          <div className="rw g10" style={TOAST}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="#f7f3ea" {...S}>
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
            <span className="f1 f14 sb">Nothing sent yet</span>
          </div>
        )}
      </div>
    </div>
  );

  const inline = (
    <div className="col g10">
      <span className="lab">Your message</span>
      <div className="col g10">
        <div className="fld">
          <span className="lab">What should we know</span>
          <label className={"inp" + (state.error && !state.ok ? " err" : "")} style={{ alignItems: "flex-start", padding: "14px 18px", height: "auto" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="#a9a3c9" {...S} style={{ marginTop: "3px" }}>
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
            <textarea className="f1" name="message" rows={4} maxLength={1000} placeholder="A bug, an idea, something you liked" aria-label="Message" style={{ resize: "none", width: "100%" }} />
          </label>
          <span className="f12 mut">{state.error ? <span className="bad">{state.error}</span> : "Up to 1,000 characters. People on the team read every message."}</span>
        </div>
        {state.ok ? (
          <div className="card rw g10" style={{ padding: "12px 14px", background: "rgba(61,220,132,.08)", borderColor: "rgba(61,220,132,.4)" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="#3ddc84" {...S}>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <span className="f1 f14">{state.ok}</span>
          </div>
        ) : null}
      </div>
    </div>
  );

  const sheet = (
    <div className="col g10">
      <span className="lab">Your rating</span>
      <div className="card" style={{ padding: "12px 20px 20px", borderRadius: "26px" }}>
        <span className="grab" />
        <span className="b f16">How is SIDEQUEST so far</span>
        <div className="rw jb" style={{ marginTop: "14px" }} role="radiogroup" aria-label="Rating">
          {WORDS.map((w, i) => {
            const n = i + 1;
            return (
              <span key={w} className="col ac g6">
                <button type="button" role="radio" aria-checked={rating === n} aria-label={`${n} of 5, ${w}`} className="ib lg" onClick={() => setRating(n)} style={rating >= n ? { background: "#d4ff3a", color: "#100c24" } : undefined}>
                  <span className="mono b">{n}</span>
                </button>
                <span className="f12 mut">{w}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );

  const dialog = (
    <div className="col g10">
      <span className="lab">Send</span>
      <div className="modal" style={{ padding: "24px", borderRadius: "26px" }}>
        <h2 className="dsp f24">Send it to the team?</h2>
        <p className="mut f15" style={{ marginTop: "8px" }}>
          {rating ? `You picked ${rating} of 5, ${WORDS[rating - 1].toLowerCase()}.` : "Pick a rating from 1 to 5 first."} It is saved with your message.
        </p>
        <div className="rw g10" style={{ marginTop: "18px" }}>
          <button type="submit" className="bt grow md" disabled={pending}>
            {pending ? "Sending" : "Send feedback"}
          </button>
          <Link className="bt sec md" href="/today">
            Not now
          </Link>
        </div>
      </div>
    </div>
  );

  const hidden = (
    <>
      <input type="hidden" name="page" value={page} />
      <input type="hidden" name="rating" value={rating} />
    </>
  );

  if (desktop) {
    return (
      <form action={action} className="gr c3" style={{ gap: "32px", alignItems: "start" }}>
        {hidden}
        <div className="col g24">
          {toasts}
          {inline}
        </div>
        <div className="col g24">{sheet}</div>
        <div className="col g24">{dialog}</div>
      </form>
    );
  }
  return (
    <form action={action} className="px col g20" style={{ paddingTop: "16px" }}>
      {hidden}
      {toasts}
      {inline}
      {sheet}
      {dialog}
    </form>
  );
}
