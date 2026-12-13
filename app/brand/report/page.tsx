import { Responsive } from "@/components/Responsive";
import { brandData } from "@/features/brand/queries";
import { BRAND_ROLES, requireStaff } from "@/lib/session";
import SqBReportM from "@/screens/SqBReportM";
import SqBReportD from "@/screens/SqBReportD";

export default async function Page({ searchParams }: { searchParams: Promise<{ brand?: string }> }) {
  const staff = await requireStaff(BRAND_ROLES);
  const { brand } = await searchParams;
  const b = await brandData(staff, brand);
  return <Responsive m={<SqBReportM b={b} />} d={<SqBReportD b={b} />} />;
}
