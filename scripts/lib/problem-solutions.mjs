// Builds the Java shown inside a problem's Solution reveal.
// Code is either written for the problem (spec.code) or cut out of the section's
// shared practice code (spec.use), together with everything it calls.

const escapeHtml = (text) => text.replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);

function matchBrace(source, openIndex) {
  let depth = 0;
  let quote = null;
  for (let i = openIndex; i < source.length; i += 1) {
    const char = source[i];
    if (quote) {
      if (char === "\\") i += 1;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") quote = char;
    else if (char === "/" && source[i + 1] === "/") i = source.indexOf("\n", i) - 1;
    else if (char === "{") depth += 1;
    else if (char === "}" && --depth === 0) return i + 1;
  }
  throw new Error("Unbalanced braces in practice code");
}

// Top-level members of the shared code: { name, kind: "method" | "type", text }.
export function parseMembers(code) {
  const members = [];
  const lines = code.split("\n");
  let offset = 0;
  for (const line of lines) {
    const lineStart = offset;
    offset += line.length + 1;
    if (!/^(static|final)\s/.test(line) || lineStart < (members.at(-1)?.end ?? 0)) continue;
    const type = line.match(/^(?:static\s+)?(?:final\s+)?(?:class|record|interface|enum)\s+(\w+)/);
    const method = line.match(/^static\s+[\w<>\[\], ?]+?\s+(\w+)\s*\(/);
    const name = type?.[1] ?? method?.[1];
    if (!name) continue;
    const open = code.indexOf("{", lineStart);
    const end = matchBrace(code, open);
    members.push({ name, kind: type ? "type" : "method", text: code.slice(lineStart, end), end });
  }
  return members;
}

const identifiers = (text) => new Set(text.match(/\b[A-Za-z_]\w*\b/g) ?? []);

export function buildSolutionCode(spec, sharedCode) {
  const members = parseMembers(sharedCode ?? "");
  const byName = new Map();
  for (const member of members) byName.set(member.name, [...(byName.get(member.name) ?? []), member]);
  const wanted = spec.use ?? [];
  for (const name of wanted) if (!byName.has(name)) throw new Error(`Unknown practice code member ${name}`);

  const included = new Set(wanted.flatMap((name) => byName.get(name)));
  const own = spec.code ?? "";
  const ownNames = identifiers(own);
  for (const name of ownNames) for (const member of byName.get(name) ?? []) if (own && !new RegExp(`\\b(?:class|record|interface)\\s+${name}\\b`).test(own)) included.add(member);

  // Pull in every helper or method that the included code calls.
  let changed = true;
  while (changed) {
    changed = false;
    for (const member of [...included]) {
      for (const name of identifiers(member.text)) {
        for (const candidate of byName.get(name) ?? []) {
          if (!included.has(candidate)) {
            included.add(candidate);
            changed = true;
          }
        }
      }
    }
  }

  const ordered = members.filter((member) => included.has(member));
  const types = ordered.filter((member) => member.kind === "type").map((member) => member.text);
  const methods = ordered.filter((member) => member.kind === "method").map((member) => member.text);
  return [...types, ...methods, own].filter(Boolean).join("\n\n").trim() + "\n";
}

export function insertSolutions(problemHtml, section, specs, sharedCode) {
  let html = problemHtml;
  const insertedFor = [];
  for (const [number, spec] of Object.entries(specs)) {
    const marker = `data-practice-problem="${number}">`;
    const start = html.indexOf(marker);
    if (start < 0) throw new Error(`Problem ${section} #${number} has a Java solution but no problem entry`);
    const articleEnd = html.indexOf("</article>", start);
    const code = buildSolutionCode(spec, sharedCode);
    const block = `<details class="practice-reveal practice-java"><summary>Java solution</summary><pre class="java-code"><code>${escapeHtml(code)}</code></pre></details>`;
    html = html.slice(0, articleEnd) + block + html.slice(articleEnd);
    insertedFor.push(number);
  }
  return html;
}
