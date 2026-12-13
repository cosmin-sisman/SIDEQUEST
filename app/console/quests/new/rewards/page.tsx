import { Responsive } from "@/components/Responsive";
import SqQB3M from "@/screens/SqQB3M";
import SqQB3D from "@/screens/SqQB3D";
import { loadBuilder } from "@/features/builder/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; step?: string }> }) {
  const data = await loadBuilder(await searchParams, true);
  return <Responsive m={<SqQB3M {...data} />} d={<SqQB3D {...data} />} />;
}
