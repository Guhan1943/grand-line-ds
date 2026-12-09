import { z } from "zod";

const localSchema = z.object({
  name: z.string(),
  type: z.string(),
  value: z.string(),
  length: z.number().int().nonnegative().optional(),
  elements: z.array(z.string()).max(32).optional(),
});

export const javaTraceSchema = z.object({
  status: z.enum(["complete", "compile-error", "runtime-error", "limit"]),
  diagnostics: z.array(z.object({ line: z.number().int().nonnegative(), message: z.string() })).max(12),
  steps: z.array(z.object({
    line: z.number().int().positive(),
    method: z.string(),
    stack: z.array(z.string()).max(16),
    thread: z.number(),
    locals: z.array(localSchema).max(12),
  })).max(160),
  stdout: z.string(),
  stderr: z.string(),
});

export type JavaTrace = z.infer<typeof javaTraceSchema>;
export type JavaStep = JavaTrace["steps"][number];

export function explainStep(step: JavaStep, previous: JavaStep | undefined) {
  if (!previous) return "The trace starts before the first recorded statement executes.";
  if (step.thread !== previous.thread) return `Execution switched to another thread in ${step.method}().`;
  if (step.stack.length > previous.stack.length) return `Java entered ${step.method}(). This call has its own local variables.`;
  if (step.stack.length < previous.stack.length) return `A method returned. Execution resumed in ${step.method}().`;

  const sameCall = step.stack.join("/") === previous.stack.join("/");
  if (sameCall) {
    const earlier = new Map(previous.locals.map((local) => [local.name, local]));
    const updates = step.locals.flatMap((local) => {
      const old = earlier.get(local.name);
      if (!old) return [`${local.name} came into scope`];
      if (old.elements && local.elements) {
        const firstChange = local.elements.findIndex((value, index) => value !== old.elements?.[index]);
        if (firstChange >= 0) return [`${local.name}[${firstChange}] changed to ${local.elements[firstChange]}`];
      }
      return old.value === local.value ? [] : [`${local.name} became ${local.value}`];
    });
    if (updates.length) return `Since the previous step, ${updates.slice(0, 2).join(" and ")}.`;
  }
  if (sameCall && step.line < previous.line) return "Control moved back to an earlier line, as it does when a loop repeats.";
  return sameCall ? "This step records no new or updated local values." : "Execution moved into a different call.";
}

export function explainSearchComparison(step: JavaStep, index: number | undefined) {
  if (index === undefined) return null;
  const value = step.locals.find(({ name }) => name === "values")?.elements?.[index];
  const target = step.locals.find(({ name }) => name === "target")?.value;
  if (value === undefined || target === undefined) return null;

  let outcome = "The value matches, so the search returns this index.";
  if (value !== target) {
    if (step.method === "linearSearch") outcome = "The value differs, so the scan advances to the next index.";
    else if (Number(value) < Number(target)) outcome = "The value is smaller, so binary search continues to the right.";
    else outcome = "The value is larger, so binary search continues to the left.";
  }
  return `Compare values[${index}] (${value}) with target ${target}. ${outcome}`;
}
