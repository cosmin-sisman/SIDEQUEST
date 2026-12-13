import { WizD, RulesBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQB4D.dc.html (desktop, 1440)
export default function SqQB4D(props: BuilderData) {
  return (
    <WizD at={4} data={props}>
      <RulesBody {...props} wide />
    </WizD>
  );
}
