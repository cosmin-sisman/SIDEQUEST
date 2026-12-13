import { Responsive } from "@/components/Responsive";
import SqTodayM from "@/screens/SqTodayM";
import SqTodayD from "@/screens/SqTodayD";

export default function Page() {
  return <Responsive m={<SqTodayM />} d={<SqTodayD />} />;
}
