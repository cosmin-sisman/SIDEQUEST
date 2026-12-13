import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { loadLevels } from "@/features/rewards/queries";
import SqLevelsM from "@/screens/SqLevelsM";
import SqLevelsD from "@/screens/SqLevelsD";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const fan = await requireFan();
  const data = await loadLevels(fan);
  return (
    <>
      <Responsive m={<SqLevelsM {...data} />} d={<SqLevelsD {...data} />} />
    </>
  );
}
