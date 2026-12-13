import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { accountData } from "@/features/auth/queries";
import SqSettingsM from "@/screens/SqSettingsM";
import SqSettingsD from "@/screens/SqSettingsD";

export default async function Page() {
  const fan = await requireFan();
  const a = await accountData(fan);
  return <Responsive m={<SqSettingsM a={a} />} d={<SqSettingsD a={a} />} />;
}
