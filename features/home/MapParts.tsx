import Link from "next/link";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { Ico } from "./icons";
import { cap, DENSITY, type MapData, type Pin } from "./queries";

/** Places on the drawn map, positioned with map_x / map_y (percent) and coloured by density. */
export function Pins({ pins }: { pins: Pin[] }) {
  return (
    <>
      {pins.map((p) => {
        const s = p.on ? 56 : 46;
        return (
          <Link key={p.id} href={p.href} aria-label={`${p.name}, ${(DENSITY[p.density] ?? DENSITY.free).label}`} aria-current={p.on ? "true" : undefined} style={{ position: "absolute", left: `${p.x}%`, top: `${p.y}%`, width: `${s}px`, height: `${s}px`, margin: `-${s / 2}px 0 0 -${s / 2}px`, zIndex: p.on ? 2 : 1 }}>
            {p.img ? (
              <img src={media(p.img)} alt="" style={{ width: `${s}px`, height: `${s}px`, borderRadius: "99px", objectFit: "cover", border: `3px solid ${p.colour}`, boxSizing: "border-box" }} />
            ) : (
              <span className="it" style={{ width: `${s}px`, height: `${s}px`, borderRadius: "99px", background: "#1b1638", color: p.colour, border: `3px solid ${p.colour}`, boxSizing: "border-box" }}>
                <Ico k="i16" s={20} />
              </span>
            )}
            {p.xp ? (
              <span className="cp lime mono sm" style={{ position: "absolute", left: "50%", bottom: "-12px", transform: "translateX(-50%)" }}>
                +{fmt(p.xp)}
              </span>
            ) : null}
          </Link>
        );
      })}
    </>
  );
}

export function Legend() {
  return (
    <span className="rw g8 wr">
      {Object.entries(DENSITY).map(([k, v]) => (
        <span key={k} className="cp glass sm">
          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: v.colour, display: "block" }} />
          {v.label}
        </span>
      ))}
    </span>
  );
}

/** Sheet of the selected place: name, kind, density and the quest steps there. */
export function PlaceSheet({ place, closeHref }: { place: NonNullable<MapData["selected"]>; closeHref: string }) {
  const d = DENSITY[place.density] ?? DENSITY.free;
  return (
    <div className="card" style={{ overflow: "hidden", borderRadius: "26px" }}>
      <div className="ph" style={{ height: "120px", borderRadius: "0" }}>
        <img src={media(place.img)} alt="" style={{ objectPosition: "center" }} />
        <div className="scr" />
        <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
          <Ico k="i16" s={14} c="#d4ff3a" />
          {[cap(place.kind), place.brand].filter(Boolean).join(", ")}
        </span>
        <Link className="ib glass sm" href={closeHref} aria-label="Close" style={{ position: "absolute", right: "12px", top: "12px" }}>
          <Ico k="i14" s={16} />
        </Link>
      </div>
      <div className="col g12" style={{ padding: "14px 16px 16px" }}>
        <div className="rw jb g8">
          <h2 className="dsp f24">{place.name}</h2>
          <span className="f13 nw sb" style={{ color: d.colour }}>
            {d.label}
          </span>
        </div>
        {place.steps.length ? (
          place.steps.slice(0, 4).map((s, i) => (
            <Link key={s.id} className={i === 0 ? "bt full" : "rw jb g8"} href={s.href} style={i === 0 ? undefined : { padding: "2px 2px" }}>
              <span className="el">
                {s.title}
                {i === 0 || !s.quest ? "" : `, ${s.quest}`}
              </span>
              <span className="mono f13 nw">{s.state || `+${fmt(s.xp)} XP`}</span>
            </Link>
          ))
        ) : (
          <span className="mut f13">No quest steps at this place right now.</span>
        )}
      </div>
    </div>
  );
}

export function PlaceList({ list }: { list: Pin[] }) {
  if (!list.length) return <span className="mut f13">No places on the map yet.</span>;
  return (
    <div className="card">
      {list.map((p) => (
        <Link key={p.id} className="lr" href={p.href}>
          <span style={{ width: "10px", height: "10px", borderRadius: "9px", background: p.colour, flexShrink: "0" }} />
          <span className="col f1">
            <span className="b">{p.name}</span>
            <span className="mut f13">
              {cap(p.kind)}, {(DENSITY[p.density] ?? DENSITY.free).label.toLowerCase()}
            </span>
          </span>
          {p.xp ? <span className="mono lime f13">+{fmt(p.xp)} XP</span> : <Ico k="i6" s={18} c="#a9a3c9" />}
        </Link>
      ))}
    </div>
  );
}
