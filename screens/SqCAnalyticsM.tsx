import { ShellM } from "@/features/console-b/Shell";
import { AnalyticsBody } from "@/features/console-b/bodies";
import type { AnalyticsData } from "@/features/console-b/queries";

// Design: design-ref/SqCAnalyticsM.dc.html (phone, 390)
export default function SqCAnalyticsM(props: AnalyticsData) {
  return (
    <ShellM title="Analytics" sub={`${props.event.name}: ${props.totals.total} proofs so far`} img={props.event.img}>
      <AnalyticsBody {...props} />
    </ShellM>
  );
}
