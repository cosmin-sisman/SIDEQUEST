import { Responsive } from "@/components/Responsive";
import SqCTeamM from "@/screens/SqCTeamM";
import SqCTeamD from "@/screens/SqCTeamD";
import { loadTeam } from "@/features/console-b/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ blocked?: string }> }) {
  const [base, sp] = await Promise.all([loadTeam(), searchParams]);
  // ?blocked=<staff id>: the remove action refused a seeded demo account. The name comes from the team list, never from the URL.
  const blocked = sp.blocked ? base.groups.flatMap((g) => g.members).find((m) => m.id === sp.blocked)?.name ?? null : null;
  const data = { ...base, blocked };
  return <Responsive m={<SqCTeamM {...data} />} d={<SqCTeamD {...data} />} />;
}
