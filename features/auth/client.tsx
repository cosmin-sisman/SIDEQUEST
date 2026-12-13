"use client";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { media } from "@/lib/media";
import { COLOURS, DELETE_WORD, TASTES, type FormState } from "./config";

type Action = (prev: FormState, fd: FormData) => Promise<FormState>;

const Check = ({ size = 14 }: { size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export function Submit({ children, className = "bt full", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} style={style} disabled={pending}>
      {children}
    </button>
  );
}

/** Splash: moves on after a moment. */
export function SplashGo({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => {
    const t = setTimeout(() => router.replace(to), 1400);
    return () => clearTimeout(t);
  }, [router, to]);
  return null;
}

/** Email field + send button of /signup and /login. */
export function EmailForm({ mode, action, invite, style }: { mode: "signup" | "login"; action: Action; invite?: string; style?: CSSProperties }) {
  const [state, run] = useActionState(action, null);
  const [age, setAge] = useState(false);
  const [terms, setTerms] = useState(false);
  const box = (on: boolean, set: (v: boolean) => void, label: string) => (
    <button type="button" className={on ? "ck on" : "ck"} role="checkbox" aria-checked={on} aria-label={label} onClick={() => set(!on)} style={{ padding: 0, background: on ? undefined : "transparent" }}>
      {on ? <Check /> : null}
    </button>
  );
  return (
    <form action={run} className="col g14" style={style}>
      {invite ? <input type="hidden" name="invite" value={invite} /> : null}
      <div className="fld">
        <span className="lab">Email</span>
        <label className={state?.error ? "inp err" : "inp on"}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
          </svg>
          <input className="f1" type="email" name="email" required autoComplete="email" inputMode="email" placeholder="you@example.com" aria-label="Email" />
        </label>
      </div>
      {mode === "signup" ? (
        <div className="col g12" style={{ marginTop: "4px" }}>
          <input type="hidden" name="age" value={age ? "1" : "0"} />
          <input type="hidden" name="terms" value={terms ? "1" : "0"} />
          <div className="rw g12">
            {box(age, setAge, "I am 16 or older")}
            <span className="f14" onClick={() => setAge(!age)}>I am 16 or older</span>
          </div>
          <div className="rw g12">
            {box(terms, setTerms, "I agree to the Terms and the Privacy notice")}
            <span className="f14">
              {"I agree to the "}
              <Link className="u" href="/help">Terms</Link>
              {" and the "}
              <Link className="u" href="/help">Privacy notice</Link>
            </span>
          </div>
        </div>
      ) : null}
      {state?.error ? (
        <p className="err" role="alert">
          {state.error}
          {state.unknown ? (
            <>
              {" "}
              <Link className="u" href="/signup">Create an account</Link>
            </>
          ) : null}
        </p>
      ) : null}
      <Submit style={{ marginTop: "6px" }}>Send me a code</Submit>
    </form>
  );
}

/** Six boxes over one real input, resend, and the verify button. */
export function OtpForm({ email, demoCode, verify, resend, formId, length = 6 }: {
  email: string; demoCode?: string; verify: Action; resend: Action; formId: string; length?: number;
}) {
  const [state, run] = useActionState(verify, null);
  const [sent, runResend] = useActionState(resend, null);
  const [code, setCode] = useState("");
  const [focus, setFocus] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const digits = code.padEnd(length, " ").split("");
  return (
    <>
      <form action={run} id={formId}>
        <div className="rw jb" style={{ marginTop: "28px", position: "relative" }} onClick={() => input.current?.focus()}>
          {digits.map((d, i) => (
            <span key={i} className={focus && i === Math.min(code.length, length - 1) ? "otp mono on" : "otp mono"} style={length > 6 ? { width: `${Math.floor(100 / length) - 2}%`, fontSize: "22px" } : undefined}>
              {d.trim()}
            </span>
          ))}
          <input
            ref={input}
            name="code"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, length))}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern={`[0-9]{${length}}`}
            maxLength={length}
            required
            autoFocus
            aria-label={`${length}-digit code sent to ${email}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "text" }}
          />
        </div>
        {state?.error ? <p className="err" role="alert" style={{ marginTop: "12px" }}>{state.error}</p> : null}
      </form>
      <div className="rw jb" style={{ marginTop: "18px" }}>
        <form action={runResend}>
          <button type="submit" className="sb f14 u" style={{ background: "transparent", color: "inherit", padding: 0 }}>
            Send a new code
          </button>
        </form>
        <Link className="sb f14 u" href="/signup">
          Use another email
        </Link>
      </div>
      {sent?.ok ? <p className="ok" style={{ marginTop: "10px" }}>{sent.ok}</p> : null}
      {sent?.error ? <p className="err" style={{ marginTop: "10px" }}>{sent.error}</p> : null}
      {demoCode ? (
        <p className="sq-demo" style={{ marginTop: "14px" }}>
          Demo: your code is <b>{demoCode}</b>
        </p>
      ) : null}
    </>
  );
}

/** Avatar, colour swatches and the name / birthday / city fields (onboarding step 1 and Edit profile). */
export function ProfileForm({ action, fan, email, edit, submit, footClass, footStyle }: {
  action: Action;
  fan: { first_name: string; last_name: string | null; city: string | null; colour: string; birthday?: string | null };
  email?: string; edit?: boolean; submit: string; footClass?: string; footStyle?: CSSProperties;
}) {
  const [state, run] = useActionState(action, null);
  const [colour, setColour] = useState((COLOURS as readonly string[]).includes(fan.colour) ? fan.colour : COLOURS[0]);
  const [first, setFirst] = useState(fan.first_name ?? "");
  const letter = (first.trim()[0] ?? "?").toUpperCase();
  return (
    <form action={run} className="col g16">
      <input type="hidden" name="colour" value={colour} />
      <div className="rw g16" style={{ marginTop: edit ? undefined : "24px" }}>
        <span className="av" aria-hidden="true" style={{ width: "84px", height: "84px", background: colour, fontSize: "35px" }}>
          {letter}
        </span>
        <div className="col g10">
          <span className="lab">Your colour</span>
          <div className="rw g8" role="radiogroup" aria-label="Your colour">
            {COLOURS.map((c) => (
              <button key={c} type="button" role="radio" aria-checked={c === colour} aria-label={`Colour ${c}`} onClick={() => setColour(c)}
                className={c === colour ? "av ring" : "av"} style={{ width: "34px", height: "34px", background: c, fontSize: "16px", padding: 0 }}>
                {c === colour ? letter : null}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="col g14" style={{ marginTop: edit ? undefined : "10px" }}>
        <div className="fld">
          <span className="lab">First name</span>
          <label className={edit ? "inp" : "inp on"}>
            <input className="f1" name="first_name" value={first} onChange={(e) => setFirst(e.target.value)} required maxLength={40} autoComplete="given-name" aria-label="First name" />
          </label>
          {edit ? <span className="f12 mut">Friends see this.</span> : null}
        </div>
        {edit ? (
          <div className="fld">
            <span className="lab">Last name</span>
            <label className="inp">
              <input className="f1" name="last_name" defaultValue={fan.last_name ?? ""} maxLength={40} autoComplete="family-name" aria-label="Last name" />
            </label>
            <span className="f12 mut">Only you and prize pick-up desks see this.</span>
          </div>
        ) : null}
        <div className="gr c2">
          <div className="fld">
            <span className="lab">Birthday</span>
            <label className="inp">
              <input className="f1" type="date" name="birthday" defaultValue={fan.birthday ?? ""} aria-label="Birthday" style={{ colorScheme: "dark" }} />
            </label>
          </div>
          <div className="fld">
            <span className="lab">City</span>
            <label className="inp">
              <input className="f1" name="city" defaultValue={fan.city ?? ""} maxLength={60} autoComplete="address-level2" aria-label="City" />
            </label>
          </div>
        </div>
        {edit && email ? (
          <div className="fld">
            <span className="lab">Email</span>
            <div className="inp">
              <span className="f1">{email}</span>
              <span className="cp ok sm">Verified</span>
            </div>
          </div>
        ) : (
          <div className="rw g10 f13 mut">Your birthday only checks that you are 16 or older.</div>
        )}
        {state?.error ? <p className="err" role="alert">{state.error}</p> : null}
      </div>
      <div className={footClass} style={footStyle}>
        <Submit>{submit}</Submit>
      </div>
    </form>
  );
}

/** Multi-select taste tiles posting to saveTastes. */
export function TastePicker({ action, selected, cols, height, next, footClass, footStyle }: {
  action: (fd: FormData) => Promise<void>; selected: string[]; cols: 2 | 3 | 4; height: number; next: string; footClass?: string; footStyle?: CSSProperties;
}) {
  const [picked, setPicked] = useState<string[]>(selected);
  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  return (
    <form action={action}>
      {picked.map((k) => <input key={k} type="hidden" name="taste" value={k} />)}
      <div className={`gr c${cols}`} style={{ gap: "10px" }}>
        {TASTES.map((t) => {
          const on = picked.includes(t.key);
          return (
            <button key={t.key} type="button" className="ph" aria-pressed={on} onClick={() => toggle(t.key)}
              style={{ height: `${height}px`, borderRadius: "20px", padding: 0, textAlign: "left", color: "inherit", display: "block", width: "100%" }}>
              <img src={media(t.img)} alt={t.alt} style={{ objectPosition: "center" }} />
              <div className="scr" />
              <span className="dsp f18" style={{ position: "absolute", left: "12px", bottom: "10px" }}>{t.key}</span>
              {on ? (
                <>
                  <span style={{ position: "absolute", inset: "0", border: "3px solid #d4ff3a", borderRadius: "20px" }} />
                  <span className="it" style={{ position: "absolute", right: "10px", top: "10px", width: "28px", height: "28px", borderRadius: "99px", background: "#d4ff3a" }}>
                    <Check size={17} />
                  </span>
                </>
              ) : null}
            </button>
          );
        })}
      </div>
      <div className={footClass} style={footStyle}>
        <Submit>{picked.length ? `${next} with ${picked.length} picked` : next}</Submit>
      </div>
    </form>
  );
}

/** Asks the browser for the real permission (best effort), then stores the answer. */
export function PermissionButton({ k, on, action }: { k: string; on: boolean; action: (fd: FormData) => Promise<void> }) {
  const ask = async () => {
    try {
      if (on) return;
      if (k === "notifications" && "Notification" in window) await Notification.requestPermission();
      if (k === "location" && navigator.geolocation) navigator.geolocation.getCurrentPosition(() => {}, () => {});
      if (k === "camera" && navigator.mediaDevices?.getUserMedia) {
        const s = await navigator.mediaDevices.getUserMedia({ video: true });
        s.getTracks().forEach((t) => t.stop());
      }
    } catch {
      // The fan said no in the browser prompt: the app choice is still saved.
    }
  };
  return (
    <form action={action} onSubmit={() => void ask()}>
      <input type="hidden" name="key" value={k} />
      <input type="hidden" name="value" value={on ? "0" : "1"} />
      {on ? (
        <button type="submit" className="cp ok" aria-label="Allowed. Tap to turn off">
          <Check />
          Allowed
        </button>
      ) : (
        <button type="submit" className="bt sm">Allow</button>
      )}
    </form>
  );
}

/** "Type DELETE to continue" + reason + the delete button. */
export function DeleteForm({ action, reasons, footClass, footStyle }: { action: Action; reasons: string[]; footClass?: string; footStyle?: CSSProperties }) {
  const [state, run] = useActionState(action, null);
  const [reason, setReason] = useState("");
  const [word, setWord] = useState("");
  const ready = word.trim().toUpperCase() === DELETE_WORD;
  return (
    <form action={run} className="col g16">
      <input type="hidden" name="reason" value={reason} />
      <div className="col g8">
        <span className="lab">Why are you leaving? It helps us fix things.</span>
        <div className="card" role="radiogroup">
          {reasons.map((r) => (
            <button key={r} type="button" role="radio" aria-checked={reason === r} className="lr" onClick={() => setReason(r)}
              style={{ width: "100%", background: "transparent", color: "inherit", textAlign: "left" }}>
              <span className={reason === r ? "rad on" : "rad"}><i /></span>
              <span className={reason === r ? "f1 b" : "f1"}>{r}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="fld">
        <span className="lab">Type {DELETE_WORD} to continue</span>
        <label className={ready ? "inp on" : "inp err"}>
          <input className="f1" name="confirm" value={word} onChange={(e) => setWord(e.target.value)} autoComplete="off" autoCapitalize="characters" required aria-label={`Type ${DELETE_WORD} to continue`} />
        </label>
        {state?.error ? <p className="err" role="alert">{state.error}</p> : null}
      </div>
      <div className={footClass} style={footStyle}>
        <Link className="bt sec" href="/settings">Cancel</Link>
        <Submit className={ready ? "bt danger grow" : "bt danger grow off"}>Delete my account</Submit>
      </div>
    </form>
  );
}

export function OtpSubmit({ formId }: { formId: string }) {
  return (
    <button type="submit" form={formId} className="bt full">
      Verify and continue
    </button>
  );
}

/** A choice under fans.settings shown as the value of a list row; saves when changed. */
export function SettingChoice({ action, path, value, options }: { action: (fd: FormData) => Promise<void>; path: string; value: string; options: string[] }) {
  return (
    <form action={action}>
      <input type="hidden" name="path" value={path} />
      <select name="value" defaultValue={value} className="mut f14" aria-label={path.split(".").pop()} onChange={(e) => e.currentTarget.form?.requestSubmit()}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </form>
  );
}
