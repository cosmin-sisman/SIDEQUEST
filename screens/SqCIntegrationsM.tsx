import { ShellM } from "@/features/console-b/Shell";
import { IntegrationsBody } from "@/features/console-b/bodies";
import type { IntegrationsData } from "@/features/console-b/queries";

// Design: design-ref/SqCIntegrationsM.dc.html (phone, 390)
export default function SqCIntegrationsM(props: IntegrationsData) {
  return (
    <ShellM title="Integrations" sub={`${props.items.length} services, ${props.connected} connected`} img={props.event.img}>
      <IntegrationsBody {...props} />
    </ShellM>
  );
}
