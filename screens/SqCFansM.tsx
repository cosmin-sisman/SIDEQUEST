import { ShellM } from "@/features/console-b/Shell";
import { FansBody } from "@/features/console-b/bodies";
import type { FansData } from "@/features/console-b/queries";

// Design: design-ref/SqCFansM.dc.html (phone, 390)
export default function SqCFansM(props: FansData) {
  return (
    <ShellM title="Fans" sub={`${props.fans.length} fans shown`} img={props.event.img}>
      <FansBody {...props} />
    </ShellM>
  );
}
