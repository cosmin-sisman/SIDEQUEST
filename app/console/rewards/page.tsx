import { Responsive } from "@/components/Responsive";
import SqCInventoryM from "@/screens/SqCInventoryM";
import SqCInventoryD from "@/screens/SqCInventoryD";

export default function Page() {
  return <Responsive m={<SqCInventoryM />} d={<SqCInventoryD />} />;
}
