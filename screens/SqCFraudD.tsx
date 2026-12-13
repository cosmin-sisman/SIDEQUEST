import { ShellD } from "@/features/console-b/Shell";
import { FraudBody } from "@/features/console-b/bodies";
import type { FraudData } from "@/features/console-b/queries";

// Design: design-ref/SqCFraudD.dc.html (desktop, 1440)
export default function SqCFraudD(props: FraudData) {
  return (
    <ShellD active="Fraud" title="Fraud" sub={`${props.open} open flags, ${props.onHold} fans on hold`}>
      <FraudBody {...props} wide />
    </ShellD>
  );
}
