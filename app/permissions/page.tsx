import { Responsive } from "@/components/Responsive";
import SqPermsM from "@/screens/SqPermsM";
import SqPermsD from "@/screens/SqPermsD";

export default function Page() {
  return <Responsive m={<SqPermsM />} d={<SqPermsD />} />;
}
