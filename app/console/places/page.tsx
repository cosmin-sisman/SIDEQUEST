import { Responsive } from "@/components/Responsive";
import SqCPlacesM from "@/screens/SqCPlacesM";
import SqCPlacesD from "@/screens/SqCPlacesD";

export default function Page() {
  return <Responsive m={<SqCPlacesM />} d={<SqCPlacesD />} />;
}
