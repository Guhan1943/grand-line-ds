import "server-only";
import { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
import { Readable, Writable } from "node:stream";
import { Sandbox } from "@vercel/sandbox";
import { javaSandboxImage } from "@/features/java-lab/runner";
import { getChallengeDefinition } from "./catalog";
import { independentJudgeCases } from "./independent-judge-cases";
import type { ChallengeRef, ChallengeVerdict } from "./schemas";

const MAX_OUTPUT_BYTES = 1024;
const IMAGE = "grand-line-java-lab:local";

// The source occupies one encoded line. The program receives only the current input on stdin.
const command = `
set -eu
mkdir /tmp/submission
cd /tmp/submission
IFS= read -r encoded
printf '%s' "$encoded" | base64 -d > Main.java
timeout -s KILL 5 /opt/java/openjdk/bin/javac -J-Xmx96m -J-XX:ActiveProcessorCount=1 -proc:none -encoding UTF-8 Main.java >/dev/null 2>&1 || exit 10
exec timeout -s KILL 2 /opt/java/openjdk/bin/java -XX:ActiveProcessorCount=1 -Xmx96m -cp . Main
`;

type JudgeCase = readonly [input: string, expected: string];
const cases: Readonly<Record<string, readonly JudgeCase[]>> = {
  ...independentJudgeCases,
  "array-value-at-index:1": [["1 0\n-81\n", "-81"], ["5 4\n8 8 -7 0 42\n", "42"], ["4 1\n-9 0 1 3\n", "0"]],
  "linear-search-first-match:1": [["0 6\n\n", "-1"], ["6 31\n11 9 31 1 31 2\n", "2"], ["4 -20\n7 8 8 3\n", "-1"]],
  "binary-search-insertion-point:1": [["0 4\n\n", "0"], ["7 -4\n-9 -5 -4 -4 -2 0 9\n", "2"], ["4 13\n-2 4 4 9\n", "4"]],
  "array-index-difference:1": [["1 0 0\n42\n", "0"], ["4 3 1\n8 -3 7 9\n", "-12"], ["5 0 4\n-80 0 0 0 400\n", "480"]],
  "linear-search-last-match:1": [["0 3\n\n", "-1"], ["5 -3\n-3 1 -3 -3 5\n", "3"], ["3 18\n-2 1 4\n", "-1"]],
  "binary-search-first-greater:1": [["0 6\n\n", "0"], ["7 5\n-1 2 5 5 5 9 12\n", "5"], ["4 3\n1 2 3 3\n", "4"]],
  "balanced-parentheses:1": [["()\n","true"],["())(\n","false"],["(((\n","false"]],
  "parentheses-nesting-depth:1": [["()()\n","1"],["((())())\n","3"],["(()(()()))\n","3"]],
  "selection-sort-ascending:1": [["1\n-5\n","-5"],["6\n7 4 4 -2 1 -2\n","-2 -2 1 4 4 7"],["4\n4 3 2 1\n","1 2 3 4"]],
  "selection-sort-descending:1": [["1\n99\n","99"],["6\n6 -4 9 9 0 -4\n","9 9 6 0 -4 -4"],["4\n1 2 3 4\n","4 3 2 1"]],
  "graph-reachable-count:1": [["3 0 2\n","1"],["6 4 1\n0 1\n1 2\n2 0\n3 4\n","3"],["4 3 3\n0 1\n1 2\n2 3\n","4"]],
  "graph-minimum-hops:1": [["3 0 2 2\n","0"],["5 2 0 4\n0 1\n2 4\n","-1"],["5 4 0 4\n0 1\n1 3\n0 3\n3 4\n","2"]],
};

type RunResult = { output: string } | { status: Exclude<ChallengeVerdict, "ACCEPTED" | "WRONG_ANSWER"> };

function fromExit(code: number | null, chunks: Buffer[]): RunResult {
  if (code === 0) return { output: Buffer.concat(chunks).toString("utf8") };
  if (code === 10) return { status: "COMPILE_ERROR" };
  if (code === 124 || code === 137 || code === null) return { status: "TIMED_OUT" };
  if (code === 125 || code === 126 || code === 127) return { status: "SERVICE_ERROR" };
  return { status: "RUNTIME_ERROR" };
}

async function runSandbox(image: string, input: Buffer, signal: AbortSignal): Promise<RunResult> {
  const exceededOutput = new AbortController();
  const deadline = AbortSignal.timeout(8500);
  const runSignal = AbortSignal.any([signal, exceededOutput.signal, deadline]);
  let sandbox: Sandbox | undefined;
  let outputSize = 0;
  const chunks: Buffer[] = [];
  try {
    sandbox = await Sandbox.create({ image, networkPolicy: "deny-all", persistent: false,
      resources: { vcpus: 1 }, timeout: 10_000, signal: runSignal });
    const run = await sandbox.runCommand({
      cmd: "/bin/sh", args: ["-c", command], cwd: "/tmp", timeoutMs: 8000, signal: runSignal,
      stdin: Readable.from([input]),
      stdout: new Writable({
        write(chunk: Buffer, _encoding, callback) {
          outputSize += chunk.length;
          if (outputSize > MAX_OUTPUT_BYTES) exceededOutput.abort();
          else chunks.push(chunk);
          callback();
        },
      }),
      stderr: new Writable({ write(_chunk, _encoding, callback) { callback(); } }),
    });
    runSignal.throwIfAborted();
    return fromExit(run.exitCode, chunks);
  } catch {
    if (exceededOutput.signal.aborted) return { status: "RUNTIME_ERROR" };
    return { status: sandbox && deadline.aborted ? "TIMED_OUT" : "SERVICE_ERROR" };
  } finally {
    await sandbox?.stop({ signal: AbortSignal.timeout(1000) }).catch(() => {});
  }
}

function runDocker(input: Buffer, signal: AbortSignal): Promise<RunResult> {
  if (signal.aborted) return Promise.resolve({ status: "SERVICE_ERROR" });
  const name = `grand-line-judge-${randomUUID()}`;
  return new Promise((resolve) => {
    const child = spawn("docker", [
      "run", "--rm", "--pull=never", "--init", "--interactive", "--name", name,
      "--network=none", "--read-only", "--tmpfs", "/tmp:rw,nosuid,nodev,noexec,size=32m,mode=1777",
      "--cap-drop=ALL", "--security-opt=no-new-privileges", "--user=65534:65534", "--pids-limit=48",
      "--memory=320m", "--memory-swap=320m", "--cpus=1", "--log-driver=none", "--entrypoint", "/bin/sh",
      IMAGE, "-c", command,
    ], { stdio: ["pipe", "pipe", "pipe"], windowsHide: true });
    let finished = false;
    let outputSize = 0;
    const chunks: Buffer[] = [];
    const timer = setTimeout(() => stop("TIMED_OUT"), 8000);

    function done(result: RunResult) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
      resolve(result);
    }

    function stop(status: Exclude<ChallengeVerdict, "ACCEPTED" | "WRONG_ANSWER">) {
      if (finished) return;
      done({ status });
      child.kill();
      spawn("docker", ["rm", "-f", name], { stdio: "ignore", timeout: 2000, windowsHide: true }).on("error", () => {});
    }
    function abort() { stop("SERVICE_ERROR"); }
    signal.addEventListener("abort", abort, { once: true });
    child.stderr.resume();
    child.stdout.on("data", (chunk: Buffer) => {
      outputSize += chunk.length;
      if (outputSize > MAX_OUTPUT_BYTES) stop("RUNTIME_ERROR");
      else chunks.push(chunk);
    });
    child.stdin.on("error", () => {});
    child.on("error", () => done({ status: "SERVICE_ERROR" }));
    child.on("close", (code) => done(fromExit(code, chunks)));
    if (signal.aborted) abort();
    else child.stdin.end(input);
  });
}

export async function gradeChallenge(reference: ChallengeRef, source: string, requestSignal: AbortSignal): Promise<ChallengeVerdict> {
  const fixtures = cases[`${reference.challengeId}:${reference.revision}`];
  if (!fixtures?.length) return "SERVICE_ERROR";
  const signal = AbortSignal.any([requestSignal, AbortSignal.timeout(24_000)]);
  const encoded = Buffer.from(source, "utf8").toString("base64");
  const image = javaSandboxImage();

  for (const [stdin, expected] of fixtures) {
    signal.throwIfAborted();
    const input = Buffer.from(`${encoded}\n${stdin}`);
    const result = image ? await runSandbox(image, input, signal) : await runDocker(input, signal);
    if ("status" in result) return result.status;
    if (result.output.trim() !== expected) return "WRONG_ANSWER";
  }
  return "ACCEPTED";
}

const activePublicRuns = new Set<string>();

export async function runPublicChallengeExample(userId: string, reference: ChallengeRef, source: string, index: number, signal: AbortSignal) {
  const example = getChallengeDefinition(reference.challengeId, reference.revision)?.examples[index];
  if (!example) return { outcome: "missing" } as const;
  if (activePublicRuns.size >= 2 || activePublicRuns.has(userId)) return { outcome: "busy" } as const;
  activePublicRuns.add(userId);
  try {
    const encoded = Buffer.from(source, "utf8").toString("base64");
    const stdin = example.input.endsWith("\n") ? example.input : example.input + "\n";
    const input = Buffer.from(encoded + "\n" + stdin, "utf8");
    const image = javaSandboxImage();
    const result = image ? await runSandbox(image, input, signal) : await runDocker(input, signal);
    if ("status" in result) return { outcome: "ran", status: result.status, expected: example.output, output: null } as const;
    return {
      outcome: "ran", status: result.output.trim() === example.output.trim() ? "ACCEPTED" : "WRONG_ANSWER",
      expected: example.output, output: result.output,
    } as const;
  } finally {
    activePublicRuns.delete(userId);
  }
}
