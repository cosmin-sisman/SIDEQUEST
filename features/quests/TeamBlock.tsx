import Link from "next/link";
import { Bars, Ic } from "@/features/quests/parts";
import { TeamPicker } from "@/features/quests/TeamPicker";
import type { TeamView } from "@/features/quests/queries";

/** Who is on the team, or the picker when the team is not formed yet. */
export function TeamBlock({ v }: { v: TeamView }) {
  if (!v.teamStep) {
    return (
      <div className="card" style={{ padding: "16px" }}>
        <span className="mut f14">This quest has no team step.</span>
      </div>
    );
  }
  const locked = v.teamStep.state === "passed" || v.teamStep.state === "review";
  if (!locked) {
    return (
      <div className="card" style={{ padding: "16px" }}>
        {v.done ? (
          <span className="mut f14">This quest is already complete.</span>
        ) : (
          <TeamPicker stepId={v.teamStep.id} size={v.size} friends={v.friends} me={{ first_name: v.fan.first_name, colour: v.fan.colour }} />
        )}
      </div>
    );
  }
  const count = v.members.length + 1;
  return (
    <div className="card" style={{ padding: "16px" }}>
      <div className="rw jb">
        <span className="b f16">{v.teamStep.state === "review" ? "Your team, waiting for review" : "Your team"}</span>
        <span className="mono lime f14">
          {count}/{v.size}
        </span>
      </div>
      <div className="rw g12" style={{ marginTop: "12px", flexWrap: "wrap" }}>
        <span className="col ac g4">
          <span className="av" aria-hidden="true" style={{ width: "48px", height: "48px", background: v.fan.colour, fontSize: "20px" }}>
            {(v.fan.first_name[0] ?? "?").toUpperCase()}
          </span>
          <span className="f12 sb">You</span>
          <span className="f11 mut">in</span>
        </span>
        {v.members.map((m) => (
          <Link key={m.id} className="col ac g4" href={`/friends/friend?id=${m.id}`}>
            <span className="av" aria-hidden="true" style={{ width: "48px", height: "48px", background: m.colour, fontSize: "20px" }}>
              {(m.first_name[0] ?? "?").toUpperCase()}
            </span>
            <span className="f12 sb">{m.first_name || "Friend"}</span>
            <span className="f11 mut">in</span>
          </Link>
        ))}
        <Link className="col ac g4" href="/invite">
          <span className="av" style={{ width: "48px", height: "48px", border: "2px dashed #3a3368", color: "#a9a3c9" }}>
            <Ic n="plus" />
          </span>
          <span className="f12 sb">Invite</span>
          <span className="f11 mut">more friends</span>
        </Link>
      </div>
      <div style={{ marginTop: "14px" }}>
        <Bars done={Math.min(count, v.size)} total={v.size} />
      </div>
    </div>
  );
}
