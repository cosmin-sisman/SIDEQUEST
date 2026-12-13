import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { obj } from "@/lib/types";
import SqPermsM from "@/screens/SqPermsM";
import SqPermsD from "@/screens/SqPermsD";

export default async function Page() {
  const fan = await requireFan({ onboarding: true });
  const permissions = obj(fan.permissions);
  return <Responsive m={<SqPermsM permissions={permissions} />} d={<SqPermsD permissions={permissions} />} />;
}
