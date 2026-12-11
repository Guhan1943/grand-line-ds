"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");

const auth = fs.readFileSync("src/auth.ts", "utf8");
const authForm = fs.readFileSync("src/features/auth/auth-form.tsx", "utf8");
const login = fs.readFileSync("src/app/(workspace)/login/page.tsx", "utf8");
const register = fs.readFileSync("src/app/(workspace)/register/page.tsx", "utf8");
const dashboard = fs.readFileSync("src/app/(workspace)/dashboard/page.tsx", "utf8");

assert.match(auth, /session\(\{\s*session,\s*token\s*\}\)\s*\{\s*if\s*\(session\.user\s*&&\s*token\.sub\)\s*session\.user\.id\s*=\s*token\.sub/s,
  "Auth.js must expose the JWT subject as the session user ID");
assert.match(dashboard, /if\s*\(!session\.user\.id\)\s*redirect\("\/login\?callbackUrl=%2Fdashboard"\)/,
  "The dashboard must require a stable session user ID");
assert.match(login, /auth\(\)\)\?\.user\?\.id\)\s*redirect\(returnTo\)/,
  "Login should redirect authenticated users with an ID to the safe return path");
assert.match(register, /auth\(\)\)\?\.user\?\.id\)\s*redirect\(returnTo\)/,
  "Registration should redirect authenticated users with an ID to the safe return path");

assert.match(authForm, /<form\b[^>]*\bmethod="post"/,
  "Registration and sign-in must use POST even without the client submit handler");

console.log("Auth session redirects and credential form checks passed.");
