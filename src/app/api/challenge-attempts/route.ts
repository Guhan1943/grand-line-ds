import { notify } from "@/features/workspace-services/service";
import { getChallengeDefinition } from "@/features/challenges/catalog";
import { getCurrentUserId } from "@/lib/current-user";
import { javaRunnerEnabled } from "@/features/java-lab/runner";
import { gradeChallenge, runPublicChallengeExample } from "@/features/challenges/judge";
import { challengeExampleSchema, challengeSubmissionSchema, type ChallengeVerdict } from "@/features/challenges/schemas";
import { claimChallengeAttempt, finishChallengeAttempt } from "@/features/challenges/service";

export const runtime = "nodejs";
export const maxDuration = 30;

function error(message: string, status: number) {
  return Response.json({ message }, { status });
}

async function readSubmission(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const bytes = new Uint8Array(150_000);
  let offset = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (offset + value.byteLength > bytes.byteLength) {
      await reader.cancel();
      return null;
    }
    bytes.set(value, offset);
    offset += value.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, offset))) as unknown;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site" || fetchSite === "same-site") return error("Open Practice in this app to submit.", 403);
  const userId = await getCurrentUserId();
  if (!userId) return error("Sign in to submit a solution.", 401);
  if (!javaRunnerEnabled()) return error("Java submissions are unavailable on this deployment.", 503);
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return error("Send a JSON submission.", 415);
  }

  const payload = await readSubmission(request);
  if (new URL(request.url).searchParams.get("mode") === "example") {
    const parsedExample = challengeExampleSchema.safeParse(payload);
    if (!parsedExample.success) return error("Select a public example and enter a Java program under 24 KB.", 400);
    try {
      const { source, exampleIndex, ...reference } = parsedExample.data;
      const sample = await runPublicChallengeExample(userId, reference, source, exampleIndex, request.signal);
      if (sample.outcome === "missing") return error("This example is unavailable.", 404);
      if (sample.outcome === "busy") return error("The runner is busy. Try again in a moment.", 429);
      return Response.json({ example: { status: sample.status, expected: sample.expected, output: sample.output } });
    } catch {
      return error("The example could not run. Try again.", 503);
    }
  }
  const parsed = challengeSubmissionSchema.safeParse(payload);
  if (!parsed.success) return error("Enter a Java program under 24 KB and try again.", 400);
  try {
    const claim = await claimChallengeAttempt(userId, parsed.data);
    if (claim.outcome === "missing") return error("This challenge revision is unavailable.", 404);
    if (claim.outcome === "conflict") return error("This request already belongs to a different submission.", 409);
    if (claim.outcome === "busy") return error("The judge is busy. Try again in a moment.", 429);
    if (claim.outcome === "replayed") return Response.json({ attempt: claim.attempt });

    let status: ChallengeVerdict;
    try {
      status = await gradeChallenge(parsed.data, parsed.data.source, request.signal);
    } catch {
      status = "SERVICE_ERROR";
    }
    const attempt = await finishChallengeAttempt(userId, claim.attempt.id, status);
    if (attempt?.status === "ACCEPTED") {
      await notify(userId, {
        kind: "CHALLENGE_ACCEPTED", reference: attempt.id,
        title: "Challenge accepted · " + (getChallengeDefinition(attempt.challengeId, attempt.revision)?.title ?? attempt.challengeId),
        href: "/practice/" + attempt.challengeId,
      });
    }
    return attempt ? Response.json({ attempt }) : error("The grading window expired. Submit again.", 503);
  } catch {
    return error("Your submission could not be saved. Try again.", 503);
  }
}
