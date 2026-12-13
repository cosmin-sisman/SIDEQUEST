import { Responsive } from "@/components/Responsive";
import { requireStaff } from "@/lib/session";
import SqCCreateM from "@/screens/SqCCreateM";
import SqCCreateD from "@/screens/SqCCreateD";

export default async function Page() {
  const staff = await requireStaff();
  return <Responsive m={<SqCCreateM organizer={staff.org} />} d={<SqCCreateD organizer={staff.org} />} />;
}
