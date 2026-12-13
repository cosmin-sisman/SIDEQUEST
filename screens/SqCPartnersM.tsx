import { ShellM } from "@/features/console-b/Shell";
import { PartnersBody } from "@/features/console-b/bodies";
import type { PartnersData } from "@/features/console-b/queries";

// Design: design-ref/SqCPartnersM.dc.html (phone, 390)
export default function SqCPartnersM(props: PartnersData) {
  return (
    <ShellM title="Partners" sub={`${props.brands.length} brands, ${props.pending.length} waiting for approval`} img={props.event.img}>
      <PartnersBody {...props} />
    </ShellM>
  );
}
