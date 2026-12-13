// Compiles every inline problem solution and runs the ones that carry an expected output.
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { buildSolutionCode } from "./lib/problem-solutions.mjs";

const root = path.resolve(import.meta.dirname, "..");
const window = {};
const context = vm.createContext({ window });
for (const file of ["content/problem-set-java-examples.js", "content/problem-java-solutions.js"]) {
  vm.runInContext(readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}

const dir = mkdtempSync(path.join(tmpdir(), "problem-solutions-"));
const cases = [];
try {
  for (const [section, specs] of Object.entries(window.GRAND_LINE_PROBLEM_SOLUTIONS)) {
    for (const [number, spec] of Object.entries(specs)) {
      assert(spec.use?.length || spec.code, `${section} #${number} has neither use nor code`);
      const code = buildSolutionCode(spec, window.GRAND_LINE_PROBLEM_CODE[section]);
      const className = `S${section.replace(".", "_")}_${number}`;
      const source = `import java.util.*;\nimport java.math.*;\npublic class ${className} {\n${code}\n${/\bmain\s*\(/.test(code) ? "" : "public static void main(String[] args) {}"}\n}\n`;
      mkdirSync(path.join(dir, className));
      writeFileSync(path.join(dir, className, `${className}.java`), source);
      cases.push({ className, label: `${section} #${number}`, expect: spec.expect, spec });
    }
  }
  const files = cases.map(({ className }) => path.join(dir, className, `${className}.java`));
  const compiled = spawnSync("javac", ["-encoding", "UTF-8", "-d", path.join(dir, "out"), ...files], { encoding: "utf8" });
  assert.equal(compiled.status, 0, `javac failed:\n${compiled.stderr}`);

  let ran = 0;
  for (const { className, label, expect } of cases) {
    if (expect === undefined) continue;
    const result = spawnSync("java", ["-cp", path.join(dir, "out"), className], { encoding: "utf8", timeout: 20000 });
    assert.equal(result.status, 0, `${label} failed: ${result.stderr}`);
    assert.equal(result.stdout.trimEnd(), expect, `${label} printed the wrong output`);
    ran += 1;
  }
  assert(ran > 0, "No problem solution carried an expected output");
  console.log(`Problem solutions: compiled ${cases.length}, ran ${ran} against their expected output.`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
