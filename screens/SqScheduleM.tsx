import Link from "next/link";
import { media } from "@/lib/media";
import { FanTabBar } from "@/components/shell/FanTabBar";

// Design: design-ref/SqScheduleM.dc.html (phone, 390)
export default function SqScheduleM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/event" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span className="b f16">
          Schedule
        </span>
        <button type="button" className="ib" aria-label="Filter">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h16M7 12h10M10 18h4" />
          </svg>
        </button>
      </div>
      <div className="px" style={{ paddingTop: "18px" }}>
        <div className="sg full">
          <span className="">
            Fri 9
          </span>
          <span className="on">
            Sat 10
          </span>
          <span className="">
            Sun 11
          </span>
        </div>
      </div>
      <div className="px rw g8" style={{ paddingTop: "12px", overflow: "hidden" }}>
        <span className="cp on">
          All stages
        </span>
        <span className="cp sur">
          Main
        </span>
        <span className="cp sur">
          Small
        </span>
        <span className="cp sur">
          Forest
        </span>
        <span className="cp sur">
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
          </svg>
          Saved
        </span>
      </div>
      <div className="px" style={{ paddingTop: "12px" }}>
        <div className="rw g12" style={{ padding: "12px 0", borderTop: "1px solid #3a3368" }}>
          <span className="mono f14 mut" style={{ width: "44px" }}>
            21:30
          </span>
          <img className="th" src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="" style={{ width: "52px", height: "52px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">
              Luna Vale
            </span>
            <span className="mut f13">
              Small Stage, Indie folk
            </span>
          </span>
          <span className="col ae g4">
            <span className="mono lime f13">
              +80
            </span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#ff5b3a" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
            </svg>
          </span>
        </div>
        <div className="rw g12" style={{ padding: "12px 0", borderTop: "1px solid #3a3368" }}>
          <span className="mono f14 mut" style={{ width: "44px" }}>
            21:45
          </span>
          <img className="th" src={media("2a010a6c5f7820f47739543b8b26c31a.jpg")} alt="" style={{ width: "52px", height: "52px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">
              Mono Fjord
            </span>
            <span className="mut f13">
              Forest Stage, House
            </span>
          </span>
          <span className="col ae g4">
            <span className="mono lime f13">
              +60
            </span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
            </svg>
          </span>
        </div>
        <div className="rw g12" style={{ padding: "12px 0", borderTop: "1px solid #3a3368" }}>
          <span className="mono f14 mut" style={{ width: "44px" }}>
            22:30
          </span>
          <img className="th" src={media("42e6d6e87e7a855e5f9107a6c72809e3.jpg")} alt="" style={{ width: "52px", height: "52px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">
              Ilinca Rae
            </span>
            <span className="mut f13">
              Main Stage, Pop
            </span>
          </span>
          <span className="col ae g4">
            <span className="mono lime f13">
              +100
            </span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#ff5b3a" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
            </svg>
          </span>
        </div>
        <div className="rw g12" style={{ padding: "12px 0", borderTop: "1px solid #3a3368" }}>
          <span className="mono f14 mut" style={{ width: "44px" }}>
            23:00
          </span>
          <img className="th" src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ width: "52px", height: "52px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">
              Lumen goes dark
            </span>
            <span className="mut f13">
              Lumen, Live moment
            </span>
          </span>
          <span className="col ae g4">
            <span className="mono lime f13">
              +150
            </span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#ff5b3a" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
            </svg>
          </span>
        </div>
        <div className="rw g12" style={{ padding: "12px 0", borderTop: "1px solid #3a3368" }}>
          <span className="mono f14 mut" style={{ width: "44px" }}>
            23:45
          </span>
          <img className="th" src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="" style={{ width: "52px", height: "52px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">
              Soft Thunder
            </span>
            <span className="mut f13">
              Main Stage, Electronic
            </span>
          </span>
          <span className="col ae g4">
            <span className="mono lime f13">
              +120
            </span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
            </svg>
          </span>
        </div>
        <div className="rw g12" style={{ padding: "12px 0", borderTop: "1px solid #3a3368" }}>
          <span className="mono f14 mut" style={{ width: "44px" }}>
            00:30
          </span>
          <img className="th" src={media("e41a2f1003915d09d5e4fbff5794078d.jpg")} alt="" style={{ width: "52px", height: "52px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1">
            <span className="b">
              Closing fireworks
            </span>
            <span className="mut f13">
              Lake Stage, Finale
            </span>
          </span>
          <span className="col ae g4">
            <span className="mono lime f13">
              +100
            </span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
            </svg>
          </span>
        </div>
      </div>
      <FanTabBar active="Today" />
    </div>
  );
}
