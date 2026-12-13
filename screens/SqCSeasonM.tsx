import { ShellM } from "@/features/console-b/Shell";
import { SeasonBody } from "@/features/console-b/bodies";
import type { SeasonData } from "@/features/console-b/queries";

// Design: design-ref/SqCSeasonM.dc.html (phone, 390)
export default function SqCSeasonM(props: SeasonData) {
  return (
    <ShellM title="Seasons" sub={props.quest ? props.quest.title : "No season yet"} img={props.event.img}>
      <SeasonBody {...props} />
    </ShellM>
  );
}
