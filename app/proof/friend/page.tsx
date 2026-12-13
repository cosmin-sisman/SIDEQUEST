import { Responsive } from "@/components/Responsive";
import SqPFriendM from "@/screens/SqPFriendM";
import SqPFriendD from "@/screens/SqPFriendD";
import { openProof, friendsOf } from "@/features/proofs-b/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const d = await openProof("friend_challenge", (await searchParams).step);
  const extra = { friends: await friendsOf(d.fan.id), xp: d.step.xp ?? 0, points: d.quest.points ?? 0 };
  const rules = ["Pick one of your friends.", "No friends yet? Invite someone first."];
  const props = { base: d.base, rules, stepId: d.step.id, demo: !!d.cfg.demo, ...extra };
  return (
    <>
      <Responsive m={<SqPFriendM {...props} />} d={<SqPFriendD {...props} />} />
    </>
  );
}
