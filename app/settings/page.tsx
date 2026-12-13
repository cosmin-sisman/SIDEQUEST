import { Responsive } from "@/components/Responsive";
import SqSettingsM from "@/screens/SqSettingsM";
import SqSettingsD from "@/screens/SqSettingsD";

export default function Page() {
  return <Responsive m={<SqSettingsM />} d={<SqSettingsD />} />;
}
