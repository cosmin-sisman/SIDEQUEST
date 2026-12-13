import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { crewHints } from "@/features/crew/queries";
import { db } from "@/lib/supabase/admin";
import { DEMO, getCrew } from "@/lib/session";
import SqKSignInM from "@/screens/SqKSignInM";
import SqKSignInD from "@/screens/SqKSignInD";

export default async function Page({ searchParams }: { searchParams: Promise<{ shift?: string }> }) {
  const [{ shift }, crew] = await Promise.all([searchParams, getCrew()]);
  if (crew && !shift) redirect("/crew/scan");
  const [event, place, hints] = await Promise.all([
    db().from("events").select("name").order("status", { ascending: false }).order("starts_at").limit(1).maybeSingle(),
    crew?.stand_place_id ? db().from("places").select("name").eq("id", crew.stand_place_id).maybeSingle() : null,
    DEMO && !crew ? crewHints() : null,
  ]);
  const data = {
    event: event.data?.name ?? "the event",
    shift: crew ? { name: crew.name, role: crew.role, stand: place?.data?.name ?? "Stand", standCode: crew.stand_code ?? "" } : null,
    hints,
  };
  return <Responsive m={<SqKSignInM {...data} />} d={<SqKSignInD {...data} />} />;
}
