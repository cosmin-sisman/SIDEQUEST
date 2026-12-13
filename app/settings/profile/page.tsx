import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { accountData } from "@/features/auth/queries";
import SqEditProfileM from "@/screens/SqEditProfileM";
import SqEditProfileD from "@/screens/SqEditProfileD";

export default async function Page() {
  const fan = await requireFan();
  const a = await accountData(fan);
  return <Responsive m={<SqEditProfileM a={a} />} d={<SqEditProfileD a={a} />} />;
}
