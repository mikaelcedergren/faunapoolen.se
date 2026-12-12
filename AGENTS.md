# faunapoolen.se

`main` is the development and release target after the approved redesign integration
(owner direction, 24 October 2026). `codex/redesign` preserves the reviewed redesign history.
Read [the branch workflow](BRANCH-WORKFLOW.md) before switching or merging these lines of work.

## Everyday development

Wolfie uses the product with real records, fixes problems in development as they appear, and
publishes when satisfied. Follow the shared [development contract](../SERVER-STANDARD.md#local-development)
and [dev-first delivery rule](../AGENTS.md#user-facing-delivery). Automated mutation checks and
release validation remain isolated and synthetic.

Development and production use separate credentials for the shared AquaHub data. Keep paid
generation in the production AquaHub worker and preserve the public-content publication boundary.

Faunapoolen is the public Angular website served by one TypeScript/Express process. AquaHub owns administration, data, AI and notifications. Keep the public catalogue and form client in this product and use the registered AquaHub APIs.

Root standards remain authoritative for shared architecture, releases, operations, ports, and
toolchain policy:

- [Web architecture](../WEB-ARCHITECTURE.md)
- [Server standard](../SERVER-STANDARD.md)
- [Server inventory](../SERVER-INVENTORY.md)
- [Ports](../PORTS.md)
- [Go-live](../GO-LIVE.md)

This file owns only Faunapoolen-specific product and implementation rules.

## Run

```bash
pnpm install
pnpm dev
pnpm build
pnpm typecheck
pnpm test
pnpm platform:check
pnpm verify:change
pnpm check
pnpm e2e
pnpm start:web
```

Use `pnpm verify:change` for ordinary local proof. Its product-owned public routes, AquaHub API
boundary, and options are documented in `DEVELOPMENT-VERIFICATION.md`.

Development uses Angular on `127.0.0.1:4240` and the compiled-compatible API on
`127.0.0.1:4241`. Production uses `127.0.0.1:3040`. E2E tests use a runner-owned dynamic
loopback port and synthetic temporary data.

Classify the complete releasable diff before publication. Use the registered shared browser-only,
server-only, or paired release flow from [SERVER-STANDARD.md](../SERVER-STANDARD.md); never publish
one half of an uncertain or full-stack change.

## Current architecture

```text
src/                         Angular source and route catalogue
public/                      canonical public images and robots policy
src/app/site/                public page compositions, copy and lazy article bodies
server/src/public-routes.ts  shared pure URL and redirect catalogue
scripts/sitemap.mjs          sitemap from rendered canonical pages
scripts/flatten.mjs          preserves literal .html URLs after prerender
server/src/index.ts          compiled web entrypoint
server/src/runtime.ts        web lifecycle composition
server/src/aquahub.ts        scoped site integration
launchd/                     web definition
```

There is one TypeScript server implementation and one Angular source tree. Do not add a parallel
JavaScript server, generated source mirror, alternate store, import fallback, or compatibility
wrapper. Git history is the historical record; active source and documentation describe only the
current system.

## Framework boundary

Start framework-guided product work with the installed
[`ai/design/00-start-here.md`](node_modules/@mikaelcedergren/cx-framework/ai/design/00-start-here.md).
Use the packaged skills discovered through `.agents/skills/`; their implementation stays in the
installed package.

The target consumes the published GitHub `main` package through explicit
`@mikaelcedergren/cx-framework` entrypoints. Never use a local path, tarball, sibling Cortex
import, copied framework source, or compatibility shim.

The owner explicitly replaced the old public skin with the Playground Aqua/editorial design.
Article content and SEO metadata may be revised, including the DIY and comparison guides
(owner decision, 3 October 2026). Preserve established public URL continuity. Use framework components, tokens and layouts. Keep reusable fixes upstream and obtain explicit authorization before changing Cortex.

## Public content and URL contract

English is the source editing locale at `/en/`; Swedish remains at the root. Danish, Italian, Spanish, European Portuguese, German and Polish use `/da/`, `/it/`, `/es/`, `/pt/`, `/de/` and `/pl/` (owner request, 24 October 2026).
Public page route segments are English in all three languages (owner decision, 17 September
2026). Previous translated paths redirect in one hop through the shared route catalogue. Existing
article slugs remain unchanged; new article slugs may be Swedish.
Every public canonical route is prerendered. Visitors choose their language through the language
switchers; never show browser-language suggestions or redirect visitors away from explicit URLs.
Literal article `.html` URLs stay unchanged;
`scripts/flatten.mjs` preserves them. Retired product and section paths receive one-hop redirects
owned by `server/src/public-routes.ts`, with local Angular aliases using that same catalogue.

English `$localize` copy and article bodies live in `src/app/site/`. All seven translated JSON
catalogues in `src/locale/` are consumed by Angular i18n for both production and local development.
Use `pnpm extract-i18n` then `pnpm i18n:check` when editing source copy. The article catalogue owns
metadata and the shared SEO strategy emits canonical, hreflang, Open Graph and JSON-LD.
Keep `tests/fixtures/blog-seo-baseline.json` as a historical record, not a content freeze.
Verify revised articles against their current reviewed localized content. Public image URLs remain stable.

The owner accepts minor English auxiliary labels in framework controls, including “Optional” and
“Clear”, on Swedish and Danish pages. No framework update or local replacement is authorised.

The owner removed the special content and metadata protection for these articles on 3 October 2026.
Both may now be edited and optimized in all locales without separate protection-rule approval:

- `/blog/posts/difference-between-normal-pool-and-natural-pool.html`
- `/blog/posts/build-your-own-nature-pool.html`

Keep existing URL spelling, redirects, canonicals, hreflang, structured data, image URLs, and
indexability unless the owner explicitly chooses a product/SEO change. Headings and UI use
European sentence case. `public/CNAME` is intentionally absent because nginx hosts the site.

The Swedish SEO programme prioritizes Skåne, Halland, Blekinge and Småland without limiting the
offer to those regions. The owner confirmed EU-wide construction on 24 October 2026, primarily in Sweden and Denmark.
Keep Skåne, Halland, Blekinge and Småland named in the service-area FAQ for regional SEO. The owner confirmed package
starting prices of 430,000 / 1,100,000 / 4,400,000 SEK excluding VAT and shipping on 2 October 2026. Keep scope
and site qualifications beside prices and use the shared package source.

All original articles are eligible for substantive SEO revisions. Retain historical fixtures as
reference and verify current localized content, metadata and functional links through the common
article checks. Do not add article-specific frozen-copy exceptions or a parallel legacy renderer. See [implementation notes](docs/SEO-IMPLEMENTATION.md).

Public customer pages use internal website links, with email and telephone contact links allowed. Keep external research references in editorial documentation rather than public source blocks. Public captions, alt text and article copy describe photographs without AI-generation labels. This does not permit presenting illustrative scenes as completed customer installations.

## Photography and AI imagery

The current owner-approved photographic treatment is
[candid garden photography with natural depth](docs/PHOTOGRAPHY-STYLE.md), including its saved
visual reference (3 October 2026). Use both when generating or editing public photographs.
Preserve case-study photography and architectural illustrations. The approved blur is restrained:
the garden and water texture remain recognisable.

Architectural pool plans use the separate
[luminous landscape architecture blueprint guide](docs/ARCHITECTURAL-ILLUSTRATION-STYLE.md).
Use its approved visual references and fixed style prompt. Website exports have transparent
backgrounds so the actual page colour shows through; do not reintroduce a solid teal rectangle.

The owner-approved direction is beautiful, candid photography that feels natural and lived in
(17 September 2026). Use the real Gotland case-study photographs as the reference for believable
light, garden scale, materials and everyday character. Preserve those real photographs.

- Keep images appealing and well composed, with unposed moments, relaxed gestures, ordinary
  gardens, irregular planting and naturally weathered materials. Imperfection must feel incidental,
  never deliberately ugly, dirty or degraded.
- Use available light, restrained natural colour, softer optical detail and plausible reflections.
  Allow uneven exposure, dark areas that lose detail and occasional washed-out highlights, as in
  a normal single-exposure photograph.
- Absolutely no HDR, tone mapping, lifted shadows everywhere, enhanced local contrast, crunchy
  textures, oversharpening, glowing water, cinematic colour grading or artificial grain. Avoid
  perfectly staged people and glossy luxury-advertising scenes.
- The approved evening gathering after a swim and hand touching water are established motifs.
  Preserve their subject when revising them unless the owner requests a new motif. Other scenes
  may change when requested; apply this photographic direction throughout the set.
- Inspect generated images for anatomy, reflections and believable interactions before use.
  AI concept imagery must not be presented as evidence of a completed customer installation.

The image-generation history and current asset prompts are recorded in
[the editorial image record](docs/EDITORIAL-IMAGE-GENERATION.md).

## Test and data boundaries

Use only isolated fixtures for automated submissions. Never load real credentials or contact production services in tests. Follow the [operating guide](DOMAIN_SETUP.md) for deployment.
