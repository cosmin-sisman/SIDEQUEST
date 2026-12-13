import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { accountData } from "@/features/auth/queries";
import SqDelete2M from "@/screens/SqDelete2M";
import SqDelete2D from "@/screens/SqDelete2D";

export default async function Page() {
  const fan = await requireFan();
  const a = await accountData(fan);
  return <Responsive m={<SqDelete2M a={a} />} d={<SqDelete2D a={a} />} />;
}
