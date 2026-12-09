#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const context = { window: {} };
for (const file of ["content/remaining-book-lessons.js", "content/problem-set-java-examples.js", "src/visualizer/java-reference.js"]) {
  const source = fs.readFileSync(path.join(root, file), "utf8");
  vm.runInNewContext(source, context, { filename: file, timeout: 3000 });
}

const snippets = [];
const manifest = JSON.parse(fs.readFileSync(path.join(root, "content/dsa/manifest.json"), "utf8"));
for (const lesson of manifest.lessons) {
  const mdx = fs.readFileSync(path.join(root, lesson.contentPath), "utf8");
  const literal = mdx.match(/ javaCode=\{(null|"(?:[^"\\]|\\.)*")\}/)?.[1];
  if (!literal) throw new Error(`Missing javaCode attribute for ${lesson.id}`);
  const code = JSON.parse(literal);
  if (code?.trim()) snippets.push({ label: `lesson-${lesson.id}`, code });
}
for (const [section, code] of Object.entries(context.window.GRAND_LINE_PROBLEM_CODE || {})) {
  if (typeof code === "string" && code.trim()) {
    snippets.push({ label: `problems-${section}`, code });
  }
}
for (const reference of context.ArrayJavaReference?.list() || []) {
  snippets.push({ label: `array-reference-${reference.operation}`, code: reference.code });
}

if (snippets.length === 0) {
  console.error("No Java snippets found.");
  process.exit(1);
}

const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "dsa-java-check-"));
const failures = [];
try {
  snippets.forEach(({ label, code }, index) => {
    const imports = [];
    const body = code.replace(/^\s*import\s+(?:static\s+)?[\w.*]+\s*;\s*$/gm, (line) => {
      imports.push(line.trim());
      return "";
    });
    const publicClass = body.trimStart().match(/^public\s+(?:final\s+)?class\s+(\w+)/)?.[1];
    const className = publicClass ?? `Snippet${index}`;
    const statements = {
      "lesson-1.1": "",
      "lesson-1.2": "",
      "lesson-1.19": "int n = 3;",
    };
    const java = Object.hasOwn(statements, label)
      ? `static void example() {\n${statements[label]}\n${body}\n}\nstatic void work() {}`
      : body;
    const source = [
      "import java.util.*;",
      "import java.math.*;",
      "import java.io.*;",
      ...imports,
      ...(publicClass ? [java] : [`class ${className} {`, java, "}"]),
      "",
    ].join("\n");
    const sourcePath = path.join(tempRoot, `${className}.java`);
    const outputPath = path.join(tempRoot, `out-${index}`);
    fs.mkdirSync(outputPath);
    fs.writeFileSync(sourcePath, source, "utf8");
    const result = spawnSync("javac", ["-encoding", "UTF-8", "-d", outputPath, sourcePath], {
      encoding: "utf8",
      timeout: 30000,
    });
    if (result.error || result.status !== 0) {
      failures.push({
        label,
        output: [result.error?.message, result.stdout, result.stderr].filter(Boolean).join("\n").trim(),
      });
    }
  });
} finally {
  fs.rmSync(tempRoot, { recursive: true, force: true });
}

console.log(`Java snippets compiled: ${snippets.length - failures.length}/${snippets.length}`);
if (failures.length) {
  console.error(`Java compilation failed for ${failures.length} snippet(s):`);
  for (const failure of failures) {
    console.error(`\n[${failure.label}]\n${failure.output}`);
  }
  process.exitCode = 1;
} else {
  console.log("All lesson and problem-set Java snippets compile.");
}
