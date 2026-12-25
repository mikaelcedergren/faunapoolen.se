# Change-aware development verification

Run `pnpm verify:change` after a coherent local change. It compares the exact current source with
the last successful proof, reuses checks only while their owned inputs are byte-identical, and runs
independent selected checks together. The first run deliberately executes the complete `pnpm check`
gate and the Angular hot-reload regression.

Useful controls:

```bash
pnpm verify:change --plan
pnpm verify:change --visual
pnpm verify:change --force
pnpm verify:change --full
```

## Private proposal review

Run `pnpm dev:proposal` on its own to preview a proposal on port 4240.
Open `http://127.0.0.1:4240/proposal/<code>` with the 32-character URL-safe code
for the local record. Only this loopback configuration serves the ignored
`.run/proposal-preview/<code>/` folder. Keep the project’s `proposal.json`
and its WebP photographs together there, outside the public assets and Git.
See `src/app/site/proposal/proposal.ts` for the expected fields.
The preview has no publish or PDF action.

## Faunapoolen map

- Documentation uses formatting only.
- Public page changes use formatting, types, a production browser build, and the affected
  stable public route in the already-running local product on port `4240`.
- Rendered checks wait for the initial catalogue and other page requests to settle. The continuing
  price update request may stay open. The comparison must show all three package prices.
- Article builds verify current authored localized content and metadata, functional links, image
  output and the complete public sitemap. Historical fixtures do not freeze article wording. English source extraction and translated
  catalogue coverage are checked separately by `pnpm i18n:check`.
- The public compositions map to their English routes under `/en/`; article files map to their
  preserved `/en/blog/posts/<slug>.html` addresses.
- The isolated browser suite owns form readiness, validation, interrupted-receipt retries, synthetic
  enquiry responses, explicit language switching without
  browser-language suggestions, private indexing exclusions and narrow-screen layout checks.
- E2E changes run the isolated repository-owned E2E command.
- Dependency, pnpm patch, and hot-reload harness changes also run `pnpm e2e:hmr`.
- Dependencies, repository authority, the AquaHub client and API
  boundary, environment ownership, private-route/robots alignment, installers, service/release and
  flattening machinery, and this verifier's trust implementation use the complete `pnpm check`
  gate.
- Unclassified source changes fail conservatively into the complete gate.

The verifier never enables paid generation, calls a provider, reads `.env.web` or
operational data, or starts, stops, or repairs either local role. Receipts and screenshots stay in
ignored `.run/verification/` with private permissions and must never be committed.

The authoritative option meanings, hashing, evidence, escalation, and release-separation contract
lives in the Development root's
[`DEVELOPMENT-VERIFICATION.md`](https://github.com/mikaelcedergren/development-root/blob/main/DEVELOPMENT-VERIFICATION.md).
This file owns only Faunapoolen's checks, public route catalogue, and effect boundaries.
