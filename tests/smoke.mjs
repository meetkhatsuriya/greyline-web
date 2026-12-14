// Zero-dependency smoke test. Run against a running server:
//   npm run build && npm start   (in one terminal)
//   npm run test:smoke           (in another)    BASE_URL defaults to http://localhost:3000
import assert from "node:assert/strict";
import { test } from "node:test";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const post = (body, headers = {}) =>
  fetch(`${BASE}/api/enquiry`, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });

test("every sitemap URL returns 200", async () => {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  assert.ok(paths.length >= 10, `expected 10+ URLs, got ${paths.length}`);
  for (const p of paths) {
    const res = await fetch(`${BASE}${p}`);
    assert.equal(res.status, 200, `${p} returned ${res.status}`);
  }
});

test("unknown routes return 404", async () => {
  assert.equal((await fetch(`${BASE}/this-does-not-exist`)).status, 404);
});

test("robots, icons and OG image are served", async () => {
  for (const p of ["/robots.txt", "/icon.svg", "/apple-icon.png", "/opengraph-image"]) {
    assert.equal((await fetch(`${BASE}${p}`)).status, 200, p);
  }
});

test("enquiry API rejects invalid submissions with field errors", async () => {
  const res = await post({ fullName: "A", email: "nope", company: "", startedAt: Date.now() - 10_000 }, { "X-Forwarded-For": "10.0.0.1" });
  assert.equal(res.status, 422);
  const json = await res.json();
  assert.ok(json.fieldErrors.email && json.fieldErrors.fullName && json.fieldErrors.consent);
});

test("enquiry API silently drops honeypot submissions", async () => {
  const res = await post({ companyFax: "spam" }, { "X-Forwarded-For": "10.0.0.2" });
  assert.equal(res.status, 200);
});

test("enquiry API blocks cross-origin posts", async () => {
  const res = await post({}, { Origin: "https://evil.example", "X-Forwarded-For": "10.0.0.3" });
  assert.equal(res.status, 403);
});

test("enquiry API accepts a valid submission when a channel is configured", { skip: !process.env.EXPECT_DELIVERY }, async () => {
  const res = await post(
    { fullName: "Smoke Test", email: "smoke@example.com", company: "Smoke Co", consent: true, startedAt: Date.now() - 10_000 },
    { "X-Forwarded-For": "10.0.0.4" },
  );
  assert.equal(res.status, 200);
});
