import { Responsive } from "@/components/Responsive";
import SqWallM from "@/screens/SqWallM";
import SqWallD from "@/screens/SqWallD";

export default function Page() {
  return <Responsive m={<SqWallM />} d={<SqWallD />} />;
}
