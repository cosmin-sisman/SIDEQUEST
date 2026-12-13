import { Responsive } from "@/components/Responsive";
import SqCFraudM from "@/screens/SqCFraudM";
import SqCFraudD from "@/screens/SqCFraudD";
import { loadFraud } from "@/features/console-b/queries";

export default async function Page() {
  const data = await loadFraud();
  return <Responsive m={<SqCFraudM {...data} />} d={<SqCFraudD {...data} />} />;
}
