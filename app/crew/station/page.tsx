import { Responsive } from "@/components/Responsive";
import { standData } from "@/features/crew/queries";
import { requireCrew } from "@/lib/session";
import SqStationM from "@/screens/SqStationM";
import SqStationD from "@/screens/SqStationD";

export default async function Page({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  const crew = await requireCrew();
  const { all } = await searchParams;
  const stand = await standData(crew, all ? 60 : 6);
  return <Responsive m={<SqStationM stand={stand} />} d={<SqStationD stand={stand} />} />;
}
