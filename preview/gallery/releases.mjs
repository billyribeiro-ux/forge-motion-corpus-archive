import fs from "node:fs";
const names = [
  "svelte",
  "@sveltejs/kit",
  "@sveltejs/adapter-static",
  "@sveltejs/vite-plugin-svelte",
  "svelte-check",
  "vite-plus",
  "typescript",
  "vite",
];
const result = { checked: new Date(), packages: {} };
await Promise.all(
  names.map(async (n) => {
    const url = "https://registry.npmjs.org/" + n.replace("/", "%2F");
    const j = await (await fetch(url)).json();
    const versions = Object.keys(j.versions)
      .filter((v) => Date.parse(j.time[v]) <= Date.now())
      .sort((a, b) => Date.parse(j.time[b]) - Date.parse(j.time[a]));
    const stable = versions.find((v) => /^\d+\.\d+\.\d+$/.test(v));
    const kit3 = n === "@sveltejs/kit" ? versions.find((v) => v.startsWith("3.")) : undefined;
    const latest = j["dist-tags"].latest;
    result.packages[n] = {
      url,
      latest,
      stable,
      kit3,
      tagged: j["dist-tags"],
      published: j.time[latest],
      dependencies: j.versions[kit3 || latest].peerDependencies,
    };
    console.log(
      n,
      latest,
      j.time[latest],
      kit3 || "",
      JSON.stringify(j.versions[kit3 || latest].peerDependencies)?.slice(0, 210),
    );
  }),
);
fs.writeFileSync("versions.json", JSON.stringify(result, null, 2));
