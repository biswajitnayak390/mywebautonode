// Read-only production/preview security-header smoke test.
const base = process.argv[2] || "https://www.autonodeai.com";
let failures = 0;
function check(ok, label) {
  console.log((ok ? "PASS " : "FAIL ") + label);
  if (!ok) failures++;
}
try {
  const page = await fetch(new URL("/", base), { redirect: "follow", signal: AbortSignal.timeout(15000) });
  check(page.ok, "Homepage responds successfully");
  const h = page.headers;
  check(h.get("x-content-type-options")?.toLowerCase() === "nosniff", "MIME sniffing disabled");
  check(h.get("x-frame-options")?.toUpperCase() === "DENY", "Framing denied");
  check(h.get("referrer-policy")?.includes("strict-origin-when-cross-origin"), "Referrer policy set");
  check(h.get("permissions-policy")?.includes("camera=()"), "Camera permissions denied");
  const csp = h.get("content-security-policy") || "";
  for (const directive of ["frame-ancestors 'none'", "object-src 'none'", "base-uri 'self'", "form-action 'self'"]) {
    check(csp.includes(directive), "CSP " + directive);
  }
  check(!h.has("x-powered-by"), "Framework header not exposed");
  if (new URL(page.url).protocol === "https:") {
    check((h.get("strict-transport-security") || "").includes("max-age="), "HTTPS HSTS present");
  }
  await page.body?.cancel();
} catch (error) {
  check(false, String(error.message));
}
process.exitCode = failures ? 1 : 0;
