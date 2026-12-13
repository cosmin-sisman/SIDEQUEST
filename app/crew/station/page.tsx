import { Responsive } from "@/components/Responsive";
import { standData } from "@/features/crew/queries";
import { requireCrew } from "@/lib/session";
import SqStationM from "@/screens/SqStationM";
import SqStationD from "@/screens/SqStationD";

export default async function Page() {
  const crew = await requireCrew();
  const stand = await standData(crew);
  return <Responsive m={<SqStationM stand={stand} />} d={<SqStationD stand={stand} />} />;
}
