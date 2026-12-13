import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { getFan } from "@/lib/session";
import SqSplashM from "@/screens/SqSplashM";
import SqSplashD from "@/screens/SqSplashD";

export default async function Page() {
  const fan = await getFan();
  if (fan) redirect(fan.onboarded ? "/today" : "/setup");
  return <Responsive m={<SqSplashM />} d={<SqSplashD />} />;
}
