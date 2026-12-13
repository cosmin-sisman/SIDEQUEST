import { Responsive } from "@/components/Responsive";
import SqWelcomeM from "@/screens/SqWelcomeM";
import SqWelcomeD from "@/screens/SqWelcomeD";

export default function Page() {
  return <Responsive m={<SqWelcomeM />} d={<SqWelcomeD />} />;
}
