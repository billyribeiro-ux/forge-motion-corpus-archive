import assert from "node:assert/strict";
import fs from "node:fs";
const base = "http://127.0.0.1:4760";
async function read(path) {
  const response = await fetch(base + "/" + path, { cache: "no-store" });
  assert(response.ok, path);
  return response.json();
}
const [catalog, routes, embedded, summary, scroll, proof, before, after] = await Promise.all(
  [
    "catalog",
    "routes.json",
    "embedded.json",
    "audit-summary.json",
    "scroll-results.json",
    "proof.json",
    "lifecycle-before.json",
    "lifecycle-after.json",
  ].map(read),
);
const inventory = JSON.parse(fs.readFileSync("preview/inventory-check.json"));
assert.equal(catalog.length, inventory.projects.length);
assert.equal(routes.length, inventory.totals.html);
const expected = new Set([...catalog, ...routes.filter((r) => r.http === 200)].map((r) => r.url));
assert.deepEqual(new Set(Object.keys(embedded)), expected);
assert.equal(expected.size, summary.uniqueURLs);
assert.deepEqual(summary.unload, []);
for (const [url, r] of Object.entries(embedded)) {
  assert.deepEqual(r.reports, [], url);
  assert.deepEqual(r.unload, [], url);
  assert(
    !r.warnings.some((s) =>
      /unload is not allowed|AudioContext was not allowed|frame-ancestors|THREE\.Clock|SVGLoader: createShapes/i.test(
        s,
      ),
    ),
    url,
  );
}
for (const r of catalog) {
  const p = proof[r.name];
  assert.equal(r.commit, p.commit);
  assert.equal(p.card.url, r.url);
  assert.equal(embedded[r.url].outcome, "Loaded", r.name);
  assert(!p.review && !p.card.error, r.name);
  assert(scroll.loads.includes(p.card.document), r.name);
}
for (const key of ["errors", "listeners", "warnings"]) assert.deepEqual(scroll[key], [], key);
assert(
  Object.values(before).some((r) => r.warnings.some((w) => w.includes("unload is not allowed"))),
);
assert(Object.values(after).some((r) => r.tooltip));
for (const r of Object.values(after)) {
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
  assert(!r.listeners.some((l) => l.startsWith("unload")));
  if ("saved" in r) assert(r.saved);
}
console.log(
  "Verified",
  catalog.length,
  "starts,",
  expected.size,
  "URLs,",
  new Set(scroll.loads).size,
  "distinct live card documents.",
);
console.log("All HTML outcomes", summary.examples, "disabled", summary.disabled);
