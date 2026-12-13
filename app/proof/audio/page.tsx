import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { loadProof } from "@/features/proofs/load";
import { questHref } from "@/lib/routes";
import SqPAudioM from "@/screens/SqPAudioM";
import SqPAudioD from "@/screens/SqPAudioD";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await loadProof("audio_match", (await searchParams).step);
  if (d.state === "passed") redirect(questHref(d.quest));
  return <Responsive m={<SqPAudioM d={d} />} d={<SqPAudioD d={d} />} />;
}
