import { ShellM } from "@/features/console-b/Shell";
import { FraudBody } from "@/features/console-b/bodies";
import type { FraudData } from "@/features/console-b/queries";

// Design: design-ref/SqCFraudM.dc.html (phone, 390)
export default function SqCFraudM(props: FraudData) {
  return (
    <ShellM title="Fraud" sub={`${props.open} open flags, ${props.onHold} fans on hold`} img={props.event.img}>
      <FraudBody {...props} />
    </ShellM>
  );
}
