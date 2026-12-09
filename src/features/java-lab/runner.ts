import "server-only";

import { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
import { Readable, Writable } from "node:stream";
import { Sandbox } from "@vercel/sandbox";
import { javaTraceSchema, type JavaTrace } from "@/features/java-lab/trace";

const RUNNER_IMAGE = "grand-line-java-lab:local";
const MAX_TRACE_BYTES = 4_000_000;
let activeRuns = 0;

export class JavaLabError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
  }
}

export function javaRunnerEnabled() {
  if (process.env.JAVA_LAB_ENABLED === "0") return false;
  if (javaSandboxImage()) return true;
  return process.env.VERCEL !== "1" &&
    (process.env.NODE_ENV === "development" || process.env.JAVA_LAB_ENABLED === "1");
}

export function javaSandboxImage() {
  return process.env.JAVA_LAB_SANDBOX_IMAGE;
}

export async function runJava(source: string, signal: AbortSignal): Promise<JavaTrace> {
  if (activeRuns >= 2) throw new JavaLabError("The Java runner is busy. Try again in a moment.", 429);

  activeRuns++;
  try {
    const image = javaSandboxImage();
    return image ? await launchSandbox(image, source, signal) : await launchDocker(source, signal);
  } finally {
    activeRuns--;
  }
}

function parseTrace(bytes: Buffer) {
  try {
    return javaTraceSchema.parse(JSON.parse(bytes.toString("utf8")));
  } catch {
    throw new JavaLabError("The Java runner could not return a readable trace. Try again.", 502);
  }
}

async function launchSandbox(image: string, source: string, requestSignal: AbortSignal): Promise<JavaTrace> {
  const outputLimit = new AbortController();
  const deadline = AbortSignal.timeout(25_000);
  const signal = AbortSignal.any([requestSignal, deadline, outputLimit.signal]);
  let sandbox: Sandbox | undefined;
  const chunks: Buffer[] = [];
  let outputBytes = 0;
  const stdout = new Writable({
    write(chunk: Buffer, _encoding, callback) {
      outputBytes += chunk.length;
      if (outputBytes > MAX_TRACE_BYTES) outputLimit.abort();
      else chunks.push(chunk);
      callback();
    },
  });

  try {
    sandbox = await Sandbox.create({
      image,
      networkPolicy: "deny-all",
      persistent: false,
      resources: { vcpus: 1 },
      timeout: 30_000,
      signal,
    });
    const command = await sandbox.runCommand({
      cmd: "/opt/java/openjdk/bin/java",
      args: ["--add-modules", "jdk.jdi", "-XX:ActiveProcessorCount=1", "-Xmx144m", "-cp", "/opt/lesson-java", "JavaLessonRunner"],
      cwd: "/tmp",
      stdin: Readable.from([Buffer.from(source)]),
      stdout,
      timeoutMs: 14_000,
      signal,
    });
    signal.throwIfAborted();
    if (command.exitCode === 137) throw new JavaLabError("The run took too long. Try a smaller program.", 408);
    if (command.exitCode !== 0) {
      throw new JavaLabError("The run stopped before the trace was ready. Try a smaller input.", 422);
    }
    return parseTrace(Buffer.concat(chunks, outputBytes));
  } catch (error) {
    if (requestSignal.aborted) throw new JavaLabError("The Java run was canceled.", 408);
    if (outputLimit.signal.aborted) throw new JavaLabError("The trace was too large. Try a smaller input.", 408);
    if (deadline.aborted) throw new JavaLabError("The run took too long. Try a smaller program.", 408);
    if (error instanceof JavaLabError) throw error;
    console.error("Could not run Java in Vercel Sandbox", error instanceof Error ? error.name : typeof error);
    throw new JavaLabError("The Java runner is temporarily unavailable. Try again in a moment.", 503);
  } finally {
    // The session deadline still stops the VM if this cleanup request fails.
    await sandbox?.stop({ signal: AbortSignal.timeout(3_000) }).catch(() => {});
  }
}

function launchDocker(source: string, signal: AbortSignal): Promise<JavaTrace> {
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
      if (outputBytes > MAX_TRACE_BYTES) {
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
        resolve(parseTrace(Buffer.concat(chunks)));
      } catch (error) {
        reject(error);
      }
    });
  });
}
