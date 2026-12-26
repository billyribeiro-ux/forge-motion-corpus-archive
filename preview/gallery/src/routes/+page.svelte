<script lang="ts">
  import { onMount } from "svelte";
  type Row = {
    id: number;
    name: string;
    owner: string;
    bucket: string;
    group: string;
    main: string | null;
    extra?: string;
    url: string;
    origin: string;
    pages: string[];
    commit: string;
    site: string;
    http: string;
    kind: "Local" | "Adapted" | "Publisher";
  };
  type Check = {
    card?: { at: string; document?: string; error?: string };
    network?: string[];
    blocked?: number;
    warnings?: string[];
    unload?: string[];
    reports?: string[];
    excluded?: number;
    outcome?: string;
    pixelEvidence?: { changed: number; at: string };
    errors: string[];
    resources?: string[];
    status?: number;
    missing?: string[];
    changed?: number;
    date?: string;
    action?: string;
    browser?: string;
    review?: boolean;
    graphics?: number;
    visual?: number;
    text?: number;
    at?: string;
  };
  const labels = [
    "Studio showcases",
    "Motion engines",
    "Scroll & transitions",
    "3D, WebGL & WebGPU",
    "Shaders & effects",
    "Data & maps",
    "Creative canvas",
    "Physics & math",
    "Vector & type",
    "Audio reactive",
  ];
  let rows = $state.raw<Row[]>([]),
    proof = $state.raw<Record<string, Check>>({}),
    sweep = $state.raw<Record<string, Check>>({});
  let query = $state(""),
    category = $state(-1),
    source = $state("All sources"),
    status = $state("All results"),
    scope = $state("All collections");
  let id = $state(-1),
    file = $state(""),
    failure = $state(""),
    expanded = $state(false),
    revision = $state(0);
  let live = $state(false);
  let visible = $state<Record<number, boolean>>({});
  function observe(el: HTMLElement, key: number) {
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          timer = window.setTimeout(() => (visible[key] = true), 220);
        } else delete visible[key];
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(el);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      delete visible[key];
    };
  }
  const active = $derived(rows[id]);
  const lower = $derived(query.toLowerCase().trim());
  const filtered = $derived(
    rows.filter(
      (r) =>
        (category < 0 || Number(r.bucket.slice(0, 2)) === category) &&
        (source === "All sources" || r.kind === source) &&
        (scope === "All collections" || (scope === "Curated") === (r.group === "curated")) &&
        (status === "All results" || label(proof[r.name]) === status) &&
        (!lower || [r.name, r.owner, ...r.pages].some((p) => p.toLowerCase().includes(lower))),
    ),
  );
  const stats = $derived(Object.values(proof));
  const current = $derived(active ? (file ? route(active, file) : proof[active.name]) : undefined);
  const link = $derived(
    active
      ? file
        ? active.origin + "/" + file.split("/").map(encodeURIComponent).join("/")
        : active.url
      : "",
  );
  const unavailable = $derived(active && blocked(active, file));
  function blocked(r: Row, p: string) {
    return r.name === "soundcloud-visualizer" && /^(index.html|tests\/test1[12])/.test(p);
  }
  function route(r: Row, p: string) {
    return sweep[
      "http://127.0.0.1:" + (4761 + r.id) + "/" + p.split("/").map(encodeURIComponent).join("/")
    ];
  }
  function warnings(c?: Check) {
    return [
      ...(c?.errors || []),
      ...(c?.unload || []),
      ...(c?.reports || []),
      ...(c?.missing || []),
      ...(c?.resources || []),
      ...(c?.text === 0 && c.visual === 0 && !c.pixelEvidence
        ? ["No text or graphics found during startup."]
        : []),
    ];
  }
  function label(c?: Check) {
    return !c
      ? "Pending"
      : c.review || (c.outcome && c.outcome !== "Loaded") || warnings(c).length || c.status !== 200
        ? "Review"
        : c.changed === undefined
          ? "Loaded"
          : c.changed >= 100
            ? "Frame change"
            : "Still frame";
  }
  function hash() {
    const [a, b] = location.hash.slice(1).split("/");
    id = a && rows[+a] ? +a : -1;
    file = b === "extra" ? rows[id]?.extra || "" : rows[id]?.pages[+b] || "";
    expanded = false;
    document.body.style.overflow = id >= 0 ? "hidden" : "";
  }
  function go(r: Row, p = "") {
    location.hash = String(r.id) + (p ? "/" + (p === r.extra ? "extra" : r.pages.indexOf(p)) : "");
  }
  function open(r: Row) {
    go(
      r,
      lower && !r.name.toLowerCase().includes(lower) && !r.owner.toLowerCase().includes(lower)
        ? r.pages.find((p) => p.toLowerCase().includes(lower))
        : "",
    );
  }
  function step(d: number) {
    if (filtered.length)
      go(filtered[(filtered.indexOf(active) + d + filtered.length) % filtered.length]);
  }
  function close() {
    location.hash = "";
  }
  function clear() {
    query = "";
    category = -1;
    source = "All sources";
    status = "All results";
    scope = "All collections";
  }
  async function json(p: string) {
    const res = await fetch("/" + p, { cache: "no-store" });
    if (!res.ok) throw Error(p + " · " + res.status);
    return res.json();
  }
  async function refresh() {
    [proof, sweep] = await Promise.all([json("proof.json"), json("embedded.json")]);
  }
  onMount(() => {
    live = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    (async () => {
      try {
        rows = await json("catalog");
        hash();
        await refresh();
      } catch (e) {
        failure = String(e);
      }
    })();
  });
  const tips: Record<string, string> = {
    uikit: "The avatar service was unavailable. Local initials replace the three portraits.",
    "soundcloud-visualizer": "Move the pointer to drive the visualizer. Streaming is disabled.",
    howler: "Choose a local file to test playback.",
    "howler.js": "Choose a local file to test playback.",
    "Tone.js": "Start the silent transport and adjust the tempo.",
    reactronica: "Select a key to inspect its MIDI number. No sound is generated.",
    "transition.css": "Click to cycle the transitions.",
    svelte: "Shuffle the tiles to trigger the FLIP animation.",
    swup: "Click the arrow to change pages.",
    taxi: "Click the arrow to change pages.",
    "voice-change-o-matic": "Open separately to grant microphone access.",
    "threejs-nanites": "Allow time for the forest to compile on the GPU.",
    room: "The published room may ask for a sign-in.",
  };
</script>

<svelte:head>
  <title>Forge · Motion index</title>
  <meta name="description" content="Local motion corpus, project previews and browser evidence" />
</svelte:head>
<svelte:window
  onhashchange={hash}
  onkeydown={(e) => {
    if (e.key === "Escape" && active) close();
  }}
/>
<header>
  <a href="/" class="brand"><i>///</i> FORGE</a><span class="tag">MOTION INDEX</span>
  <div class="grow"></div>
  <a href="/versions.json" rel="external" target="_blank">Toolchain ↗</a><a
    href="/proof.json"
    rel="external"
    target="_blank"
  >
    Browser checks ↗
  </a>
</header>
<main>
  <div class="hero">
    <h1>Motion index<span>.</span></h1>
    <div class="meta">
      <strong>{rows.length}</strong> projects <b>/</b>
      <strong>{rows.reduce((t, r) => t + r.pages.length, 0).toLocaleString("en-US")}</strong> HTML
      files <b>/</b>
      <strong>{stats.filter((c) => label(c) === "Frame change").length}</strong> frame changes
    </div>
  </div>
  <section class="filters">
    <input
      type="search"
      placeholder="Search projects, authors or paths"
      aria-label="Search projects"
      bind:value={query}
    />
    <select aria-label="Category" bind:value={category}>
      <option value={-1}>All categories</option>
      {#each labels as name, i}<option value={i}>0{i}　{name}</option>{/each}
    </select>
    <select aria-label="Source" bind:value={source}>
      {#each ["All sources", "Local", "Adapted", "Publisher"] as n}<option>{n}</option>{/each}
    </select>
    <select aria-label="Results" bind:value={status}>
      {#each ["All results", "Frame change", "Still frame", "Review", "Pending"] as n}
        <option>{n}</option>
      {/each}
    </select>
    <select aria-label="Collection" bind:value={scope}>
      {#each ["All collections", "Curated", "Quarantine"] as n}<option>{n}</option>{/each}
    </select>
  </section>
  <div class="strip">
    <button class="toggle" aria-pressed={live} onclick={() => (live = !live)}>
      {live ? "Ⅱ Pause live cards" : "▶ Start live cards"}
    </button><strong>{filtered.length} projects</strong><button onclick={clear}>
      Reset filters
    </button>
    <div class="grow"></div>
    <a href="/audit/" rel="external" target="_blank">HTML audit ↗</a><button onclick={refresh}>
      Refresh checks ↻
    </button>
  </div>
  <details>
    <summary>What the checks mean</summary>
    <p>
      Live cards run as they enter the viewport. Pausing switches to Chrome captures. Select a card
      to interact with the project. The gallery starts paused if your device requests reduced
      motion. Local starts use the project's HTML with runtime fixes where needed. Adapted starts
      use example wrappers or components. Publisher starts load a live external site.
    </p>
    <p>
      {stats.filter((c) => c.card?.document && !c.card.error).length} live card documents opened in
      the gallery during the latest browser pass. Frame change means at least 100 pixels differed
      between two 900 × 600 captures. A still frame can be an idle demo. Review indicates a browser
      error, missing request, or inconclusive capture. The HTML menu also includes development
      fixtures and tests. Loaded means the embedded startup check found text or graphics without a
      recorded exception, request failure or monitored warning. Review also covers pages with no
      detected text or graphics. None of these measurements establishes exact visual parity.
    </p>
  </details>
  {#if failure}<p>{failure}</p>{/if}
  <div class="grid">
    {#each filtered as r (r.id)}
      <div class="tile" {@attach (el) => observe(el, r.id)}>
        <span class="media">
          <img src={"/thumbs/" + r.id + ".jpg"} loading="lazy" alt="" />
          {#if live && visible[r.id] && !active}
            <iframe
              title={r.name + " sample"}
              src={r.url}
              inert
              tabindex="-1"
              allow="autoplay 'none'; microphone 'none'; camera 'none'"
              sandbox="allow-scripts allow-same-origin"
              referrerpolicy="no-referrer"
            ></iframe>
          {/if}
          <span class="badge">
            {live && visible[r.id] && !active ? "● " : ""}{r.kind}
            {r.kind === "Publisher" ? "↗" : "▶"}
          </span>
        </span>
        <span class="info">
          <span>0{Number(r.bucket.slice(0, 2))}　{r.owner}</span><span
            class={{
              warn: label(proof[r.name]) === "Review",
              good: label(proof[r.name]) === "Frame change",
            }}
          >
            {label(proof[r.name])}
          </span>
        </span>
        <strong>{r.name}</strong>
        <span class="info">
          {labels[Number(r.bucket.slice(0, 2))]}{r.group !== "curated" ? " · Quarantine" : ""}
          <span>{r.pages.length} HTML</span>
        </span>
        <button class="open" aria-label={"Open " + r.name} onclick={() => open(r)}></button>
      </div>
    {:else}
      <p>{rows.length ? "No projects match these filters." : "Loading projects…"}</p>
    {/each}
  </div>
</main>
{#if active}
  <section class="viewer">
    <nav>
      <button onclick={close}>← Index</button><button
        onclick={() => step(-1)}
        aria-label="Previous project"
      >
        ‹
      </button><button onclick={() => step(1)} aria-label="Next project">›</button>
      <strong>{active.name}</strong>
      <select
        aria-label="Example page"
        value={file}
        onchange={(e) => go(active, e.currentTarget.value)}
      >
        <option value="">{active.kind} · {active.main || "Publisher demo"}</option>
        {#if active.extra}<option value={active.extra}>{active.extra}</option>{/if}
        {#each active.pages as p}
          <option value={p} disabled={blocked(active, p)}>
            {blocked(active, p) ? "Unavailable" : label(route(active, p))} · {p}
          </option>
        {/each}
      </select>
      <button onclick={() => revision++} aria-label="Reload preview">↻</button>
      <a
        href={"https://github.com/" + active.owner + "/" + active.name + "/tree/" + active.commit}
        target="_blank"
        rel="external noreferrer"
      >
        Source ↗
      </a>
      {#if active.http === "200" && active.site !== link}
        <a href={active.site} target="_blank" rel="external noreferrer">Upstream ↗</a>
      {/if}
      {#if !unavailable}
        <a class="primary" href={link} target="_blank" rel="external noreferrer">
          Open full page ↗
        </a>
      {/if}
    </nav>
    <div class="stage">
      {#if unavailable}
        <p>This page requires the original streaming integration. Choose the adapted preview.</p>
      {:else}
        {#key link + revision}
          <iframe
            src={link}
            title={active.name}
            allow="fullscreen; gamepad; accelerometer; gyroscope"
            referrerpolicy="no-referrer"
          ></iframe>
        {/key}
      {/if}
    </div>
    <footer>
      <button class={{ warn: label(current) === "Review" }} onclick={() => (expanded = !expanded)}>
        {label(current)} {expanded ? "−" : "+"}
      </button>
      <span>{!file ? tips[active.name] || active.owner + "/" + active.name : file}</span>
      <div class="grow"></div>
      {#if current?.changed !== undefined}
        <span class="mono">
          {current.action} · {current.changed.toLocaleString("en-US")} px changed
        </span>
      {/if}
      {#if expanded}
        <section>
          <p>
            {active.commit.slice(0, 12)} · {current?.date || current?.at || "No check recorded"} ·
            {current?.browser || "Chrome"} · HTTP {current?.status || "unknown"}
          </p>
          {#if current?.card}
            <p>Gallery card · {current.card.at} · {current.card.error || current.card.document}</p>
          {/if}
          {#if current?.blocked || current?.excluded}
            <p>{current.blocked || current.excluded} requests excluded during testing.</p>
          {/if}
          {#each current?.network || [] as msg}<p class="warn">{msg}</p>{/each}
          {#each current?.warnings || [] as msg}<p>Console · {msg}</p>{/each}
          {#each warnings(current) as err}<p class="warn">{err}</p>{/each}
          <p>
            {file
              ? "HTML checks cover startup only."
              : "Two frames sampled in Chrome. Changes may include loading states."}
            {active.group !== "curated" ? "Quarantined · " + active.group : ""}
          </p>
        </section>
      {/if}
    </footer>
  </section>
{/if}

<style>
  :global(*) {
    box-sizing: border-box;
  }
  :global(body) {
    --green: #c1fa64;
    --muted: #a7ada5;
    --line: #343933;
    font:
      15px -apple-system,
      BlinkMacSystemFont,
      Arial,
      sans-serif;
  }
  button,
  input,
  select,
  a {
    color: inherit;
    font: inherit;
    border: 0;
    background: none;
    text-decoration: none;
    cursor: pointer;
  }
  input,
  select,
  nav button,
  .primary {
    background: #1a1d1a;
    border: 1px solid var(--line);
    padding: 12px;
    border-radius: 7px;
    min-width: 0;
    max-width: 100%;
  }
  button:hover,
  a:hover,
  button:focus-visible,
  a:focus-visible {
    color: var(--green);
  }
  header,
  nav,
  footer,
  .strip,
  .filters,
  .hero,
  .info {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
  }
  header {
    padding: 19px 4%;
    border-bottom: 1px solid var(--line);
    font-size: 13px;
  }
  .brand {
    font-size: 21px;
    font-weight: 800;
    letter-spacing: -0.8px;
  }
  i,
  h1 span,
  .good {
    color: var(--green);
  }
  i {
    letter-spacing: -3px;
    margin-right: 9px;
  }
  .grow {
    flex: 1;
  }
  main {
    padding: 0 4% 60px;
  }
  .hero {
    justify-content: space-between;
    margin: 4vw 0 2vw;
    align-items: baseline;
  }
  h1 {
    font-weight: 550;
    font-size: clamp(47px, 6.4vw, 104px);
    letter-spacing: -0.066em;
    margin: 0;
  }
  .tag,
  .info,
  .meta,
  .mono,
  .badge {
    font:
      11px ui-monospace,
      monospace;
    color: var(--muted);
    letter-spacing: 0.055em;
    text-transform: uppercase;
  }
  .meta strong {
    color: white;
    font-weight: 500;
  }
  .meta b {
    margin: 0 0.6em;
    color: #687269;
  }
  .filters {
    gap: 9px;
    margin-top: 20px;
  }
  input {
    flex: 1;
    cursor: text;
    min-width: min(230px, 100%);
  }
  .strip,
  details {
    color: var(--muted);
    font-size: 13px;
    margin: 18px 0;
  }
  .strip strong {
    color: #ecefe9;
  }
  summary {
    cursor: pointer;
  }
  p {
    max-width: 80ch;
    line-height: 1.6;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(310px, 100%), 1fr));
    gap: 30px 19px;
  }
  .toggle {
    color: var(--green);
    border: 1px solid var(--line);
    border-radius: 6px;
    padding: 7px 10px;
  }
  .open {
    position: absolute;
    inset: 0;
    border-radius: 8px;
  }
  .tile:hover,
  .tile:focus-within {
    color: var(--green);
  }
  .media iframe {
    position: absolute;
    inset: 0;
    width: 250%;
    height: 250%;
    transform: scale(0.4);
    transform-origin: 0 0;
    pointer-events: none;
  }
  .tile {
    position: relative;
    padding: 0;
    min-width: 0;
    text-align: left;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .media {
    display: block;
    position: relative;
    width: 100%;
    overflow: hidden;
    background: #242723;
    border-radius: 8px;
    aspect-ratio: 1.55;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.25s;
  }
  .tile:hover img {
    transform: scale(1.035);
  }
  .badge {
    position: absolute;
    left: 11px;
    bottom: 11px;
    border-radius: 4px;
    padding: 6px 8px;
    background: #101211ed;
    color: var(--green);
  }
  .info {
    width: 100%;
    justify-content: space-between;
    letter-spacing: 0;
    font-size: 11px;
  }
  .tile strong {
    font-size: 19px;
    letter-spacing: -0.04em;
    overflow-wrap: anywhere;
  }
  .warn {
    color: #ffb77e;
  }
  .viewer {
    position: fixed;
    inset: 0;
    background: #101211;
    display: flex;
    flex-direction: column;
  }
  nav,
  footer {
    padding: 10px 14px;
    font-size: 13px;
    gap: 10px;
    overflow-wrap: anywhere;
  }
  nav strong {
    margin-right: auto;
  }
  nav select {
    flex: 1;
    min-width: 130px;
    max-width: min(410px, 100%);
  }
  nav button,
  nav select,
  .primary {
    padding: 8px 11px;
  }
  .primary,
  .primary:hover {
    background: var(--green);
    color: #101211;
  }
  .stage {
    flex: 1;
    min-height: 0;
  }
  iframe {
    border: 0;
    background: white;
    width: 100%;
    height: 100%;
    display: block;
  }
  footer {
    color: #b9c2b7;
    max-height: 28vh;
    overflow: auto;
  }
  footer section {
    width: 100%;
  }
  footer p {
    margin: 0;
    overflow-wrap: anywhere;
  }
  @media (max-width: 680px) {
    .tag {
      display: none;
    }
    header {
      gap: 8px;
      font-size: 11px;
    }
    .filters > * {
      flex: 1 0 44%;
      font-size: 13px;
    }
    .filters input {
      flex-basis: 100%;
    }
    .strip {
      gap: 5px;
      font-size: 11px;
    }
    .meta {
      font-size: 10px;
    }
    .hero {
      margin-top: 32px;
    }
    .brand {
      font-size: 17px;
    }
    nav {
      font-size: 12px;
      gap: 6px;
    }
    nav select {
      order: 2;
      flex-basis: 100%;
    }
    footer {
      font-size: 11px;
    }
  }
</style>
