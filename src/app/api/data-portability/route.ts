import { revalidatePath } from "next/cache";
import { exportAccount } from "@/features/portability/export";
import { canRestoreEvidence, restoreAccount, summary } from "@/features/portability/import";
import { createPreviewToken, validPreviewToken } from "@/features/portability/proof";
import { maxBackupBytes } from "@/features/portability/limits";
import { emptyEvidence, parseBackup } from "@/features/portability/schema";
import { getCurrentUserId } from "@/lib/current-user";

export const runtime = "nodejs";
export const maxDuration = 30;

const privateHeaders = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const error = (message: string, status: number) => Response.json({ errors: [message] }, { status, headers: privateHeaders });

export async function GET() {
  const userId = await getCurrentUserId();
  if (!userId) return error("Sign in to download your backup.", 401);
  try {
    const json = JSON.stringify(await exportAccount(userId), null, 2);
    if (Buffer.byteLength(json) > maxBackupBytes) return error("Your account backup exceeds the 4 MB limit.", 413);
    return new Response(json, {
      headers: { ...privateHeaders, "Content-Type": "application/json; charset=utf-8", "Content-Disposition": 'attachment; filename="grand-line-dsa-backup.json"' },
    });
  } catch {
    return error("The backup could not be built. Try again later.", 503);
  }
}

async function readFile(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder("utf-8", { fatal: true });
  const chunks = [];
  let bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > maxBackupBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(decoder.decode(value, { stream: true }));
  }
  chunks.push(decoder.decode());
  return chunks.join("");
}

export async function POST(request: Request) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site" || fetchSite === "same-site") return error("Open Data & privacy in this workspace to restore a backup.", 403);
  const userId = await getCurrentUserId();
  if (!userId) return error("Sign in to restore a backup.", 401);
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return error("Choose a JSON backup file.", 415);
  const mode = new URL(request.url).searchParams.get("mode");
  if (mode !== "preview" && mode !== "merge" && mode !== "replace") return error("Choose preview, merge, or replace.", 400);

  let text;
  try { text = await readFile(request); } catch { return error("The file could not be read as UTF-8 JSON.", 400); }
  if (text === null) return error("Choose a file up to 4 MB.", 413);
  const payload = parseBackup(text);
  if (!payload.ok) return Response.json({ errors: payload.errors }, { status: 400, headers: privateHeaders });

  const { personal, evidence, proof, warnings, legacy } = payload;
  if (mode === "preview") {
    const token = createPreviewToken(userId, text);
    if (!token) return error("Backup restore is unavailable. Try again later.", 503);
    const verified = canRestoreEvidence(userId, evidence, proof);
    return Response.json({
      token, counts: summary(personal, verified ? evidence : emptyEvidence), warnings,
      unverified: !legacy && !verified,
      canReplace: !legacy,
    }, { headers: privateHeaders });
  }

  const previewToken = request.headers.get("x-backup-preview");
  if (!previewToken || !validPreviewToken(userId, text, previewToken)) return error("Preview this file again before restoring it.", 409);
  if (mode === "replace" && (legacy || request.headers.get("x-backup-confirmation") !== "REPLACE")) {
    return error("Confirm replacement using the current account backup format.", 400);
  }
  try {
    const counts = await restoreAccount(userId, personal, evidence, proof, mode === "replace");
    revalidatePath("/", "layout");
    return Response.json({ counts }, { headers: privateHeaders });
  } catch {
    return error("The restore was rolled back. Your records may have changed or the backup may reference retired content. Preview it again before retrying.", 409);
  }
}
