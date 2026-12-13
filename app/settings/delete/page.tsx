import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { accountData } from "@/features/auth/queries";
import SqDelete1M from "@/screens/SqDelete1M";
import SqDelete1D from "@/screens/SqDelete1D";

export default async function Page() {
  const fan = await requireFan();
  const a = await accountData(fan);
  return <Responsive m={<SqDelete1M a={a} />} d={<SqDelete1D a={a} />} />;
}
