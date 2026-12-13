import { Responsive } from "@/components/Responsive";
import SqDeletedM from "@/screens/SqDeletedM";
import SqDeletedD from "@/screens/SqDeletedD";

export default function Page() {
  return <Responsive m={<SqDeletedM />} d={<SqDeletedD />} />;
}
