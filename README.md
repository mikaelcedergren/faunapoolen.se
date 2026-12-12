# faunapoolen.se

The public [Faunapoolen](https://faunapoolen.se) website.
English is the source editing language under `/en/`; Swedish keeps the root and Danish lives under
`/da/`. Browser preferences suggest a language without redirecting indexed pages.

## Administration and data

[AquaHub](https://aquahub.me) owns administration, data and background work. This website has a single web process. Keep only the two site credentials `AQUAHUB_PRODUCTION_TOKEN` and `AQUAHUB_DEVELOPMENT_TOKEN` in the private `.env.web` file (0600). The server calls the versioned site API over loopback on port 3080 in production and 4325 in development. Missing site credentials stop startup. Public visitors never receive these keys.

Old administrator bookmarks redirect to AquaHub. The website has no sign-in API, database or delivery worker. Use AquaHub for backups and recovery of active records. Keep historical recovery copies separate.

Manage prices and translated titles on the Faunapoolen dashboard in AquaHub. Use its sidebar for leads, customers, campaigns and social posts. The old inbox bookmark opens the Faunapoolen inbox. Use the dashboard form test control for synthetic checks. The public website reads the current package catalogue and forwards submissions with stable request identifiers. Design Studio remains a private preview.

## Work locally

```bash
pnpm install
pnpm dev
pnpm check
pnpm e2e
pnpm e2e:hmr
```

Development runs the browser on `http://127.0.0.1:4240` and its local API on
`http://127.0.0.1:4241`. Production health is `http://127.0.0.1:3040/healthz`.

Angular's build dependency carries a tracked pnpm patch that clears stale template-update
metadata when browser JavaScript is rebuilt. Template and stylesheet hot updates remain enabled.
The pinned build version and patch are installed together from the lockfile; an ordinary reinstall
retains the fix. Remove the patch only when an upstream build version passes `pnpm e2e:hmr` without
it. That hermetic regression edits synthetic template, TypeScript, and CSS files, checks hot
updates and page reloads, and runs locally without touching the live data.

Other useful commands:

```bash
pnpm build
pnpm typecheck
pnpm test
pnpm platform:check
pnpm start:web
bin/install-server-daemon --check
```

## Source layout

```text
src/app/site/pages/**        independent public page compositions
src/app/site/articles/**     lazy-loaded English article bodies
src/app/site/content/**      source copy and article metadata
src/app/app.routes.ts        public route composition
server/src/public-routes.ts  pure shared URL catalogue and retired-page redirects
src/locale/                  Angular i18n English extraction and Swedish/Danish translations
src/styles.scss              published framework foundations and editorial typography
public/assets/**             canonical public images, including preserved article image URLs
scripts/flatten.mjs          preserves stable literal .html routes
server/src/index.ts          compiled web entrypoint
server/src/aquahub.ts        scoped API client and legacy redirects
```

Edit English copy at its source, run `pnpm extract-i18n`, update the Swedish/Danish JSON catalogues,
then run `pnpm i18n:check`. After intentionally removing messages, run
`node scripts/check-i18n.mjs --prune` to remove obsolete translations; missing entries still fail.
Production and the single local dev server use the same catalogues. Locale switching reloads the
document. Minor framework-owned English labels such as “Optional” and “Clear” are an accepted
exception; do not patch them locally.

The blog stays at `/blog/`, `/en/blog/` and `/da/blog/`. All twelve original Swedish/English article
bodies and SEO fields are protected by `tests/fixtures/blog-seo-baseline.json` and the browser-build
test. Never regenerate that baseline to make an unintended content change pass. The sitemap is
generated from rendered canonical pages; retired redirects, admin and 404 pages are excluded.

## Publish

Classify the complete releasable diff first:

- browser-only: shared `site-release.mjs`
- server-only: shared `server-release.mjs`
- browser and server, dependency, manifest, or uncertain closure: shared paired cutover

The authoritative flow is [SERVER-STANDARD.md](../SERVER-STANDARD.md). The source consumes the
published GitHub `main` framework package only; never replace it with a local dependency.

See [AGENTS.md](AGENTS.md) for product-specific implementation rules and
[DOMAIN_SETUP.md](DOMAIN_SETUP.md) for the current routing contract.
