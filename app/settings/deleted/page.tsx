import { cookies } from "next/headers";
import { Responsive } from "@/components/Responsive";
import { dayMonth } from "@/features/auth/queries";
import SqDeletedM from "@/screens/SqDeletedM";
import SqDeletedD from "@/screens/SqDeletedD";

export default async function Page() {
  const iso = (await cookies()).get("sq_deleted")?.value;
  const when = iso && !Number.isNaN(Date.parse(iso)) ? new Date(iso) : new Date(Date.now() + 30 * 86_400_000);
  const days = Math.max(0, Math.ceil((when.getTime() - Date.now()) / 86_400_000));
  const data = { date: dayMonth(when.toISOString()), days };
  return <Responsive m={<SqDeletedM {...data} />} d={<SqDeletedD {...data} />} />;
}
