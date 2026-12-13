import { Responsive } from "@/components/Responsive";
import SqMaintenanceM from "@/screens/SqMaintenanceM";
import SqMaintenanceD from "@/screens/SqMaintenanceD";

export default function Page() {
  return <Responsive m={<SqMaintenanceM />} d={<SqMaintenanceD />} />;
}
