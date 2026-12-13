import { Responsive } from "@/components/Responsive";
import { brandData } from "@/features/brand/queries";
import { BRAND_ROLES, requireStaff } from "@/lib/session";
import SqBHomeM from "@/screens/SqBHomeM";
import SqBHomeD from "@/screens/SqBHomeD";

export default async function Page({ searchParams }: { searchParams: Promise<{ brand?: string; sent?: string }> }) {
  const staff = await requireStaff(BRAND_ROLES);
  const { brand, sent } = await searchParams;
  const b = await brandData(staff, brand);
  return <Responsive m={<SqBHomeM b={b} sent={!!sent} />} d={<SqBHomeD b={b} sent={!!sent} />} />;
}
