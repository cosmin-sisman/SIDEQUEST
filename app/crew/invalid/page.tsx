import { Responsive } from "@/components/Responsive";
import SqKInvalidM from "@/screens/SqKInvalidM";
import SqKInvalidD from "@/screens/SqKInvalidD";

export default function Page() {
  return <Responsive m={<SqKInvalidM />} d={<SqKInvalidD />} />;
}
