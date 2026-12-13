"use client";
import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

/** Submit button of a proof form: dims and locks while the server action runs. */
export function SubmitButton({ children, disabled, className = "bt grow" }: { children: ReactNode; disabled?: boolean; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className + (pending || disabled ? " off" : "")} disabled={pending || disabled}>
      {pending ? "Checking" : children}
    </button>
  );
}
