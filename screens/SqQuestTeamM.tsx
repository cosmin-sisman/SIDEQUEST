import Link from "next/link";
import { Earn, H2, Ic, Notes, QuestBody, QuestM } from "@/features/quests/parts";
import { TeamBlock } from "@/features/quests/TeamBlock";
import type { TeamView } from "@/features/quests/queries";

// Design: design-ref/SqQuestTeamM.dc.html (phone, 390). Content comes from features/quests/queries.ts loadTeam().
export default function SqQuestTeamM(v: TeamView) {
  const toTeam = !v.done && v.next?.proof_type === "team";
  return (
    <QuestM
      v={v}
      foot={
        toTeam ? (
          <Link className="bt grow sec" href="/invite">
            <Ic n="users" s={18} />
            Invite friends
          </Link>
        ) : undefined
      }
    >
      <span className="cp" style={{ alignSelf: "flex-start" }}>
        <Ic n="users" s={14} />
        Team of {v.size}
      </span>
      <TeamBlock v={v} />
      {v.steps.length > 1 ? (
        <>
          <H2>Steps</H2>
          <QuestBody v={v} />
        </>
      ) : null}
      <Earn v={v} />
      <Notes v={v} />
    </QuestM>
  );
}
