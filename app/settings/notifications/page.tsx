import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { accountData } from "@/features/auth/queries";
import SqNotifsM from "@/screens/SqNotifsM";
import SqNotifsD from "@/screens/SqNotifsD";

export default async function Page() {
  const fan = await requireFan();
  const a = await accountData(fan);
  return <Responsive m={<SqNotifsM a={a} />} d={<SqNotifsD a={a} />} />;
}
