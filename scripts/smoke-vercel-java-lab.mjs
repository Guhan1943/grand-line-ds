import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { encode } from "next-auth/jwt";

const { RUNNER_TEMP, JAVA_LAB_SMOKE_SECRET, JAVA_LAB_SMOKE_URL } = process.env;
const { chromium } = await import(pathToFileURL(join(RUNNER_TEMP, "java-lab-tools/node_modules/playwright/index.mjs")).href);
const url = new URL(JAVA_LAB_SMOKE_URL.trim());
const jar = await readFile(join(RUNNER_TEMP, "java-lab-preview-cookies"), "utf8");
const platformCookies = jar.split("\n").filter((line) => line && (!line.startsWith("#") || line.startsWith("#HttpOnly_")))
  .map((line) => {
    const [host, , path, secure, , name, value] = line.replace(/^#HttpOnly_/, "").split("\t");
    return { domain: host, path, secure: secure === "TRUE", name, value };
  });
const name = "__Secure-authjs.session-token";
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext();
  await context.addCookies(platformCookies);
  const guest = await context.request.post(new URL("/api/java-lab", url).href, {
    headers: { "Content-Type": "text/plain" },
    data: "class Check { public static void main(String[] args) {} }",
  });
  assert.equal(guest.status(), 401, "The hosted runner should require an application session");
  assert.match((await guest.json()).message, /Sign in/);

  const value = await encode({
    secret: JAVA_LAB_SMOKE_SECRET,
    salt: name,
    token: { sub: "java-lab-preview-smoke" },
    maxAge: 600,
  });
  await context.addCookies([{ name, value, url: url.origin, httpOnly: true, secure: true }]);
  const page = await context.newPage();
  await page.goto(new URL("/visualizer?example=array", url).href);
  const workspace = page.getByRole("region", { name: "Java workspace" });
  await workspace.getByLabel("Java source").waitFor();
  const run = async () => {
    const response = page.waitForResponse((response) => new URL(response.url()).pathname === "/api/java-lab", { timeout: 40000 });
    await workspace.getByRole("button", { name: "Run & trace" }).click();
    const result = await response;
    const payload = await result.json();
    assert.equal(result.status(), 200, JSON.stringify(payload).slice(0, 350));
    return payload;
  };
  const first = await run();
  assert.equal(first.status, "complete");
  assert.match(first.stdout, /\[12, 7, 20, 4\]/);
  const activeLine = workspace.locator('[aria-current="step"]');
  const line = await activeLine.innerText();
  await workspace.getByRole("button", { name: "Next", exact: true }).click();
  assert.notEqual(await activeLine.innerText(), line);
  await workspace.getByRole("button", { name: "Edit code" }).click();
  const code = workspace.getByLabel("Java source");
  await code.fill(["class Main {", "  public static void main(String[] args) {", "    int value = 9;", "    value += 2;", "    System.out.println(value);", "  }", "}"].join("\n"));
  const edited = await run();
  assert.equal(edited.status, "complete");
  assert.equal(edited.stdout, "11\n");
  assert(edited.steps.some((step) => step.locals.some((local) => local.name === "value" && local.value === "11")));
  await workspace.getByRole("button", { name: "Edit code" }).click();
  await code.fill("class Main { public static void main(String[] args) { int i = ; } }");
  assert.equal((await run()).status, "compile-error");
  await workspace.getByRole("list", { name: "Compiler diagnostics" }).waitFor();
  await workspace.getByRole("button", { name: "Reset example" }).click();
  assert.match(await code.inputValue(), /values/);
  console.log("Vercel preview passed: application authentication, Run & trace, step navigation, edited source, diagnostics, and reset.");
} finally {
  await browser.close();
}
