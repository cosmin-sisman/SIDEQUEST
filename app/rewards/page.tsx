import { Responsive } from "@/components/Responsive";
import SqWalletM from "@/screens/SqWalletM";
import SqWalletD from "@/screens/SqWalletD";

export default function Page() {
  return <Responsive m={<SqWalletM />} d={<SqWalletD />} />;
}
