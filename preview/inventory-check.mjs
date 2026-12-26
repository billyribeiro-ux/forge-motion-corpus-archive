import { execFileSync } from "node:child_process";
import fs from "node:fs";
import assert from "node:assert/strict";
const read = (file) => JSON.parse(fs.readFileSync(file));
const manifest = read("manifests/DISCOVERY_MANIFEST.json").repositories;
const rows = read("preview/catalog.json");
const routes = read("preview/routes.json");
const report = {
  time: new Date(),
  projects: [],
  totals: { tracked: 0, html: 0, excludedHidden: 0 },
};
assert.equal(rows.length, manifest.length);
assert.equal(new Set(rows.map((r) => r.name)).size, rows.length);
let index = 0;
for (const row of rows) {
  const source = manifest.find((x) => x.full_name === row.owner + "/" + row.name);
  assert(source, row.name);
  const git = (...args) =>
    execFileSync("git", ["-C", row.path, ...args], {
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024,
    });
  assert.equal(git("rev-parse", "HEAD").trim(), row.commit);
  const files = git("ls-files", "-z")
    .split("\0")
    .filter((f) => f && fs.statSync(row.path + "/" + f, { throwIfNoEntry: false })?.isFile());
  const html = files.filter((p) => /\.html?$/i.test(p));
  const visible = html.filter((p) => !p.split("/").some((k) => k.startsWith(".")));
  assert.deepEqual([...visible].sort(), [...row.pages].sort(), row.name);
  for (const p of row.pages) {
    const route = routes[index++];
    assert.equal(route.name, row.name);
    assert.equal(route.path, p);
  }
  report.projects.push({
    name: row.name,
    commit: row.commit,
    tracked: files.length,
    html: visible.length,
    excludedHidden: html.length - visible.length,
  });
  report.totals.tracked += files.length;
  report.totals.html += visible.length;
  report.totals.excludedHidden += html.length - visible.length;
}
assert.equal(index, routes.length);
fs.writeFileSync("preview/inventory-check.json", JSON.stringify(report, null, 2));
console.log(rows.length, report.totals);
