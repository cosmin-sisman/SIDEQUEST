import { WizM, LibBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQBLibM.dc.html (phone, 390)
export default function SqQBLibM(props: BuilderData) {
  return (
    <WizM at={2} data={props}>
      <LibBody {...props} />
    </WizM>
  );
}
