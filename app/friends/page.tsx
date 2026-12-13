import { Responsive } from "@/components/Responsive";
import SqFriendsM from "@/screens/SqFriendsM";
import SqFriendsD from "@/screens/SqFriendsD";
import { requireFan } from "@/lib/session";
import { loadFriends, type Board } from "@/features/friends/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ by?: string }> }) {
  const fan = await requireFan();
  const { by } = await searchParams;
  const board: Board = by === "week" || by === "all" ? by : "season";
  const data = await loadFriends(fan, board);
  return <Responsive m={<SqFriendsM data={data} />} d={<SqFriendsD data={data} />} />;
}
