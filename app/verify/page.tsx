import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { pendingCode } from "@/features/auth/queries";
import SqVerifyM from "@/screens/SqVerifyM";
import SqVerifyD from "@/screens/SqVerifyD";

export default async function Page() {
  const pending = await pendingCode();
  if (!pending) redirect("/login");
  const data = { email: pending.email, demoCode: pending.code, length: pending.length };
  return <Responsive m={<SqVerifyM {...data} />} d={<SqVerifyD {...data} />} />;
}
