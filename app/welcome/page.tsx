import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { getFan } from "@/lib/session";
import { welcomeQuests, welcomeStats } from "@/features/auth/queries";
import SqWelcomeM from "@/screens/SqWelcomeM";
import SqWelcomeD from "@/screens/SqWelcomeD";

export default async function Page() {
  const fan = await getFan();
  if (fan?.onboarded && fan.status !== "deleting") redirect("/today");
  const [quests, stats] = await Promise.all([welcomeQuests(), welcomeStats()]);
  return <Responsive m={<SqWelcomeM quests={quests} />} d={<SqWelcomeD quests={quests} stats={stats} />} />;
}
