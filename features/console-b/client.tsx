"use client";

import { useActionState, useState, useTransition, type MouseEvent, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { addMember, movePlace, type AddMemberState } from "./actions";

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

type MapPlace = { id: string; name: string; map_x: number | null; map_y: number | null; density?: string | null };

/** The drawn map of the event. Pick a place, then click anywhere on the map: the pin moves there and is saved. */
export function PlaceMap({ places }: { places: MapPlace[] }) {
  const [picked, setPicked] = useState<string>("");
  const [moved, setMoved] = useState<Record<string, { x: number; y: number }>>({});
  const [pending, start] = useTransition();
  const dot = (d?: string | null) => (d === "full" ? "#ff5a5a" : d === "busy" ? "#ffb020" : "#3ddc84");
  const current = places.find((p) => p.id === picked);
  const click = (e: MouseEvent<HTMLDivElement>) => {
    if (!picked || pending) return;
    const r = e.currentTarget.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = Math.round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)) * 10) / 10;
    const y = Math.round(Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100)) * 10) / 10;
    setMoved((m) => ({ ...m, [picked]: { x, y } }));
    const fd = new FormData();
    fd.set("id", picked);
    fd.set("map_x", String(x));
    fd.set("map_y", String(y));
    start(() => movePlace(fd));
  };
  return (
    <div className="col g10">
      <div className="card" onClick={click} style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden", background: "radial-gradient(circle at 30% 30%, #262050, #1b1638 70%)", cursor: picked ? "crosshair" : "default" }}>
        {places.length === 0 ? <span className="mut f14" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>The map is empty</span> : null}
        {places.map((p) => {
          const at = moved[p.id] ?? { x: p.map_x ?? 50, y: p.map_y ?? 50 };
          const on = p.id === picked;
          return (
            <button
              key={p.id}
              type="button"
              title={p.name}
              aria-pressed={on}
              onClick={(e) => {
                e.stopPropagation();
                setPicked(on ? "" : p.id);
              }}
              style={{ position: "absolute", left: `${at.x}%`, top: `${at.y}%`, transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", color: "inherit", zIndex: on ? 2 : 1 }}
            >
              <span style={{ width: "14px", height: "14px", borderRadius: "99px", background: dot(p.density), boxShadow: on ? "0 0 0 4px #d4ff3a" : "0 0 0 4px rgba(16,12,36,.6)" }} />
              <span className="f12 sb" style={{ whiteSpace: "nowrap", background: on ? "#d4ff3a" : "rgba(16,12,36,.7)", color: on ? "#100c24" : undefined, padding: "1px 6px", borderRadius: "8px" }}>{p.name}</span>
            </button>
          );
        })}
      </div>
      <div className="rw g10" style={{ flexWrap: "wrap" }}>
        <div className="inp md" style={{ minHeight: "36px" }}>
          <select value={picked} onChange={(e) => setPicked(e.target.value)} aria-label="Place to move on the map">
            <option value="">Pick a place to move</option>
            {places.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <span className="mut f13 f1">
          {pending ? "Saving the new position" : current ? `Click on the map to put ${current.name} there.` : "Pick a place (or click its pin), then click on the map to move it."}
        </span>
      </div>
    </div>
  );
}
