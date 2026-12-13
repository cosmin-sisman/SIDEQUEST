import { WizM, ReviewBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQB5M.dc.html (phone, 390)
export default function SqQB5M(props: BuilderData) {
  return (
    <WizM at={5} data={props}>
      <ReviewBody {...props} />
    </WizM>
  );
}
