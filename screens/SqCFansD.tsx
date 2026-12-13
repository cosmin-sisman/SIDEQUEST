import { ShellD } from "@/features/console-b/Shell";
import { FansBody } from "@/features/console-b/bodies";
import type { FansData } from "@/features/console-b/queries";

// Design: design-ref/SqCFansD.dc.html (desktop, 1440)
export default function SqCFansD(props: FansData) {
  return (
    <ShellD active="Fans" title="Fans" sub={`${props.fans.length} fans shown`}>
      <FansBody {...props} wide />
    </ShellD>
  );
}
