import { Responsive } from "@/components/Responsive";
import SqInviteM from "@/screens/SqInviteM";
import SqInviteD from "@/screens/SqInviteD";
import { requireFan } from "@/lib/session";
import { loadInvite } from "@/features/friends/queries";

export default async function Page() {
  const fan = await requireFan();
  const data = await loadInvite(fan);
  return <Responsive m={<SqInviteM data={data} />} d={<SqInviteD data={data} />} />;
}
