import { Responsive } from "@/components/Responsive";
import { builderData } from "@/features/brand/queries";
import { BRAND_ROLES, requireStaff } from "@/lib/session";
import SqBBuilderM from "@/screens/SqBBuilderM";
import SqBBuilderD from "@/screens/SqBBuilderD";

export default async function Page({ searchParams }: { searchParams: Promise<{ brand?: string }> }) {
  const staff = await requireStaff(BRAND_ROLES);
  const { brand } = await searchParams;
  const data = await builderData(staff, brand);
  return <Responsive m={<SqBBuilderM data={data} />} d={<SqBBuilderD data={data} />} />;
}
