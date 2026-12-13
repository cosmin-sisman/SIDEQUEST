import { Responsive } from "@/components/Responsive";
import { artistData } from "@/features/brand/queries";
import { ARTIST_ROLES, requireStaff } from "@/lib/session";
import SqAHomeM from "@/screens/SqAHomeM";
import SqAHomeD from "@/screens/SqAHomeD";

export default async function Page({ searchParams }: { searchParams: Promise<{ artist?: string }> }) {
  const staff = await requireStaff(ARTIST_ROLES);
  const { artist } = await searchParams;
  const a = await artistData(staff, artist);
  return <Responsive m={<SqAHomeM a={a} staffName={staff.name} />} d={<SqAHomeD a={a} staffName={staff.name} />} />;
}
