import { WizD, ReviewBody } from "@/features/builder/Wizard";
import type { BuilderData } from "@/features/builder/queries";

// Design: design-ref/SqQB5D.dc.html (desktop, 1440)
export default function SqQB5D(props: BuilderData) {
  return (
    <WizD at={5} data={props}>
      <ReviewBody {...props} wide />
    </WizD>
  );
}
