import "server-only";

import { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
import { javaTraceSchema, type JavaTrace } from "@/features/java-lab/trace";

const RUNNER_IMAGE = "grand-line-java-lab:local";
let activeRuns = 0;

export class JavaLabError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
  }
}

export function javaRunnerEnabled() {
  return process.env.NODE_ENV === "development" || process.env.JAVA_LAB_ENABLED === "1";
}

export async function runJava(source: string, signal: AbortSignal): Promise<JavaTrace> {
  if (activeRuns >= 2) throw new JavaLabError("The Java runner is busy. Try again in a moment.", 429);

  activeRuns++;
  try {
    return await launch(source, signal);
  } finally {
    activeRuns--;
  }
}

function launch(source: string, signal: AbortSignal): Promise<JavaTrace> {
  if (signal.aborted) return Promise.reject(new JavaLabError("The Java run was canceled.", 408));
  const name = `grand-line-java-${randomUUID()}`;
  const args = [
    "run", "--rm", "--pull=never", "--init", "--interactive", "--name", name,
    "--network=none", "--read-only", "--tmpfs", "/tmp:rw,nosuid,nodev,noexec,size=32m,mode=1777", "--workdir=/tmp",
    "--cap-drop=ALL", "--security-opt=no-new-privileges", "--user=65534:65534",
    "--pids-limit=64", "--memory=384m", "--memory-swap=384m", "--cpus=1", "--log-driver=none",
    RUNNER_IMAGE,
  ];
  return new Promise((resolve, reject) => {
    const child = spawn("docker", args, { stdio: ["pipe", "pipe", "pipe"], windowsHide: true });
    const chunks: Buffer[] = [];
    let outputBytes = 0;
    let stopped = false;

    function stop(message: string) {
      if (stopped) return;
      stopped = true;
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
      child.kill();
      const cleanup = spawn("docker", ["rm", "-f", name], {
        stdio: "ignore",
        windowsHide: true,
        timeout: 3_000,
      });
      cleanup.on("error", () => {});
      reject(new JavaLabError(message, 408));
    }

    const abort = () => stop("The Java run was canceled.");
    const timer = setTimeout(() => stop("The run took too long. Try a smaller program."), 18_000);
    signal.addEventListener("abort", abort, { once: true });

    child.stdout.on("data", (chunk: Buffer) => {
      outputBytes += chunk.length;
      if (outputBytes > 8_000_000) {
        stop("The trace was too large. Try a smaller input.");
        return;
      }
      chunks.push(chunk);
    });
    child.stderr.resume();
    child.stdin.on("error", () => {});
    child.stdin.end(source);

    child.on("error", () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
      reject(new JavaLabError("The Java runner is unavailable. Start Docker and build the Java lab image.", 503));
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
      if (code !== 0) {
        const error = code === 125
          ? new JavaLabError("The Java runner is unavailable. Start Docker and build the Java lab image.", 503)
          : new JavaLabError("The run stopped before the trace was ready. Try a smaller input.", 422);
        reject(error);
        return;
      }
      try {
        resolve(javaTraceSchema.parse(JSON.parse(Buffer.concat(chunks).toString("utf8"))));
      } catch {
        reject(new JavaLabError("The Java runner could not return a readable trace. Try again.", 502));
      }
    });
  });
}
