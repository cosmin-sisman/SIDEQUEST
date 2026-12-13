import { MapArtD } from "@/features/home/icons";
import { Chips, DShell } from "@/features/home/ui";
import { Legend, Pins, PlaceList, PlaceSheet } from "@/features/home/MapParts";
import type { MapData } from "@/features/home/queries";

// Design: design-ref/SqMapD.dc.html (desktop, 1440)
export default function SqMapD({ fan, event, kinds, pins, list, selected }: MapData) {
  const back = kinds.find((k) => k.on)?.href ?? "/map";
  return (
    <DShell active="Map" title="Map" sub={`${list.length} ${list.length === 1 ? "place" : "places"} at ${event.name}`} fan={fan}>
      <div className="dcols">
        <div className="col g12" style={{ minWidth: "0" }}>
          <div className="rel">
            <div className="rel hid" style={{ height: "640px", borderRadius: "26px" }}>
              <MapArtD />
              <Pins pins={pins} />
            </div>
            <div className="rw g8 wr" style={{ position: "absolute", left: "16px", top: "16px", right: "16px" }}>
              <Chips chips={kinds} on="lime" off="glass" />
            </div>
            <div style={{ position: "absolute", left: "16px", bottom: "16px" }}>
              <Legend />
            </div>
          </div>
        </div>
        <div className="col g16" style={{ minWidth: "0" }}>
          {selected ? <PlaceSheet place={selected} closeHref={back} /> : null}
          <PlaceList list={list} />
        </div>
      </div>
    </DShell>
  );
}
