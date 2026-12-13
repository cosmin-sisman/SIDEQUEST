import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { loadProof } from "@/features/proofs/load";
import { questHref } from "@/lib/routes";
import SqPQrM from "@/screens/SqPQrM";
import SqPQrD from "@/screens/SqPQrD";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await loadProof("qr_scan", (await searchParams).step);
  if (d.state === "passed") redirect(questHref(d.quest));
  return <Responsive m={<SqPQrM d={d} />} d={<SqPQrD d={d} />} />;
}
