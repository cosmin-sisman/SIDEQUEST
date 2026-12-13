import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { Ico, MapArtM } from "@/features/home/icons";
import { Chips } from "@/features/home/ui";
import { Legend, Pins, PlaceSheet } from "@/features/home/MapParts";
import type { MapData } from "@/features/home/queries";

// Design: design-ref/SqMapM.dc.html (phone, 390)
export default function SqMapM({ kinds, pins, list, selected }: MapData) {
  const off = list.filter((p) => p.x < 0 || p.y < 0);
  const back = kinds.find((k) => k.on)?.href ?? "/map";
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px" }}>
      <div className="rel">
        <div className="rel hid" style={{ height: "844px", borderRadius: "0px" }}>
          <MapArtM />
          <Pins pins={pins} />
        </div>
        <div className="rw g8" style={{ position: "absolute", left: "16px", right: "72px", top: "20px", overflowX: "auto" }}>
          <Chips chips={kinds} on="lime" off="glass" />
        </div>
        <div style={{ position: "absolute", right: "16px", top: "20px" }} className="col g8">
          <Link className="ib glass" href="/search" aria-label="Search">
            <Ico k="i8" s={20} />
          </Link>
          <Link className="ib glass" href="/map" aria-label="Show the whole map">
            <Ico k="i20" s={20} />
          </Link>
        </div>
        <div style={{ position: "absolute", left: "12px", right: "12px", bottom: "100px" }}>
          {selected ? (
            <PlaceSheet place={selected} closeHref={back} />
          ) : (
            <div className="card col g10" style={{ padding: "14px 16px", borderRadius: "26px" }}>
              <span className="b">{pins.length ? "Tap a place to see its quests" : off.length ? "Places of this event" : "No places on the map yet"}</span>
              <Legend />
              {off.length ? (
                <div className="rw g8" style={{ overflowX: "auto" }}>
                  {off.map((p) => (
                    <Link key={p.id} className="cp sur nw" href={p.href} style={{ flexShrink: "0" }}>
                      <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: p.colour, display: "block" }} />
                      {p.name}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
      <FanTabBar active="Map" />
    </div>
  );
}
