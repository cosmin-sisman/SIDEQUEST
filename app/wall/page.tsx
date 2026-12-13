import { headers } from "next/headers";
import { Responsive } from "@/components/Responsive";
import { wallData } from "@/features/wall/queries";
import SqWallM from "@/screens/SqWallM";
import SqWallD from "@/screens/SqWallD";

export const dynamic = "force-dynamic";

export default async function Page() {
  const h = await headers();
  const origin = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host") ?? "localhost:3000"}`;
  const data = await wallData(origin);
  return <Responsive m={<SqWallM {...data} />} d={<SqWallD {...data} />} />;
}
