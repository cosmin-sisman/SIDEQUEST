import { WizD, LibBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQBLibD.dc.html (desktop, 1440)
export default function SqQBLibD(props: BuilderData) {
  return (
    <WizD at={2} data={props}>
      <LibBody {...props} wide />
    </WizD>
  );
}
