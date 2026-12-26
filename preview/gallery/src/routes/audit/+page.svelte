<script lang="ts">
  import { onMount } from "svelte";
  type Project = { name: string; id: number; url: string; kind: string; pages: string[] };
  type RecordRow = {
    at: string;
    browser: string;
    status?: number;
    outcome: string;
    errors: string[];
    resources: string[];
    network: string[];
    warnings: string[];
    reports: string[];
    unload: string[];
    excluded: number;
    text?: number;
    visual?: number;
    pixelEvidence?: { changed: number; at: string };
    version?: string;
    jquery: string[];
  };
  type Entry = {
    project: string;
    path: string;
    href: string;
    scope: string;
    record?: RecordRow;
    state: string;
    problem: string;
  };
  let entries = $state.raw<Entry[]>([]);
  let error = $state(""),
    query = $state(""),
    outcome = $state("All outcomes"),
    scope = $state("Project starts"),
    page = $state(0);
  const chunk = 40;
  const norm = $derived(query.trim().toLowerCase());
  const matches = $derived(
    entries.filter(
      (e) =>
        (scope === e.scope || scope === "All entries") &&
        (outcome === "All outcomes" ||
          outcome === e.state ||
          (outcome === "Unload" &&
            (e.record?.unload.length ||
              e.record?.reports.length ||
              e.problem.includes("unload is not allowed")))) &&
        (!norm ||
          [e.project, e.path, e.problem, e.record?.version || ""]
            .join(" ")
            .toLowerCase()
            .includes(norm)),
    ),
  );
  const sample = $derived(entries.filter((e) => e.scope === scope || scope === "All entries"));
  const counts = $derived(
    ["Loaded", "Failed", "Warning", "Inconclusive", "Disabled", "Pending"]
      .map((label) => ({ label, n: sample.filter((e) => e.state === label).length }))
      .filter((c) => c.n),
  );
  async function get(name: string) {
    const res = await fetch("/" + name, { cache: "no-store" });
    if (!res.ok) throw new Error(name + " · HTTP " + res.status);
    return res.json();
  }
  onMount(() => {
    (async () => {
      try {
        const [projects, urls, audit]: [
          Project[],
          { url: string; http: number }[],
          Record<string, RecordRow>,
        ] = await Promise.all([get("catalog"), get("routes.json"), get("embedded.json")]);
        let index = 0;
        entries = projects.flatMap((p) =>
          ["", ...p.pages].map((file, i) => {
            const route = i ? urls[index++] : null;
            const r = audit[route?.url || p.url];
            const state = route && route.http !== 200 ? "Disabled" : r?.outcome || "Pending";
            const problem = r
              ? [
                  ...r.unload,
                  ...r.reports,
                  ...r.errors,
                  ...r.resources,
                  ...r.network,
                  ...r.warnings,
                ].join("\n")
              : "";
            return {
              project: p.name,
              path: file || p.kind + " · Project start",
              href: "/#" + p.id + (i ? "/" + (i - 1) : ""),
              scope: i ? "HTML files" : "Project starts",
              record: r,
              state,
              problem,
            };
          }),
        );
      } catch (e) {
        error = String(e);
      }
    })();
  });
</script>

<svelte:head>
  <title>Forge · Preview audit</title>
</svelte:head>
<main>
  <nav>
    <a href="/" rel="external">← Motion index</a><a href="/embedded.json" rel="external">
      Raw evidence ↗
    </a>
  </nav>
  <h1>Preview audit<span>.</span></h1>
  <p>
    Chrome checked startup inside an iframe. Loaded means text, graphics or measured pixel changes
    appeared without a recorded failure or monitored warning. A loading screen can pass. These tests
    exclude media, tracking and some external requests. They do not verify visual fidelity or every
    interaction.
  </p>
  <p>
    Project starts can also appear under HTML files. Each shared URL uses the same result. The
    lifecycle tests exercise saved settings and interactions separately.
    <a href="/lifecycle-before.json" rel="external">Before</a> ·
    <a href="/lifecycle-after.json" rel="external">After</a>
  </p>
  <div class="filters">
    <input
      type="search"
      aria-label="Search evidence"
      placeholder="Project, file, or error"
      bind:value={query}
      oninput={() => (page = 0)}
    />
    <select aria-label="Scope" bind:value={scope} onchange={() => (page = 0)}>
      <option>Project starts</option>
      <option>HTML files</option>
      <option>All entries</option>
    </select>
    <select aria-label="Outcome" bind:value={outcome} onchange={() => (page = 0)}>
      {#each
        [
          "All outcomes",
          "Failed",
          "Warning",
          "Inconclusive",
          "Disabled",
          "Pending",
          "Loaded",
          "Unload",
        ] as label
      }
        <option>{label}</option>
      {/each}
    </select>
  </div>
  {#if error}<p role="alert">{error}</p>{/if}
  <div class="summary">
    {#each counts as c}<span>{c.n} {c.label}</span>{/each}
  </div>
  <nav>
    <strong aria-live="polite">{matches.length} matches</strong>
    <button disabled={!page} onclick={() => page--}>Previous</button>
    <span>{page + 1} / {Math.max(1, Math.ceil(matches.length / chunk))}</span>
    <button disabled={(page + 1) * chunk >= matches.length} onclick={() => page++}>Next</button>
  </nav>
  {#each matches.slice(page * chunk, (page + 1) * chunk) as entry (entry.href)}
    <article>
      <span class={{ issue: entry.state !== "Loaded" }}>{entry.state}</span>
      <div>
        <a href={entry.href} rel="external">{entry.project} / {entry.path}</a>
        {#if entry.record}
          <details>
            <summary>
              HTTP {entry.record.status || "unknown"} · {entry.record.excluded} requests excluded{entry
                .record.version
                ? " · jQuery " + entry.record.version
                : ""}
            </summary>
            <p>
              Chrome {entry.record.browser} · {entry.record.at}<br />{entry.record.text ?? "?"} text
              characters · {entry.record.visual ?? "?"} graphics elements ·
              {entry.record.unload.length} unload registrations ·
              {entry.record.reports.length} unload reports
            </p>
            {#if entry.record.pixelEvidence}
              <p>
                Pixel comparison ·
                {entry.record.pixelEvidence.changed.toLocaleString("en-US")} changed pixels ·
                {entry.record.pixelEvidence.at}
              </p>
            {/if}
            {#each entry.record.jquery as file}<p>{file}</p>{/each}
          </details>
        {/if}
        {#if entry.problem}<pre>{entry.problem}</pre>{/if}
      </div>
    </article>
  {/each}
</main>

<style>
  :global(body) {
    margin: 0;
    background: #101211;
    color: #f1f4ed;
    font:
      15px/1.55 system-ui,
      sans-serif;
  }
  main {
    margin: auto;
    max-width: 1050px;
    padding: clamp(14px, 4vw, 56px);
  }
  h1 {
    font-size: clamp(38px, 7vw, 76px);
    letter-spacing: -0.065em;
    margin: 32px 0 0;
  }
  a,
  article > span,
  h1 span {
    color: #c1fa64;
  }
  a {
    text-underline-offset: 4px;
  }
  p,
  details,
  .summary {
    color: #b9c2b7;
  }
  p {
    max-width: 85ch;
  }
  nav,
  .filters,
  .summary {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }
  nav {
    margin: 20px 0;
  }
  nav > :first-child {
    margin-right: auto;
  }
  input,
  select,
  button {
    padding: 11px;
    color: inherit;
    font: inherit;
    background: #202421;
    border: 1px solid #3c433f;
    border-radius: 6px;
  }
  input {
    flex: auto;
    min-width: 0;
  }
  select,
  button,
  summary {
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.45;
  }
  .summary {
    font-variant-numeric: tabular-nums;
    margin: 12px 0;
  }
  article {
    border-top: 1px solid #343933;
    display: grid;
    grid-template-columns: 115px 1fr;
    padding: 15px 0;
    overflow-wrap: anywhere;
  }
  article a {
    color: #fff;
  }
  article div {
    min-width: 0;
  }
  details {
    font-size: 13px;
    margin-top: 5px;
  }
  .issue,
  pre {
    color: #ffb77e;
  }
  pre {
    white-space: pre-wrap;
    font-size: 12px;
    margin: 6px 0 0;
  }
  @media (max-width: 540px) {
    article {
      grid-template-columns: 1fr;
    }
    select,
    input {
      width: 100%;
    }
    nav {
      gap: 6px;
      font-size: 13px;
    }
  }
</style>
