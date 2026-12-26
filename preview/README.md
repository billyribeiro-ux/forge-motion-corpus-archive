# Forge motion gallery

Open [the local gallery](http://127.0.0.1:4760/) in Chrome. Visible cards load live project frames. Offscreen cards unload to limit GPU and memory use. **Pause live cards** switches to saved captures. The gallery starts paused for reduced motion. Click a card to interact, choose another HTML example, or expand the result at the bottom for evidence. **Open full page** helps with keyboard focus, permissions and fullscreen.

Run `node preview/server.mjs` from the corpus root to restart. Use Ctrl+C to stop. The read-only server binds to 127.0.0.1 on port 4760 and uses ports 4761–4896 for separate project origins. The examples contain third-party code and can use outside resources. Keep this server local.

Run `node preview/open.mjs` to open the gallery in a separate Chrome window with a temporary profile and extensions disabled. The session ends when you close its last tab. Your normal Chrome profile remains unchanged.

## Evidence from December 24, 2026

The inventory check matched 57,837 tracked files present on disk against the 136 source checkouts. Four hidden HTML fragments are outside the gallery. See `inventory-check.json`. The [inventory](http://127.0.0.1:4760/catalog) covers 136 unique projects from the discovery manifest. The 102 raw checkouts have curated counterparts. The gallery uses the originals for assets removed during curation. Another 34 checkouts are in quarantine, 33 for low depth and one for licensing. Twelve checkouts are sparse. The catalog identifies each source commit. The preview files and build workspaces live under `preview/`.

- Chrome opened all **136 gallery card documents**. Of the starts, 74 use local project HTML with runtime fixes as needed, 57 use adaptations, and 5 use publisher sites. Astro Shop, Room, Orb, GeoLibre and Pintr require a connection and may change independently of their commits.
- [Browser evidence](http://127.0.0.1:4760/proof.json) includes each card's document and a separate embedded test of its start. At 900 × 600, 125 starts changed by at least 100 pixels between samples and 11 remained below that threshold. Loading or input can cause a change. Still frames can be static examples or wait for interaction. These checks do not establish fidelity to an original release or cover every feature.
- [HTTP responses](http://127.0.0.1:4760/routes.json) cover 3,463 tracked, non-hidden HTML files present on disk. Three original SoundCloud streaming pages are disabled. The other 3,460 returned HTTP 200. They include demos, templates and development tests. Duplicate curated copies, hidden Storybook fragments and hidden PixiJS templates are excluded.
- The [embedded audit](http://127.0.0.1:4760/audit/) covers every project start and enabled HTML entry. Some starts use the same URL as a tracked page. The [summary](http://127.0.0.1:4760/audit-summary.json) covers 3,522 distinct URLs. All 136 starts passed startup checks. Of 3,463 HTML files, 3,061 loaded, 307 failed, 26 triggered monitored warnings, 66 were inconclusive, and three were disabled. The audit lets you filter by outcome and open the exact example. Failed examples include missing external data, maps requiring API access, development fixtures and unresolved builds.
- [Per-URL records](http://127.0.0.1:4760/embedded.json) contain the latest result for each page. The test embeds the page in Chrome under the gallery origin, explicitly denies unload in the test frame, records attempts without suppressing them, observes browser reports and samples after DOMContentLoaded. Most samples wait 650 ms. Targeted rechecks use longer waits. Three CSS-based starts use separate pixel comparisons. The audit treats missing requests and exceptions as failures. The earlier standalone results in `sweep.json` and the HTML section of `summary.json` are historical and use a different test.
- Browser tests mute output and filter analytics, streaming and some media requests. Audio playback and microphone behavior remain unverified. The SoundCloud adaptation uses pointer input. Some audio starts use silent controls or require a local file. Local copies omit Codrops ad loaders. Three UIKit avatars use initials because their host failed TLS. The gallery shows the start type and links to source for comparison.

## Console regression checks

The final [scrolling test](http://127.0.0.1:4760/scroll-results.json) reached all 136 card documents. The embedded audit recorded zero unload listener attempts and zero unload policy reports. This evidence covers the tested Chrome sessions. The exact origin of the separate `jquery.js:1040` message remains unknown.

The [before](http://127.0.0.1:4760/lifecycle-before.json) and [after](http://127.0.0.1:4760/lifecycle-after.json) records cover the event demos, Cytoscape tooltip and persisted dat.GUI state. The preview serves patched local jQuery and qTip dependencies, retains the event demos’ existing single pagehide listener, and defers dat.GUI registration until the save callback exists. Changes apply only to preview output. Tests exercise tooltip activation and check that pagehide writes settings. The [binding list](http://127.0.0.1:4760/storage-bindings.json) includes 36 dat.GUI files. Browser instrumentation runs only in automated tests.

Other preview repairs cover missing MapLibre workers, ECharts modules, Barba runtimes, Rive examples, Codrops source builds, selected Three.js timers and local assets. The desktop wallpaper examples initially show their no-signal video when no track is supplied. Audio examples with autoplay warnings wait for a user action.


Open [the empty-frame check](http://127.0.0.1:4760/unload-check) in the same browser profile that showed an unload warning. It loads an empty document and listens for permissions policy reports locally. Chrome may omit a report or its source. A quiet result only describes that tab. If DevTools reports a warning, hover over its source link for the URL. A `chrome-extension://` source identifies extension code.

Run `node preview/unload-test.mjs` to verify the empty page, then reproduce an unload report by injecting the original ECharts jQuery into a test browser only. Reloading must restore the empty result.

Run `node preview/console-test.mjs` with the gallery on port 4760. This separate Chrome test loads 40 gallery pages without filtering requests. It checks four DistortedPixels demos, all 29 Codrops sketches, all five video transitions, the 3D portfolio and the ECharts bar example. It records browser errors, the reported warnings, HTTP failures and requests to the Codrops tracking and ad endpoints in [console-results.json](console-results.json). It clicks Play, switches videos, waits for the second video to advance with the others paused, and captures [the portfolio after Start](folio-check.jpg). The preview build uses GSAP’s `ease` option, expands the portfolio’s GLSL partials and uses `pagehide` for the ECharts fixture’s jQuery iframe cleanup. These changes leave the source checkouts untouched.

Run `node preview/gallery-warnings.mjs` to inspect the first 58 project starts and click the DistortedPixels source link. Pass a name pattern to refresh selected entries in [the warning log](gallery-warnings.json). The saved log also includes targeted source-link and compatibility checks. The test records console warnings, errors and GitHub targets. `node preview/scroll-test.mjs` traces attempts to register unload listeners during a separate [scrolling test](scroll-results.json) in a fresh, muted Chrome session. It also checks for the reported audio, clock, SVG and framing warnings.

Run `node preview/jquery-test.mjs` to exercise jQuery's selector engine across iframe documents. Four cases registered a forbidden unload listener [before the change](jquery-before.json). The [recheck](jquery-results.json) records the replacement pagehide registrations and the WebGL capabilities of FluidSimulation. Matter.js embeds a private copy of jQuery, so this check covers its startup only. The Butterchurn preview uses the corpus copy of jQuery 3.1.1 after verifying it against the integrity hash from the original page. The preview supplies a new integrity hash for the patched file.

To isolate a warning, open [FluidSimulation alone](http://127.0.0.1:4818/dist/index.html?forge=check). Run `node preview/fluid-test.mjs` to check the initial load and a reload with the browser cache enabled. The [standalone results](fluid-results.json) record the loaded scripts, WebGL messages, frame count and changed pixels. The server sends `Cache-Control: no-store` for preview documents and scripts. The repaired scripts use a `?forge=` revision based on their build time. The [jQuery check](http://127.0.0.1:4760/jquery-results.json) verifies those response headers and URLs in the gallery.

FluidSimulation's WebGL 2 preview checks float-linear filtering first, retaining the half-float and nearest-neighbor fallbacks. The texture count and supported capability messages are device diagnostics. Tone.js initializes its silent transport after Start. The Reactronica note inspector reads the original label table without loading instruments.

The preview build defers the portfolio’s sound setup to the Start interaction. It uses Three.js Timer with the Fiber 8 clock interface, updates UIKit’s SVG and matrix calls, and drains the ocean demo’s compute timing queries. Local static GitHub links without a target open separately. The gallery’s **Source** link is also available for publisher sites, whose internal links and analytics are outside the local server’s control. Console credits, library version banners and optional extension diagnostics remain visible.

## Toolchain and reproduction

The [registry snapshot](http://127.0.0.1:4760/versions.json) records the npm latest tags, timestamps and package URLs on December 24. The gallery pins Svelte 5.63.0, SvelteKit 3.7.0, TypeScript 7.1.2 and Vite+ 1.12.0. Vite+ provides Vite through `@voidzero-dev/vite-plus-core@8.4.5000`. Svelte Check labels TypeScript 7 support experimental. The gallery passes type checks and a static build. Legacy demos keep separate dependencies to match their source.

With Node 26, Vite+, Python 3, Perl, Git and Chrome available, run these commands from the corpus root. The dependencies and compiled output are already present. Only the final server command is required for a restart.

```sh
for project in preview preview/gallery preview/spline preview/fixtures preview/compat
do
  (cd "$project" && vp i --frozen-lockfile --ignore-scripts) || exit 1
done
python3 preview/scan.py
for stage in build extra three native variants assets live examples compat
do
  node "preview/$stage.mjs" || exit 1
done
sh preview/gallery/verify.sh
node preview/server.mjs
```

Run checks in another terminal. They can take several minutes and make substantial use of the GPU. Run the report after all checks finish. It joins the card evidence to the start checks. Individual tests also accept a project name regular expression. The embedded audit uses project/path expressions and resumes by default. Run the report after each partial recheck. The final verification checks coverage and the specific console regressions. The HTML outcome counts remain separate. Set FRESH=1 to repeat every enabled route.

```sh
node preview/inventory-check.mjs
node preview/audit.mjs http
FRESH=1 node preview/embedded-audit.mjs
WORKERS=1 node preview/prove.mjs
node preview/cards.mjs
node preview/report.mjs
node preview/embedded-report.mjs
node preview/gallery-test.mjs
node preview/scroll-test.mjs
node preview/jquery-test.mjs
node preview/lifecycle-test.mjs
node preview/unload-test.mjs
node preview/audit-test.mjs
node preview/verify-all.mjs
```

The gallery checks exercise search, example switching, project navigation, live card pausing, Svelte tile shuffling and horizontal overflow at 1280 and 390 pixels. Use **Refresh checks** to read updated results. The historical results, interactions and variants files predate this gallery.
