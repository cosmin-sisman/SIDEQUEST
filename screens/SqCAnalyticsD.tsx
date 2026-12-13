import { ShellD } from "@/features/console-b/Shell";
import { AnalyticsBody } from "@/features/console-b/bodies";
import type { AnalyticsData } from "@/features/console-b/queries";

// Design: design-ref/SqCAnalyticsD.dc.html (desktop, 1440)
export default function SqCAnalyticsD(props: AnalyticsData) {
  return (
    <ShellD active="Analytics" title="Analytics" sub={`${props.event.name}: ${props.totals.total} proofs so far`}>
      <AnalyticsBody {...props} wide />
    </ShellD>
  );
}
