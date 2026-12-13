"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireFan } from "@/lib/session";
import { submitProof, uploadProof, type Outcome, type Proof } from "@/lib/engine";
import { outcomeHref } from "@/lib/routes";

/** Submit a proof and go to the outcome screen (success / in review / failed). */
export async function submitStep(stepId: string, proof: Proof = {}): Promise<never> {
  const fan = await requireFan();
  const outcome = await submitProof(fan.id, stepId, proof);
  revalidatePath("/", "layout");
  redirect(outcomeHref(outcome));
}

/** Same, but returns the outcome so the screen can show it inline before moving on. */
export async function checkStep(stepId: string, proof: Proof = {}): Promise<Outcome> {
  const fan = await requireFan();
  const outcome = await submitProof(fan.id, stepId, proof);
  revalidatePath("/", "layout");
  return outcome;
}

/**
 * <form action={submitStepForm}>: field `stepId`, an optional file field `file` (photo / clip, stored in the
 * private `proofs` bucket), every other field becomes part of the proof (code, url, lat, lng, demo, ...).
 */
export async function submitStepForm(formData: FormData): Promise<never> {
  const fan = await requireFan();
  const stepId = String(formData.get("stepId") ?? "");
  const proof: Proof = {};
  for (const [k, v] of formData.entries()) {
    if (k === "stepId" || k.startsWith("$")) continue;
    if (typeof v === "string") proof[k] = v;
  }
  const file = formData.get("file");
  if (file instanceof File && file.size > 0) {
    const path = await uploadProof(fan.id, file);
    if (path) proof.path = path;
  }
  const outcome = await submitProof(fan.id, stepId, proof);
  revalidatePath("/", "layout");
  redirect(outcomeHref(outcome));
}
