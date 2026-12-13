import { WizM, BasicsBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQB1M.dc.html (phone, 390)
export default function SqQB1M(props: BuilderData) {
  return (
    <WizM at={1} data={props}>
      <BasicsBody {...props} />
    </WizM>
  );
}
