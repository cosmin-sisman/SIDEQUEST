import Link from "next/link";
import { H2, Ic, Notes, QuestBody, QuestD } from "@/features/quests/parts";
import { TeamBlock } from "@/features/quests/TeamBlock";
import type { TeamView } from "@/features/quests/queries";

// Design: design-ref/SqQuestTeamD.dc.html (desktop, 1440). Content comes from features/quests/queries.ts loadTeam().
export default function SqQuestTeamD(v: TeamView) {
  const toTeam = !v.done && v.next?.proof_type === "team";
  return (
    <QuestD
      v={v}
      aside={
        toTeam ? (
          <div className="col g10">
            <Link className="bt full sec" href="/invite">
              <Ic n="users" s={18} />
              Invite friends
            </Link>
          </div>
        ) : undefined
      }
    >
      <div className="col g12">
        <H2 note={`Team of ${v.size}`}>Your team</H2>
        <TeamBlock v={v} />
      </div>
      {v.steps.length > 1 ? (
        <div className="col g12">
          <H2>Steps</H2>
          <QuestBody v={v} wide />
        </div>
      ) : null}
      <Notes v={v} />
    </QuestD>
  );
}
