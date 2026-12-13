import { notFound } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import SqFriendM from "@/screens/SqFriendM";
import SqFriendD from "@/screens/SqFriendD";
import { requireFan } from "@/lib/session";
import { loadFriend } from "@/features/friends/queries";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const fan = await requireFan();
  const { id } = await searchParams;
  const data = await loadFriend(fan, id ?? "");
  if (!data) notFound();
  return <Responsive m={<SqFriendM data={data} />} d={<SqFriendD data={data} />} />;
}
