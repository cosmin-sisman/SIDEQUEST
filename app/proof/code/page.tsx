import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { loadProof } from "@/features/proofs/load";
import { questHref } from "@/lib/routes";
import SqPCodeM from "@/screens/SqPCodeM";
import SqPCodeD from "@/screens/SqPCodeD";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await loadProof("hidden_code", (await searchParams).step);
  if (d.state === "passed") redirect(questHref(d.quest));
  return <Responsive m={<SqPCodeM d={d} />} d={<SqPCodeD d={d} />} />;
}
