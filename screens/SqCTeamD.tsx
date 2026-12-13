import { ShellD } from "@/features/console-b/Shell";
import { TeamBody } from "@/features/console-b/bodies";
import type { TeamData } from "@/features/console-b/queries";

// Design: design-ref/SqCTeamD.dc.html (desktop, 1440)
export default function SqCTeamD(props: TeamData & { blocked?: string | null }) {
  return (
    <ShellD active="Team" title="Team" sub={`${props.total} people`}>
      <TeamBody {...props} wide />
    </ShellD>
  );
}
