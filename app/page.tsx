import { Responsive } from "@/components/Responsive";
import SqSplashM from "@/screens/SqSplashM";
import SqSplashD from "@/screens/SqSplashD";

export default function Page() {
  return <Responsive m={<SqSplashM />} d={<SqSplashD />} />;
}
