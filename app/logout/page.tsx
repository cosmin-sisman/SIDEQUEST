import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { accountData } from "@/features/auth/queries";
import SqLogoutM from "@/screens/SqLogoutM";
import SqLogoutD from "@/screens/SqLogoutD";

export default async function Page() {
  const fan = await requireFan();
  const a = await accountData(fan);
  return <Responsive m={<SqLogoutM a={a} />} d={<SqLogoutD a={a} />} />;
}
