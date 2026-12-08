// Negative-only API smoke tests: deliberately invalid requests must never send email.
const base = process.argv[2] || "http://localhost:3000";
const endpoint = new URL("/api/contact", base);
const valid = { name: "Validation Test", email: "test@example.invalid", message: "Negative test only", source: "contact" };
const json = { "content-type": "application/json" };
const tests = [
  ["unsupported content type", 415, "hello", { "content-type": "text/plain" }],
  ["malformed JSON", 400, "{", json],
  ["missing required fields", 400, JSON.stringify({}), json],
  ["invalid email", 400, JSON.stringify({ ...valid, email: "invalid" }), json],
  ["oversized message", 400, JSON.stringify({ ...valid, message: "x".repeat(3001) }), json],
  ["filled honeypot", 400, JSON.stringify({ ...valid, email: "invalid", fax: "bot" }), json],
  ["oversized payload", 413, JSON.stringify({ ...valid, email: "invalid", extra: "x".repeat(66000) }), json],
  ["cross-site request", 403, JSON.stringify({ ...valid, email: "invalid" }), { ...json, "sec-fetch-site": "cross-site" }],
];
let failed = 0;
for (const [name, expected, body, headers] of tests) {
  try {
    const response = await fetch(endpoint, { method: "POST", body, headers, signal: AbortSignal.timeout(10000), redirect: "manual" });
    const result = await response.json().catch(() => null);
    const ok = response.status === expected && result?.ok === false;
    console.log((ok ? "PASS" : "FAIL") + " " + name + ": HTTP " + response.status + " (expected " + expected + ")");
    if (!ok) failed++;
  } catch (error) {
    console.error("FAIL " + name + ": " + error.message);
    failed++;
  }
}
process.exitCode = failed ? 1 : 0;
