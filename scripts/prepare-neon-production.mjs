import { spawnSync } from "node:child_process";

if (process.env.VERCEL_ENV !== "production") {
  console.info("Skipping Neon production setup outside a production Vercel build.");
  process.exit(0);
}
if (process.env.VERCEL !== "1") {
  throw new Error("Production database setup can only run inside a Vercel build.");
}

function parseConnection(name) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required for production database setup.`);

  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${name} is not a valid PostgreSQL connection URL.`);
  }

  if (!["postgres:", "postgresql:"].includes(url.protocol)) {
    throw new Error(`${name} must use the PostgreSQL protocol.`);
  }

  return url;
}

function validateProductionTarget() {
  const pooled = parseConnection("DATABASE_URL");
  const direct = parseConnection("DIRECT_URL");
  const regionSuffix = ".ap-southeast-1.aws.neon.tech";
  const pooledHost = pooled.hostname.toLowerCase();
  const directHost = direct.hostname.toLowerCase();
  const normalizedPooledHost = pooledHost.replace(/-pooler(?=\.|$)/, "");
  const databaseName = decodeURIComponent(pooled.pathname.slice(1));
  const directDatabaseName = decodeURIComponent(direct.pathname.slice(1));
  const pooledRole = decodeURIComponent(pooled.username);

  if (databaseName !== "neondb" || directDatabaseName !== databaseName) {
    throw new Error("Production connection URLs must both target the configured neondb database.");
  }
  if (!pooledHost.endsWith(regionSuffix) || !directHost.endsWith(regionSuffix)) {
    throw new Error("Production connection URLs must target the configured Neon Singapore region.");
  }
  if (!pooledHost.includes("-pooler") || directHost.includes("-pooler")) {
    throw new Error("DATABASE_URL must be pooled and DIRECT_URL must use the direct Neon endpoint.");
  }
  if (normalizedPooledHost !== directHost) {
    throw new Error("Pooled and direct production URLs must use the same Neon compute endpoint.");
  }
  if (pooledRole !== "grand_line_app_rw") {
    throw new Error("DATABASE_URL must use the configured restricted application role.");
  }

  console.info("Validated the production-scoped Neon database, region, role, and matching direct/pooler endpoints.");
}

function sanitizeOutput(value) {
  let safe = value;
  for (const name of ["DATABASE_URL", "DIRECT_URL"]) {
    const secret = process.env[name];
    if (secret) safe = safe.replaceAll(secret, "[redacted database URL]");
  }
  return safe.replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi, "[redacted database URL]");
}

function run(label, command, args) {
  console.info(`Running ${label}…`);
  const result = spawnSync(command, args, {
    cwd: process.cwd(),
    env: process.env,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });

  const output = sanitizeOutput(`${result.stdout ?? ""}${result.stderr ?? ""}`);
  if (output.trim()) process.stdout.write(output.endsWith("\n") ? output : `${output}\n`);
  if (result.error) throw new Error(`${label} could not start: ${sanitizeOutput(result.error.message)}`);
  if (result.status !== 0) throw new Error(`${label} failed with exit code ${result.status ?? "unknown"}.`);
}

try {
  validateProductionTarget();
  run("Prisma production migrations", "npx", ["prisma", "migrate", "deploy", "--config", "prisma7.config.ts"]);
  run("idempotent curriculum seed", "npm", ["run", "db:seed"]);
  run("pooled Neon connectivity and data verification", "npm", ["run", "db:verify"]);
  console.info("Neon production database setup and verification completed.");
} catch (error) {
  console.error(error instanceof Error ? error.message : "Neon production database setup failed.");
  process.exitCode = 1;
}
