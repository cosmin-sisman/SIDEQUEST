import { redirect } from "next/navigation";
import QRCode from "qrcode";
import { Responsive } from "@/components/Responsive";
import { loadProof } from "@/features/proofs/load";
import { questHref } from "@/lib/routes";
import SqPCrewM from "@/screens/SqPCrewM";
import SqPCrewD from "@/screens/SqPCrewD";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await loadProof("crew_scan", (await searchParams).step);
  if (d.state === "passed") redirect(questHref(d.quest));
  // The fan's own code as a QR for the crew to scan.
  const qr = d.fan.invite_code ? await QRCode.toString(d.fan.invite_code, { type: "svg", margin: 0, color: { dark: "#100c24", light: "#0000" } }) : undefined;
  return <Responsive m={<SqPCrewM d={d} qr={qr} />} d={<SqPCrewD d={d} qr={qr} />} />;
}
