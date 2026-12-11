"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUserId } from "@/lib/current-user";
import { artifactCommand, experimentWrite, templateWrite } from "./configuration";
import { changeArtifact, saveExperiment, saveTemplate } from "./service";

const invalid = { ok: false, message: "Check the configuration and try again." } as const;
const unauthenticated = { ok: false, message: "Sign in to save your work." } as const;
const conflict = { ok: false, message: "This item changed or is no longer available. Refresh and try again." } as const;

export async function saveExperimentAction(input: unknown) {
  const parsed = experimentWrite.safeParse(input);
  if (!parsed.success) return invalid;
  const userId = await getCurrentUserId();
  if (!userId) return unauthenticated;
  const saved = await saveExperiment(userId, parsed.data);
  if (!saved) return conflict;
  revalidatePath("/experiments");
  return { ok: true as const, ...saved };
}

export async function saveTemplateAction(input: unknown) {
  const parsed = templateWrite.safeParse(input);
  if (!parsed.success) return invalid;
  const userId = await getCurrentUserId();
  if (!userId) return unauthenticated;
  const saved = await saveTemplate(userId, parsed.data);
  if (!saved) return conflict;
  revalidatePath("/experiments");
  return { ok: true as const, ...saved };
}

export async function changeArtifactAction(input: unknown) {
  const parsed = artifactCommand.safeParse(input);
  if (!parsed.success) return invalid;
  const userId = await getCurrentUserId();
  if (!userId) return unauthenticated;
  if (!(await changeArtifact(userId, parsed.data))) return conflict;
  revalidatePath("/experiments");
  return { ok: true as const };
}
