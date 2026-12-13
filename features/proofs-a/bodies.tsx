import { media } from "@/lib/media";
import { stepHref } from "@/lib/routes";
import { cover, DemoCode, FieldForm, Ticks, type P } from "./ui";
import { QrStep } from "./QrStep";
import { GpsStep } from "./GpsStep";
import { NfcStep } from "./NfcStep";
import { MediaStep } from "./MediaStep";
import { AudioStep } from "./AudioStep";

export type Extra = { qr?: string; eventName?: string; eventDates?: string };
export type BodyProps = P & Extra & { desk?: boolean };
const s = (v: unknown): string | undefined => (v === undefined || v === null || v === "" ? undefined : String(v));

export function QrBody({ d, desk }: BodyProps) {
  return <QrStep stepId={d.step.id} desk={desk} demo={!!d.cfg.demo} demoCode={s(d.cfg.demoCode)} hint={s(d.cfg.hint) ?? (d.place ? `Point at the code at ${d.place.name}.` : undefined)} />;
}

export function CodeBody({ d, desk }: BodyProps) {
  return (
    <FieldForm d={d} desk={desk} label="Code" placeholder={s(d.cfg.placeholder)} cta="Check the code" mono>
      {s(d.cfg.hint) ? <p className="mut f13">{s(d.cfg.hint)}</p> : null}
      <DemoCode d={d} />
    </FieldForm>
  );
}

export function GpsBody({ d, desk }: BodyProps) {
  return <GpsStep stepId={d.step.id} desk={desk} demo={!!d.cfg.demo} placeName={d.place?.name} radius={d.place?.radius_m} />;
}

export function NfcBody({ d, desk }: BodyProps) {
  const qr = d.steps.find((x) => x.proof_type === "qr_scan" && x.id !== d.step.id);
  return <NfcStep stepId={d.step.id} desk={desk} demo={!!d.cfg.demo} demoCode={s(d.cfg.demoCode)} qrHref={qr ? stepHref(qr) : undefined} />;
}

export function CrewBody({ d, desk, qr }: BodyProps) {
  return (
    <div className="col g16">
      <div className="tk" style={{ padding: "22px 22px 18px" }}>
        <div className="col ac g14">
          {qr ? <div aria-label="Your code as a QR" style={{ width: "168px", height: "168px" }} dangerouslySetInnerHTML={{ __html: qr }} /> : null}
          <span className="mono f24">{d.fan.invite_code}</span>
        </div>
        <div className="dotl" style={{ margin: "16px -22px 14px" }} />
        <div className="rw jb">
          <span className="col">
            <span className="f12 sb" style={{ opacity: ".6" }}>
              For
            </span>
            <span className="b">{d.place?.name ?? d.quest.title}</span>
          </span>
          <span className="col ae">
            <span className="f12 sb" style={{ opacity: ".6" }}>
              Fan
            </span>
            <span className="b">{[d.fan.first_name, d.fan.last_name].filter(Boolean).join(" ")}</span>
          </span>
        </div>
      </div>
      <FieldForm d={d} desk={desk} label="Stand code the crew tells you" cta="Done" mono>
        <DemoCode d={d} />
      </FieldForm>
    </div>
  );
}

export function TicketBody({ d, desk, eventName, eventDates }: BodyProps) {
  return (
    <QrStep
      stepId={d.step.id}
      desk={desk}
      demo={!!d.cfg.demo}
      demoCode={s(d.cfg.demoCode)}
      startTyping
      typeLabel="Type the order number"
      fieldLabel="Order number"
      cta="Link this ticket"
      hint="Point at the QR on your ticket."
      extra={
        <div className="tk">
          <div className="rw g14" style={{ padding: "16px 18px" }}>
            {cover(d) ? <img className="th" src={media(cover(d))} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectFit: "cover" }} /> : null}
            <span className="col f1">
              <span className="dsp f22">{eventName}</span>
              <span className="f13 sb" style={{ opacity: ".65" }}>
                {eventDates}
              </span>
            </span>
          </div>
          <div className="dotl" />
          <div className="rw jb" style={{ padding: "12px 18px 16px" }}>
            <span className="col">
              <span className="f12 sb" style={{ opacity: ".6" }}>
                Name on your profile
              </span>
              <span className="b">{[d.fan.first_name, d.fan.last_name].filter(Boolean).join(" ")}</span>
            </span>
          </div>
        </div>
      }
    />
  );
}

export function PhotoBody({ d, desk }: BodyProps) {
  return <MediaStep stepId={d.step.id} kind="photo" desk={desk} demo={!!d.cfg.demo} prompt={s(d.cfg.prompt)} poster={cover(d) ? media(cover(d)) : null} pass={Number(d.cfg.pass) || null} />;
}

export function VideoBody({ d, desk }: BodyProps) {
  return <MediaStep stepId={d.step.id} kind="video" desk={desk} demo={!!d.cfg.demo} prompt={s(d.cfg.prompt)} poster={cover(d) ? media(cover(d)) : null} seconds={Number(d.cfg.seconds) || null} pass={Number(d.cfg.pass) || null} />;
}

export function PostBody({ d, desk }: BodyProps) {
  const tag = s(d.cfg.hashtag);
  const network = s(d.cfg.network);
  return (
    <FieldForm
      d={d}
      desk={desk}
      name="url"
      type="url"
      label="Link to your post"
      placeholder="https://"
      cta="Check my post"
      before={
        <div className="rw g8" style={{ flexWrap: "wrap" }}>
          {tag ? <span className="cp lime mono">{tag.startsWith("#") ? tag : `#${tag}`}</span> : null}
          {network ? <span className="cp">{network}</span> : null}
        </div>
      }
    >
      <div className="card" style={{ padding: "16px" }}>
        <Ticks lines={["The post is public", ...(tag ? [`It has ${tag.startsWith("#") ? tag : `#${tag}`}`] : []), "It is on your own account"]} />
        <p className="mut f13" style={{ marginTop: "10px" }}>
          A person looks at every post, so this step goes to review first.
        </p>
      </div>
    </FieldForm>
  );
}

export function AudioBody({ d, desk }: BodyProps) {
  const artist = s(d.cfg.artist);
  return (
    <div className="col g20">
      {artist || d.place ? (
        <div className="card" style={{ padding: "14px" }}>
          <div className="rw g12">
            {cover(d) ? <img className="th" src={media(cover(d))} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectFit: "cover" }} /> : null}
            <span className="col f1">
              <span className="mut f12">Listening for</span>
              <span className="b f17">{artist ?? d.step.title}</span>
              {d.place ? <span className="mut f13">{d.place.name}</span> : null}
            </span>
          </div>
        </div>
      ) : null}
      <AudioStep stepId={d.step.id} desk={desk} demo={!!d.cfg.demo} seconds={Number(d.cfg.seconds) || 6} demoTrack={s(d.cfg.demoTrack)} />
    </div>
  );
}
