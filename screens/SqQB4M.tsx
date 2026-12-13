import { WizM, RulesBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQB4M.dc.html (phone, 390)
export default function SqQB4M(props: BuilderData) {
  return (
    <WizM at={4} data={props}>
      <RulesBody {...props} />
    </WizM>
  );
}
