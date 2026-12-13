import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { accountData } from "@/features/auth/queries";
import SqProfileM from "@/screens/SqProfileM";
import SqProfileD from "@/screens/SqProfileD";

export default async function Page() {
  const fan = await requireFan();
  const a = await accountData(fan);
  return <Responsive m={<SqProfileM a={a} />} d={<SqProfileD a={a} />} />;
}
