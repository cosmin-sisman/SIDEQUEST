import { WizD, BasicsBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQB1D.dc.html (desktop, 1440)
export default function SqQB1D(props: BuilderData) {
  return (
    <WizD at={1} data={props}>
      <BasicsBody {...props} wide />
    </WizD>
  );
}
