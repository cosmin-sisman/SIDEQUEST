"use client";
import { useEffect } from "react";
import { Responsive } from "@/components/Responsive";
import SqErrorM from "@/screens/SqErrorM";
import SqErrorD from "@/screens/SqErrorD";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return <Responsive m={<SqErrorM onRetry={reset} digest={error.digest} />} d={<SqErrorD onRetry={reset} digest={error.digest} />} />;
}
