import { Responsive } from "@/components/Responsive";
import { standData } from "@/features/crew/queries";
import { requireCrew } from "@/lib/session";
import SqKScanM from "@/screens/SqKScanM";
import SqKScanD from "@/screens/SqKScanD";

export default async function Page() {
  const crew = await requireCrew();
  const stand = await standData(crew);
  return <Responsive m={<SqKScanM stand={stand} />} d={<SqKScanD stand={stand} />} />;
}
