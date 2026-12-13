import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { getFan } from "@/lib/session";
import { welcomeQuests } from "@/features/auth/queries";
import SqWelcomeM from "@/screens/SqWelcomeM";
import SqWelcomeD from "@/screens/SqWelcomeD";

export default async function Page() {
  const fan = await getFan();
  if (fan?.onboarded && fan.status !== "deleting") redirect("/today");
  const quests = await welcomeQuests();
  return <Responsive m={<SqWelcomeM quests={quests} />} d={<SqWelcomeD />} />;
}
