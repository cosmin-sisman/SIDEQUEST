import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { accountData } from "@/features/auth/queries";
import SqAccountsM from "@/screens/SqAccountsM";
import SqAccountsD from "@/screens/SqAccountsD";

export default async function Page() {
  const fan = await requireFan();
  const a = await accountData(fan);
  return <Responsive m={<SqAccountsM a={a} />} d={<SqAccountsD a={a} />} />;
}
