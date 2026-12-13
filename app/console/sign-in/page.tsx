import { redirect } from "next/navigation";
import { Responsive } from "@/components/Responsive";
import { getStaff, staffHome } from "@/lib/session";
import { safeEvent } from "@/features/console/queries";
import SqCSignInM from "@/screens/SqCSignInM";
import SqCSignInD from "@/screens/SqCSignInD";

const DEMO_STAFF = ["organizer@example.com", "moderator@example.com", "brand@example.com", "artist@example.com"];

export default async function Page() {
  const staff = await getStaff();
  if (staff) redirect(staffHome(staff.role));
  const event = await safeEvent();
  const demo = process.env.DEMO_HINTS === "1" ? { emails: DEMO_STAFF, password: process.env.DEMO_PASSWORD ?? "" } : null;
  const props = { img: event?.img ?? null, demo };
  return <Responsive m={<SqCSignInM {...props} />} d={<SqCSignInD {...props} />} />;
}
