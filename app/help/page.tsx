import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { accountData } from "@/features/auth/queries";
import SqHelpM from "@/screens/SqHelpM";
import SqHelpD from "@/screens/SqHelpD";

export default async function Page() {
  const fan = await requireFan();
  const a = await accountData(fan);
  return <Responsive m={<SqHelpM a={a} />} d={<SqHelpD a={a} />} />;
}
