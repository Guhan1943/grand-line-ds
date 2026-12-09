import { javaRunnerEnabled, javaSandboxImage, JavaLabError, runJava } from "@/features/java-lab/runner";
import { getCurrentUserId } from "@/lib/current-user";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_SOURCE_BYTES = 24_000;

export async function POST(request: Request) {
  if (!javaRunnerEnabled()) {
    return Response.json({ message: "The Java runner is unavailable on this deployment." }, { status: 503 });
  }
  if (request.headers.get("sec-fetch-site") === "cross-site" || request.headers.get("sec-fetch-site") === "same-site") {
    return Response.json({ message: "Open the Java lab in this app to run code." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.startsWith("text/plain")) {
    return Response.json({ message: "Send Java source as plain text." }, { status: 415 });
  }
  try {
    if (javaSandboxImage() && !(await getCurrentUserId())) {
      return Response.json({ message: "Sign in to run and trace Java code." }, { status: 401 });
    }
    const reader = request.body?.getReader();
    const bytes = new Uint8Array(MAX_SOURCE_BYTES);
    let length = 0;
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.byteLength > MAX_SOURCE_BYTES) {
        await reader.cancel();
        throw new JavaLabError("Keep the program under 24 KB.", 413);
      }
      bytes.set(value, length);
      length += value.byteLength;
    }
    const source = new TextDecoder().decode(bytes.subarray(0, length));
    if (!source.trim()) throw new JavaLabError("Add a Java program before running it.", 400);
    return Response.json(await runJava(source, request.signal));
  } catch (error) {
    if (error instanceof JavaLabError) return Response.json({ message: error.message }, { status: error.status });
    return Response.json({ message: "The Java run could not start. Try again." }, { status: 500 });
  }
}
