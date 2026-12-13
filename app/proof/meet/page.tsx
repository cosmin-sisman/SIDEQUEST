import { Responsive } from "@/components/Responsive";
import SqPMeetM from "@/screens/SqPMeetM";
import SqPMeetD from "@/screens/SqPMeetD";
import { openProof, qrSvg } from "@/features/proofs-b/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await openProof("meet_someone", (await searchParams).step);
  const myCode = d.fan.invite_code ?? "";
  const extra = { myCode, qr: await qrSvg(myCode), initial: (d.fan.first_name?.[0] ?? "?").toUpperCase(), colour: d.fan.colour ?? "#d4ff3a" };
  const rules = ["Find another fan at the event.", "Type their code, or let them scan yours.", "You become friends in the app."];
  const props = { base: d.base, rules, stepId: d.step.id, demo: !!d.cfg.demo, ...extra };
  return (
    <>
      <Responsive m={<SqPMeetM {...props} />} d={<SqPMeetD {...props} />} />
    </>
  );
}
