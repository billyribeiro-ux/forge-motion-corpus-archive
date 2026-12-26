import fs from "node:fs";
import assert from "node:assert/strict";

const read = (name) => JSON.parse(fs.readFileSync("preview/" + name + ".json", "utf8"));
const write = (name, contents, pretty = false) => {
  const dest = "preview/" + name + ".json";
  fs.writeFileSync(dest + ".next", JSON.stringify(contents, null, pretty ? 2 : 0));
  fs.renameSync(dest + ".next", dest);
};
const catalog = read("catalog"),
  proof = read("proof"),
  cards = read("cards"),
  sweep = read("sweep"),
  routes = read("routes");
for (const file of process.argv.slice(2)) {
  for (const [url, entry] of Object.entries(read(file))) {
    if (!sweep[url] || entry.at > sweep[url].at) sweep[url] = entry;
  }
}
const summary = {
  projects: catalog.length,
  starts: {},
  loadedCards: 0,
  changed: 0,
  still: 0,
  review: [],
  network: [],
  html: { total: routes.length, disabled: 0, failed: 0, inconclusive: 0, loaded: 0 },
};
assert.equal(
  catalog.reduce((t, r) => t + r.pages.length, 0),
  routes.length,
);
for (const r of catalog) {
  const test = proof[r.name],
    card = cards[r.name];
  assert.equal(test.commit, r.commit);
  assert.ok(card, r.name);
  test.card = { ...card, document: card.document?.split(/[?#]/)[0] };
  summary.starts[test.kind] = (summary.starts[test.kind] || 0) + 1;
  if (
    !card.error &&
    card.document &&
    card.document !== "about:blank" &&
    (card.children || card.text)
  )
    summary.loadedCards++;
  else console.log("Check card", r.name, card.error);
  if (test.review) summary.review.push(r.name);
  else if (test.changed >= 100) summary.changed++;
  else summary.still++;
  if (test.network?.length) summary.network.push([r.name, test.network]);
}
for (const r of routes) {
  if (r.http !== 200) {
    summary.html.disabled++;
    continue;
  }
  const test = sweep[r.url];
  assert.ok(test, r.url);
  if (test.errors.length || test.resources.length || test.status !== 200) summary.html.failed++;
  else if (!test.text && !test.visual) summary.html.inconclusive++;
  else summary.html.loaded++;
}
write("sweep", sweep);
write("proof", proof, true);
write("summary", summary, true);
console.log(JSON.stringify(summary, null, 2));
