"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import type { FormState } from "./actions";

type Action = (prev: FormState, fd: FormData) => Promise<FormState>;

/** Re-reads the server data of the page every `seconds`. */
export function AutoRefresh({ seconds = 10 }: { seconds?: number }) {
  const router = useRouter();
  useEffect(() => {
    const t = setInterval(() => router.refresh(), seconds * 1000);
    return () => clearInterval(t);
  }, [router, seconds]);
  return null;
}

export function Submit({ className = "bt md", children, pending: label }: { className?: string; children: ReactNode; pending?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={pending} style={{ border: 0 }}>
      {pending && label ? label : children}
    </button>
  );
}

/** A form bound to a server action with error / ok state. Resets after a success. */
export function StateForm({ action, children, className, style }: { action: Action; children: ReactNode; className?: string; style?: React.CSSProperties }) {
  const [state, run] = useActionState(action, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) ref.current?.reset();
  }, [state]);
  return (
    <form ref={ref} action={run} className={className} style={style}>
      {children}
      {state?.error ? <span className="err" role="alert">{state.error}</span> : null}
      {state?.ok ? <span className="ok" role="status">{state.ok}</span> : null}
    </form>
  );
}

export function SignInForm({ action, demo }: { action: Action; demo: { emails: string[]; password: string } | null }) {
  const [state, run] = useActionState(action, null);
  const email = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);
  return (
    <form action={run} className="col g14" style={{ marginTop: "20px" }}>
      <label className="fld">
        <span className="lab">Work email</span>
        <div className="inp on">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
          </svg>
          <input ref={email} className="f1" name="email" type="email" autoComplete="username" placeholder="you@company.com" required />
        </div>
      </label>
      <label className="fld">
        <span className="lab">Password</span>
        <div className="inp">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3" />
          </svg>
          <input ref={password} className="f1" name="password" type="password" autoComplete="current-password" placeholder="Password" required />
        </div>
      </label>
      {state?.error ? <span className="err" role="alert">{state.error}</span> : null}
      <Submit className="bt full" pending="Signing in">Sign in</Submit>
      {demo ? (
        <div className="sq-demo col g8">
          <span>Demo accounts (fills the form)</span>
          <span className="rw g8 wr">
            {demo.emails.map((e) => (
              <button
                key={e}
                type="button"
                className="cp sm sur"
                style={{ border: 0 }}
                onClick={() => {
                  if (email.current) email.current.value = e;
                  if (password.current) password.current.value = demo.password;
                }}
              >
                {e}
              </button>
            ))}
          </span>
        </div>
      ) : null}
    </form>
  );
}
