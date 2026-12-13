import { ShellD } from "@/features/console-b/Shell";
import { IntegrationsBody } from "@/features/console-b/bodies";
import type { IntegrationsData } from "@/features/console-b/queries";

// Design: design-ref/SqCIntegrationsD.dc.html (desktop, 1440)
export default function SqCIntegrationsD(props: IntegrationsData) {
  return (
    <ShellD active="Integrations" title="Integrations" sub={`${props.items.length} services, ${props.connected} connected`}>
      <IntegrationsBody {...props} wide />
    </ShellD>
  );
}
