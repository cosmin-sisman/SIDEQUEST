import { Responsive } from "@/components/Responsive";
import SqSetupM from "@/screens/SqSetupM";
import SqSetupD from "@/screens/SqSetupD";

export default function Page() {
  return <Responsive m={<SqSetupM />} d={<SqSetupD />} />;
}
