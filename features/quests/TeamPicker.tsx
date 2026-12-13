"use client";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { formTeam } from "@/features/quests/actions";

type Person = { id: string; first_name: string; last_name: string; colour: string };

function Submit({ ready, need }: { ready: boolean; need: number }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="bt full" disabled={!ready || pending} style={{ opacity: !ready || pending ? 0.55 : 1 }}>
      {pending ? "Forming the team" : ready ? "Form the team" : `Pick ${need} more`}
    </button>
  );
}

/** Pick teammates from your friends; submits the team step when enough are picked. */
export function TeamPicker({ stepId, size, friends, me }: { stepId: string; size: number; friends: Person[]; me: { first_name: string; colour: string } }) {
  const [picked, setPicked] = useState<string[]>([]);
  const need = Math.max(0, size - 1 - picked.length);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  return (
    <form action={formTeam} className="col g12">
      <input type="hidden" name="stepId" value={stepId} />
      {picked.map((id) => (
        <input key={id} type="hidden" name="members" value={id} />
      ))}
      <div className="rw jb">
        <span className="b f16">Pick your team</span>
        <span className="mono lime f14">
          {picked.length + 1}/{size}
        </span>
      </div>
      <div className="rw g12" style={{ flexWrap: "wrap" }}>
        <span className="col ac g4">
          <span className="av" aria-hidden="true" style={{ width: "48px", height: "48px", background: me.colour, fontSize: "20px" }}>
            {(me.first_name[0] ?? "?").toUpperCase()}
          </span>
          <span className="f12 sb">You</span>
          <span className="f11 mut">in</span>
        </span>
        {friends.map((f) => {
          const on = picked.includes(f.id);
          return (
            <button key={f.id} type="button" className="col ac g4" onClick={() => toggle(f.id)} aria-pressed={on} style={{ background: "none", border: "0", color: "inherit", padding: "0", cursor: "pointer" }}>
              <span className="av" aria-hidden="true" style={{ width: "48px", height: "48px", background: f.colour, fontSize: "20px", boxShadow: on ? "0 0 0 3px #100c24, 0 0 0 5px #d4ff3a" : "none", opacity: on ? 1 : 0.6 }}>
                {(f.first_name[0] ?? "?").toUpperCase()}
              </span>
              <span className="f12 sb">{f.first_name || "Friend"}</span>
              <span className={"f11 " + (on ? "lime" : "mut")}>{on ? "in" : "tap to add"}</span>
            </button>
          );
        })}
        <Link className="col ac g4" href="/invite">
          <span className="av" style={{ width: "48px", height: "48px", border: "2px dashed #3a3368", color: "#a9a3c9" }}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <span className="f12 sb">Invite</span>
          <span className="f11 mut">a friend</span>
        </Link>
      </div>
      {friends.length === 0 ? <span className="mut f13">You have no friends on SIDEQUEST yet. Invite someone, then come back to form the team.</span> : null}
      <Submit ready={need === 0} need={need} />
    </form>
  );
}
