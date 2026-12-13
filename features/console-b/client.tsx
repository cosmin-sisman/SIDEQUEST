"use client";

import { useActionState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { addMember, type AddMemberState } from "./actions";

/** Submit button that asks first. Use inside a <form action={serverAction}>. */
export function ConfirmButton({ message, className, children, name, value, disabled }: { message: string; className?: string; children: ReactNode; name?: string; value?: string; disabled?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className={className}
      name={name}
      value={value}
      disabled={disabled || pending}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}

export function Submit({ className = "bt sm", children, name, value }: { className?: string; children: ReactNode; name?: string; value?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} name={name} value={value} disabled={pending}>
      {pending ? "Saving" : children}
    </button>
  );
}

const box = { flex: 1, width: "100%" } as const;

export function AddMemberForm({ roles, places, wide }: { roles: string[]; places: { id: string; name: string }[]; wide?: boolean }) {
  const [state, action] = useActionState<AddMemberState, FormData>(addMember, {});
  return (
    <form action={action} className="col g12">
      <div className={"gr " + (wide ? "c3" : "")} style={{ gap: "12px" }}>
        <label className="fld">
          <span className="lab">Name</span>
          <div className="inp md"><input name="name" required style={box} placeholder="Full name" /></div>
        </label>
        <label className="fld">
          <span className="lab">Email (not needed for stand crew)</span>
          <div className="inp md"><input name="email" type="email" style={box} placeholder="name@example.com" /></div>
        </label>
        <label className="fld">
          <span className="lab">Role</span>
          <div className="inp md">
            <select name="role" defaultValue="moderator" style={box}>
              {roles.map((r) => (
                <option key={r} value={r}>{r.replace("_", " ")}</option>
              ))}
            </select>
          </div>
        </label>
        <label className="fld">
          <span className="lab">Brand (brand role)</span>
          <div className="inp md"><input name="brand" style={box} placeholder="Brand name" /></div>
        </label>
        <label className="fld">
          <span className="lab">Artist (artist role)</span>
          <div className="inp md"><input name="artist" style={box} placeholder="Artist name" /></div>
        </label>
        <label className="fld">
          <span className="lab">Stand (crew roles)</span>
          <div className="inp md">
            <select name="stand_place_id" defaultValue="" style={box}>
              <option value="">No stand</option>
              {places.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </label>
      </div>
      <div className="rw g12" style={{ flexWrap: "wrap" }}>
        <Submit className="bt sm">Add to the team</Submit>
        {state.error ? <span className="err">{state.error}</span> : null}
        {state.ok && !state.pin ? <span className="ok">{state.name} can sign in to the console now.</span> : null}
      </div>
      {state.ok && state.pin ? (
        <div className="card lime col g6" style={{ padding: "14px 16px" }}>
          <span className="b f15">{state.name} is on the crew. This PIN is shown once.</span>
          <span className="mono f16">Stand code {state.standCode} · PIN {state.pin}</span>
        </div>
      ) : null}
    </form>
  );
}
