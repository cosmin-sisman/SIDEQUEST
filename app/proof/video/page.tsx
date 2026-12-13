import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { loadProof } from "@/features/proofs/load";
import { questHref } from "@/lib/routes";
import SqPVideoM from "@/screens/SqPVideoM";
import SqPVideoD from "@/screens/SqPVideoD";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await loadProof("video_ai", (await searchParams).step);
  if (d.state === "passed") redirect(questHref(d.quest));
  return <Responsive m={<SqPVideoM d={d} />} d={<SqPVideoD d={d} />} />;
}
