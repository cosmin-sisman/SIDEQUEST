import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { accountData } from "@/features/auth/queries";
import SqPrivacyM from "@/screens/SqPrivacyM";
import SqPrivacyD from "@/screens/SqPrivacyD";

export default async function Page() {
  const fan = await requireFan();
  const a = await accountData(fan);
  return <Responsive m={<SqPrivacyM a={a} />} d={<SqPrivacyD a={a} />} />;
}
