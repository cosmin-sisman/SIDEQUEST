import { Responsive } from "@/components/Responsive";
import SqAccountsM from "@/screens/SqAccountsM";
import SqAccountsD from "@/screens/SqAccountsD";

export default function Page() {
  return <Responsive m={<SqAccountsM />} d={<SqAccountsD />} />;
}
