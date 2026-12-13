import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { loadProof } from "@/features/proofs/load";
import { questHref } from "@/lib/routes";
import SqPPhotoM from "@/screens/SqPPhotoM";
import SqPPhotoD from "@/screens/SqPPhotoD";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await loadProof("photo_ai", (await searchParams).step);
  if (d.state === "passed") redirect(questHref(d.quest));
  return <Responsive m={<SqPPhotoM d={d} />} d={<SqPPhotoD d={d} />} />;
}
