"use client";
import { useActionState } from "react";
import { addFriend, type AddState } from "@/features/friends/actions";

/** Real invite-code field: finds the fan by code and adds the friendship both ways. */
export function AddFriendForm() {
  const [state, action, pending] = useActionState<AddState, FormData>(addFriend, {});
  return (
    <form action={action} className="col g8">
      <span className="lab">Add a friend</span>
      <div className="rw g10">
        <label className="inp f1" style={{ minHeight: "48px" }}>
          <input className="f1 mono" name="code" placeholder="Invite code" autoComplete="off" autoCapitalize="characters" aria-label="Invite code" required />
        </label>
        <button type="submit" className="bt sm" disabled={pending}>
          {pending ? "Adding" : "Add"}
        </button>
      </div>
      {state.error ? <span className="err" role="alert">{state.error}</span> : null}
      {state.ok ? <span className="ok" role="status">{state.ok}</span> : null}
    </form>
  );
}
