import { ShellD } from "@/features/console-b/Shell";
import { SeasonBody } from "@/features/console-b/bodies";
import type { SeasonData } from "@/features/console-b/queries";

// Design: design-ref/SqCSeasonD.dc.html (desktop, 1440)
export default function SqCSeasonD(props: SeasonData) {
  return (
    <ShellD active="Seasons" title="Seasons" sub={props.quest ? props.quest.title : "No season yet"}>
      <SeasonBody {...props} wide />
    </ShellD>
  );
}
