import { ShellD } from "@/features/console-b/Shell";
import { PlacesBody } from "@/features/console-b/bodies";
import type { PlacesData } from "@/features/console-b/queries";

// Design: design-ref/SqCPlacesD.dc.html (desktop, 1440)
export default function SqCPlacesD(props: PlacesData) {
  return (
    <ShellD active="Places" title="Places" sub={`${props.places.length} places on the map`}>
      <PlacesBody {...props} wide />
    </ShellD>
  );
}
