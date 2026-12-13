import { ShellD } from "@/features/console-b/Shell";
import { PartnersBody } from "@/features/console-b/bodies";
import type { PartnersData } from "@/features/console-b/queries";

// Design: design-ref/SqCPartnersD.dc.html (desktop, 1440)
export default function SqCPartnersD(props: PartnersData) {
  return (
    <ShellD active="Partners" title="Partners" sub={`${props.brands.length} brands, ${props.pending.length} waiting for approval`}>
      <PartnersBody {...props} wide />
    </ShellD>
  );
}
