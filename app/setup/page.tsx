import { Responsive } from "@/components/Responsive";
import { requireFan } from "@/lib/session";
import { obj } from "@/lib/types";
import SqSetupM from "@/screens/SqSetupM";
import SqSetupD from "@/screens/SqSetupD";

export default async function Page() {
  const f = await requireFan({ onboarding: true });
  const fan = { first_name: f.first_name, last_name: f.last_name, city: f.city, colour: f.colour, birthday: (obj(f.settings).birthday as string) ?? "" };
  return <Responsive m={<SqSetupM fan={fan} />} d={<SqSetupD fan={fan} />} />;
}
