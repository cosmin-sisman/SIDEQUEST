"use client";
import { useActionState, useRef, type ReactNode } from "react";
import { crewSignIn, type SignInState } from "./actions";
import { Ic, P } from "./ui";

/** Stand code + 4 digit PIN. `footer` = fixed phone footer, otherwise the button sits under the fields. */
export function SignInForm({ otp = 62, footer = false, children }: { otp?: number; footer?: boolean; children?: ReactNode }) {
  const [state, action, pending] = useActionState<SignInState, FormData>(crewSignIn, null);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const button = (
    <button type="submit" className="bt full" disabled={pending}>
      <Ic d={P.scan} />
      {pending ? "Checking" : "Start scanning"}
    </button>
  );
  return (
    <form action={action}>
      <div className="col g14" style={{ marginTop: "24px" }}>
        <div className="fld">
          <span className="lab">Stand code</span>
          <label className={"inp on" + (state?.error ? " err" : "")}>
            <Ic d={P.stand} stroke="#a9a3c9" />
            <input className="f1" name="stand" autoCapitalize="characters" autoComplete="off" spellCheck={false} placeholder="Stand code" required aria-label="Stand code" style={{ textTransform: "uppercase" }} />
          </label>
          <span className="f12 mut">It is printed on the card at your stand.</span>
        </div>
        <div className="fld">
          <span className="lab">Your PIN</span>
          <div className="rw g8 jc">
            {[0, 1, 2, 3].map((i) => (
              <input
                key={i}
                ref={(el) => { boxes.current[i] = el; }}
                className="otp mono"
                name="pin"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                maxLength={1}
                required
                aria-label={`PIN digit ${i + 1}`}
                style={{ width: otp, textAlign: "center", background: "#1b1638", border: "1.5px solid #3a3368" }}
                onInput={(e) => { if (e.currentTarget.value) boxes.current[i + 1]?.focus(); }}
                onKeyDown={(e) => { if (e.key === "Backspace" && !e.currentTarget.value) boxes.current[i - 1]?.focus(); }}
              />
            ))}
          </div>
        </div>
        {state?.error ? <p className="err" role="alert">{state.error}</p> : null}
      </div>
      {children}
      {footer ? <div className="mfoot">{button}</div> : <div style={{ marginTop: "26px" }}>{button}</div>}
    </form>
  );
}
