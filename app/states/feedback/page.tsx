import { Responsive } from "@/components/Responsive";
import SqFeedbackM from "@/screens/SqFeedbackM";
import SqFeedbackD from "@/screens/SqFeedbackD";

export default async function Page({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams;
  const page = (from ?? "/states/feedback").slice(0, 200);
  return <Responsive m={<SqFeedbackM page={page} />} d={<SqFeedbackD page={page} />} />;
}
