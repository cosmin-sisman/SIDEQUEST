// Loading (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'

export default function SqLoadingM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "844px" } as CSSProperties}>
      <div className="px rw jb" style={{ paddingTop: "24px" }}>
        <span className="col g8">
          <span className="sk" style={{ width: "120px", height: "14px", borderRadius: "7px" }} />
          <span className="sk sh" style={{ width: "190px", height: "30px", borderRadius: "10px" }} />
        </span>
        <span className="sk sh" style={{ width: "44px", height: "44px", borderRadius: "99px" }} />
      </div>
      <div className="px col g14" style={{ paddingTop: "18px" }}>
        <span className="sk sh" style={{ width: "100%", height: "312px", borderRadius: "26px" }} />
        <div className="card col g12" style={{ padding: "14px 16px" }}>
          <span className="sk sh" style={{ width: "150px", height: "14px", borderRadius: "7px" }} />
          <div className="rw jb">
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
            <span className="sk" style={{ width: "34px", height: "34px", borderRadius: "99px" }} />
          </div>
        </div>
        <div className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <span className="sk sh" style={{ width: "60px", height: "60px", borderRadius: "14px" }} />
          <span className="col f1 g8">
            <span className="sk sh" style={{ width: "70%", height: "14px", borderRadius: "7px" }} />
            <span className="sk" style={{ width: "45%", height: "11px", borderRadius: "6px" }} />
          </span>
          <span className="sk" style={{ width: "56px", height: "22px", borderRadius: "11px" }} />
        </div>
        <div className="card rw g12" style={{ padding: "10px", borderRadius: "20px" }}>
          <span className="sk sh" style={{ width: "60px", height: "60px", borderRadius: "14px" }} />
          <span className="col f1 g8">
            <span className="sk sh" style={{ width: "70%", height: "14px", borderRadius: "7px" }} />
            <span className="sk" style={{ width: "45%", height: "11px", borderRadius: "6px" }} />
          </span>
          <span className="sk" style={{ width: "56px", height: "22px", borderRadius: "11px" }} />
        </div>
      </div>
    </div>
  )
}
