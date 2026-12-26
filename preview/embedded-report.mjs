import fs from "node:fs";
import assert from "node:assert/strict";
const read = (n) => JSON.parse(fs.readFileSync("preview/" + n + ".json"));
const save = (n, data) => {
  const dest = "preview/" + n + ".json";
  fs.writeFileSync(dest + ".next", JSON.stringify(data, null, n === "audit-summary" ? 2 : 0));
  fs.renameSync(dest + ".next", dest);
};
const routes = read("routes"),
  audit = read("embedded");
const rows = await (await fetch("http://127.0.0.1:4760/catalog")).json();
const enabled = routes.filter((r) => r.http === 200);
const expected = new Set([...enabled, ...rows].map((r) => r.url));
for (const file of process.argv.slice(2))
  for (const [url, r] of Object.entries(read(file))) {
    assert(expected.has(url), url);
    if (!audit[url] || audit[url].at < r.at) audit[url] = r;
  }
const keys = Object.keys(audit);
assert.equal(keys.length, expected.size);
for (const url of expected) assert(audit[url], url);
const summary = {
  projects: rows.length,
  html: routes.length,
  disabled: routes.length - enabled.length,
  uniqueURLs: keys.length,
  unload: [],
  jquery: 0,
  starts: {},
  examples: {},
};
const proof = read("proof");
const starts = new Map(rows.map((r) => [r.url, r]));
for (const [url, r] of Object.entries(audit)) {
  const project = starts.get(url);
  const capture = project && proof[project.name];
  delete r.pixelEvidence;
  if (
    !r.text &&
    !r.visual &&
    r.painted &&
    capture &&
    !capture.review &&
    capture.changed >= 100 &&
    capture.commit === project.commit &&
    capture.card.url === url
  ) {
    r.pixelEvidence = { at: capture.date, changed: capture.changed };
  }
  if (r.jquery.length || r.version) summary.jquery++;
  if (
    r.unload.length ||
    r.reports.length ||
    r.warnings.some((w) => /unload is not allowed/i.test(w))
  )
    summary.unload.push(url);
  r.outcome =
    r.status !== 200 ||
    r.resources.length ||
    r.errors.length ||
    r.network.length ||
    r.unload.length ||
    r.reports.length
      ? "Failed"
      : r.warnings.length
        ? "Warning"
        : !r.visual && !r.text && !r.pixelEvidence
          ? "Inconclusive"
          : "Loaded";
}
for (const [name, list] of [
  ["starts", rows],
  ["examples", enabled],
])
  for (const { url } of list) {
    const state = audit[url].outcome;
    summary[name][state] = (summary[name][state] || 0) + 1;
  }
save("embedded", audit);
save("audit-summary", summary);
console.log(summary);
if (summary.unload.length) process.exitCode = 1;
