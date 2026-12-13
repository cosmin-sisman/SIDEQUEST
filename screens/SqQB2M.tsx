import { WizM, StepsBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQB2M.dc.html (phone, 390)
export default function SqQB2M(props: BuilderData) {
  return (
    <WizM at={2} data={props}>
      <StepsBody {...props} />
    </WizM>
  );
}
