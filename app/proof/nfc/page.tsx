import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { loadProof } from "@/features/proofs/load";
import { questHref } from "@/lib/routes";
import SqPNfcM from "@/screens/SqPNfcM";
import SqPNfcD from "@/screens/SqPNfcD";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await loadProof("nfc_tap", (await searchParams).step);
  if (d.state === "passed") redirect(questHref(d.quest));
  return <Responsive m={<SqPNfcM d={d} />} d={<SqPNfcD d={d} />} />;
}
