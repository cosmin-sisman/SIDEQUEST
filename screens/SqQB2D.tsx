import { WizD, StepsBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQB2D.dc.html (desktop, 1440)
export default function SqQB2D(props: BuilderData) {
  return (
    <WizD at={2} data={props}>
      <StepsBody {...props} wide />
    </WizD>
  );
}
