import { Responsive } from "@/components/Responsive";
import SqLoadingM from "@/screens/SqLoadingM";
import SqLoadingD from "@/screens/SqLoadingD";

export default function Loading() {
  return <Responsive m={<SqLoadingM />} d={<SqLoadingD />} />;
}
