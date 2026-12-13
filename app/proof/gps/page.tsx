import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { loadProof } from "@/features/proofs/load";
import { questHref } from "@/lib/routes";
import SqPGpsM from "@/screens/SqPGpsM";
import SqPGpsD from "@/screens/SqPGpsD";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await loadProof("gps_geofence", (await searchParams).step);
  if (d.state === "passed") redirect(questHref(d.quest));
  return <Responsive m={<SqPGpsM d={d} />} d={<SqPGpsD d={d} />} />;
}
