import { Responsive } from "@/components/Responsive";
import SqSignUpM from "@/screens/SqSignUpM";
import SqSignUpD from "@/screens/SqSignUpD";

export default async function Page({ searchParams }: { searchParams: Promise<{ invite?: string }> }) {
  const { invite } = await searchParams;
  const code = typeof invite === "string" ? invite.slice(0, 24) : undefined;
  return <Responsive m={<SqSignUpM invite={code} />} d={<SqSignUpD invite={code} />} />;
}
