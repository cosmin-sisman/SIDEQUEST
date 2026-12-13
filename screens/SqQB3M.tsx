import { WizM, RewardsBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQB3M.dc.html (phone, 390)
export default function SqQB3M(props: BuilderData) {
  return (
    <WizM at={3} data={props}>
      <RewardsBody {...props} />
    </WizM>
  );
}
