import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import SqTastesM from "@/screens/SqTastesM";
import SqTastesD from "@/screens/SqTastesD";

export default async function Page() {
  const fan = await requireFan({ onboarding: true });
  const data = { selected: fan.tastes ?? [], next: fan.onboarded ? "Save" : "Continue" };
  return <Responsive m={<SqTastesM {...data} />} d={<SqTastesD {...data} />} />;
}
