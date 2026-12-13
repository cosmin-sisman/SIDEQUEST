import { Responsive } from "@/components/Responsive";
import SqCAnalyticsM from "@/screens/SqCAnalyticsM";
import SqCAnalyticsD from "@/screens/SqCAnalyticsD";
import { loadAnalytics } from "@/features/console-b/queries";

export default async function Page() {
  const data = await loadAnalytics();
  return <Responsive m={<SqCAnalyticsM {...data} />} d={<SqCAnalyticsD {...data} />} />;
}
