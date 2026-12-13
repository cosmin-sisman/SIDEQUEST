import { ShellM } from "@/features/console-b/Shell";
import { PlacesBody } from "@/features/console-b/bodies";
import type { PlacesData } from "@/features/console-b/queries";

// Design: design-ref/SqCPlacesM.dc.html (phone, 390)
export default function SqCPlacesM(props: PlacesData) {
  return (
    <ShellM title="Places" sub={`${props.places.length} places on the map`} img={props.event.img}>
      <PlacesBody {...props} />
    </ShellM>
  );
}
