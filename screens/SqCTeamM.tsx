import { ShellM } from "@/features/console-b/Shell";
import { TeamBody } from "@/features/console-b/bodies";
import type { TeamData } from "@/features/console-b/queries";

// Design: design-ref/SqCTeamM.dc.html (phone, 390)
export default function SqCTeamM(props: TeamData & { blocked?: string | null }) {
  return (
    <ShellM title="Team" sub={`${props.total} people`} img={props.event.img}>
      <TeamBody {...props} />
    </ShellM>
  );
}
