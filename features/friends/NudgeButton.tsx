"use client";
import { useActionState } from "react";
import { nudgeInvite, type AddState } from "@/features/friends/actions";

/** Designed "Nudge" button of an invite row: sends one inbox message to that fan. */
export function NudgeButton({ id }: { id: string }) {
  const [state, action, pending] = useActionState<AddState, FormData>(nudgeInvite, {});
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="bt xs sec" disabled={pending || !!state.ok} title={state.error}>
        {pending ? "Sending" : state.ok ?? (state.error ? "Retry" : "Nudge")}
      </button>
    </form>
  );
}
