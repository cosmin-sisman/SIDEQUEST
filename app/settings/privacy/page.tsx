import { Responsive } from "@/components/Responsive";
import SqPrivacyM from "@/screens/SqPrivacyM";
import SqPrivacyD from "@/screens/SqPrivacyD";

export default function Page() {
  return <Responsive m={<SqPrivacyM />} d={<SqPrivacyD />} />;
}
