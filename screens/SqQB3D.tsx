import { WizD, RewardsBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQB3D.dc.html (desktop, 1440)
export default function SqQB3D(props: BuilderData) {
  return (
    <WizD at={3} data={props}>
      <RewardsBody {...props} wide />
    </WizD>
  );
}
