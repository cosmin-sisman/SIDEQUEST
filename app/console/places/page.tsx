import { Responsive } from "@/components/Responsive";
import SqCPlacesM from "@/screens/SqCPlacesM";
import SqCPlacesD from "@/screens/SqCPlacesD";
import { loadPlaces } from "@/features/console-b/queries";

export default async function Page() {
  const data = await loadPlaces();
  return <Responsive m={<SqCPlacesM {...data} />} d={<SqCPlacesD {...data} />} />;
}
