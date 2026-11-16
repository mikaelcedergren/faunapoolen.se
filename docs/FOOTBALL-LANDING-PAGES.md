# Football landing pages

Local development implementation for owner review, 16 November 2026. Publication is not authorised.

## Scope and isolation

Twelve audience pages and three standalone supporting pages live beneath `/en/landing/football/`. Source and campaign assets are grouped under `src/app/site/landing/` and `public/assets/images/faunapoolen/landing/football/`.

English only. Audience roles are internal targeting/enquiry metadata, never visible page labels. No language switcher, audience selector, main-site navigation, external partner/funding/research links, or links to these campaigns from the main site. Calls to action stay on the current page and preserve its query string. Telephone and email are quieter alternatives below each form. Each role page contains its own supporting content; the education pages can be used independently.

The pages use the installed Aqua/editorial framework, Faunapoolen typography, certification strip, contact details, consent services and enquiry component. Campaign classes are scoped to the campaign component. Existing residential form behaviour remains the default.

Every campaign is prerendered with `noindex, follow`, its own canonical and metadata, and no hreflang alternatives. Campaign routes are deliberately separate from the indexable public route catalogue and sitemap. This is discoverable public content for ads/direct links, not private content.

## Local review URLs

Base: `http://127.0.0.1:4240/en/landing/football/`

| Audience or supporting topic | Slug                          |
| ---------------------------- | ----------------------------- |
| CEOs                         | `ceos/`                       |
| Finance directors            | `finance-directors/`          |
| Facilities managers          | `facilities-managers/`        |
| Grounds managers             | `grounds-managers/`           |
| Sustainability leaders       | `sustainability-leaders/`     |
| Training-ground operations   | `training-ground-operations/` |
| Performance directors        | `performance-directors/`      |
| Medical teams                | `medical-teams/`              |
| Sporting directors           | `sporting-directors/`         |
| Player welfare               | `player-welfare/`             |
| Development directors        | `development-directors/`      |
| Commercial directors         | `commercial-directors/`       |
| Water systems                | `water-systems/`              |
| Player environments          | `player-environments/`        |
| Complete ecosystem           | `ecosystem/`                  |

## Enquiries

One inline form per page: required name, email and club; optional location, phone and message. The existing `/api/enquiries` flow handles persistence, receipt verification, duplicate-safe retries, inbox records and notification delivery. `football-discovery-v1` supplies audience and a clean landing-page path as labelled enquiry fields. It does not copy tracking query parameters into customer records. Success remains on the same page. No separate form backend or database change.

Campaign paths are added to the existing consent-based analytics allowlists. Existing event payload restrictions remain unchanged. No new advertising scripts or providers.

Mutation verification uses the repository's hermetic E2E runner and synthetic temporary data. Do not submit test enquiries against the shared local development database.

## Editorial decisions and source record

Source drafts supplied by Ben:

- `/Volumes/Vault/Swap & Temp/Faunapoolen landing pages/Faunapoolen-All-12-Role-Landing-Pages.html`
- `/Volumes/Vault/Swap & Temp/Faunapoolen landing pages/Faunapoolen-Three-Education-Pages-Cortex-2026-11-11/Faunapoolen-Three-Education-Pages.html`

Copy is lightly adapted; the newer education draft supplies shared product specifications. Owner-confirmed names, dimensions and inclusions are retained. Missing image placeholders and draft controls are removed. The original HTML, CSS, JavaScript and embedded viewer are not runtime inputs.

Funding remains a qualified discussion of possible routes through Aqua Funding. There are no funding promises or external links. Aquascape, in-lite and BlueGreen Solutions appear as owner-approved partners without links.

Independent club examples explicitly identify third-party work, with no Faunapoolen involvement or implied product results. Research quotations are contextual perspectives, not product evidence or endorsements. Supporting sources checked during implementation:

- [FC Barcelona club announcement, August 2024](https://www.fcbarcelona.es/es/noticias/4077480/el-fc-barcelona-pone-en-marcha-la-planta-de-tratamiento-de-agua-regenerada-de-la-ciutat-esportiva-joan-gamper/amp): reclaimed-water treatment at the training facility.
- [Fineturf project report, May 2024](https://www.fine-turf.co.uk/projects/tottenham-hotspur-fc-training-centre/sand-banding/05/2024): Tottenham training-centre drainage work. Contractor report, not a Faunapoolen project.
- [AQUA4D supplier report](https://news.aqua4d.com/sustainable-transformations-at-ogc-nice-through-precision-irrigation/): OGC Nice irrigation context. Supplier-reported work, not independent evidence for our products.
- [Wildlife and Countryside Link, September 2021](https://www.wcl.org.uk/blue-spaces-health-and-well-being-a-psychologists-perspective.asp): Mathew White's perspective on being near water.
- [University of Stirling, March 2021](https://www.stir.ac.uk/news/2021/march-2021-news/visiting-water-bodies-worth-700bn-to-economies-study-finds/): general blue-space benefits and quotation.
- [ISGlobal, July 2020](https://www.isglobal.org/documents/10179/7721717/NdP%2BBlue%2BSpaces%2BBenefits%2Beng/f94131bf-6b4b-470c-a57a-15167b6ea6eb): walking beside a Barcelona beach, 59 adults; wellbeing/mood findings, no cardiovascular benefit identified in that study.

Public source attributions are plain text. Research URLs remain in this editorial record.

## Images

Ben's relevant photographs/concepts, diagrams and partner marks are reused, converted to WebP where appropriate. They are described as illustrative concepts, not completed Faunapoolen club installations. Portrait placeholders were removed rather than inventing an image of a named researcher.

Six missing-context images were generated with the built-in image tool, using the approved candid garden reference (`docs/reference-images/candid-garden-approved.png`) and `docs/PHOTOGRAPHY-STYLE.md`. Inspected for plausible people, water, reflections and maintenance contexts; exported as WebP at quality 88.

Generation directions (shared treatment: ordinary training-ground setting, available light, restrained natural colour/detail, no HDR, cinematic grading, staged luxury scene, labels or logos):

| Asset              | Scene direction                                                                                                                           |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `planning.webp`    | Four club staff reviewing paper landscape plans at a timber table beside a training pitch and planted pond; relaxed everyday gestures.    |
| `maintenance.webp` | Two grounds staff reviewing an inspection cover and filtration access beside the planted water landscape.                                 |
| `storage.webp`     | Black modular rainwater storage crates in a liner-lined excavation beside a training-ground landscape; construction context.              |
| `biobasin.webp`    | Planted gravel filtration bed, natural stone and gentle cascade beside a pond and football pitches.                                       |
| `rainvien.webp`    | Clubhouse downpipe leading to a stone rainwater collection channel through planted ground beside a path.                                  |
| `rainbasin.webp`   | Modular below-ground rainwater storage beneath a permeable landscaped collection area, presented as an illustrative installation concept. |

These generated images explain proposed settings; they are not engineering details or evidence of installed products.

Image delivery was optimised on 16 November 2026. The 21 scene/diagram WebP files retain their original dimensions and URLs, encoded with `cwebp -q 82 -m 6` (quality 88 for the annotated BioFlow diagram). Full-size exports total 6.65 MiB instead of 8.31 MiB, a 20% reduction. Matching 480px and 800px derivatives are exported directly from the pre-optimisation sources, not from the newly compressed files. `football-images.json` records the measured intrinsic dimensions and responsive candidates; update it whenever an asset changes. Do not repeatedly recompress the committed exports.

Content images use native `srcset`/`sizes`, lazy loading and asynchronous decoding. Actual width/height attributes reserve their natural proportions. Full-bleed heroes retain the full-resolution export and high fetch priority: tall mobile cover crops need the source height as well as its width. Partner logos are already small WebP/vector assets and are unchanged. CSS owns rounded corners; no asset has baked-in rounding or a new crop.

## Implementation review

Custodian implementation review, 16 November 2026: **Pass for local owner review**. No release or publication approval is implied.

Coverage: all fifteen page openings at a 1440 × 1000 desktop viewport; shared product grids, facility diagrams, research quotations, funding, partner marks, contact layout, required-field feedback, interrupted-receipt recovery and inline success. Phone layout and section-menu behaviour were also checked at 390 × 844. The in-app browser retains the user's own zoom; isolated browser screenshots use the full stated CSS viewport.

Corrections from rendered review: restored full-width background-image heroes with a dark overlay and centred text/actions on all fifteen pages at the owner's request; made supplied partner marks readable on an emphasis surface; removed duplicate research notes and obsolete draft instructions; made independent-project/non-endorsement wording explicit. Navigation preserves campaign query parameters and form state. Form telemetry does not attribute campaign enquiries to residential package query parameters.

Verification includes the repository's `pnpm verify:change` flow (format, framework/style checks, translations, type integration, server tests, prerender/build checks, isolated browser journeys and local rendered proof). Campaign-specific browser checks exercise all fifteen routes/assets, mobile width, same-page links, required/optional fields, duplicate-safe retry, private inbox context, metadata, absence from the sitemap and missing translated counterparts. Translation extraction introduced no new catalogue messages. Test submission and delivery effects remain synthetic.

The working tree was clean before implementation, so there were no existing changes to commit. No publication, push, production restart, migration or real test enquiry was performed.

## Final purpose review

16 November 2026, after the owner-requested image and introduction corrections: **Pass for local owner review**. This is a local implementation review, not publication approval or measured conversion evidence.

The isolation contract passes: all fifteen rendered routes have one heading and form, valid same-page anchors, no outbound website links, no language alternatives, noindex metadata and no sitemap entries. The existing seventeen campaign browser checks cover the routes/assets, conversion flow, duplicate-safe retry and inbox attribution. Campaign form behaviour is an explicit opt-in; residential fields remain the default. Audience roles remain internal. Funding qualifications and independent-project/research attribution remain present.

Corrected during this pass: campaign link previews now use their own hero image and real dimensions; removed a duplicated ecosystem note; made the map caption refer to the visible numbered key; corrected an accidental capital in the image qualification. Preview-image metadata stays lazy-loaded with the campaigns.

Resolved image finding: replaced the stream/cascade used for the plunge pool and the oversized pond used for the relaxation pool. The new illustrations show bounded square pools at distinct scales, with entry steps and nearby doors or a bench to communicate size. They remain concepts rather than dimensionally verified engineering drawings. The shared plunge asset updates the performance, medical and sporting audience pages and player-environments; the relaxation asset updates player-environments. All six WebP exports decode correctly, match their metadata and retain responsive candidates and CSS rounding.

Resolved offer-clarity finding: all fifteen hero introductions now explicitly say Faunapoolen designs and builds the relevant rainwater systems, natural pools and waterside landscapes. The twelve audience pages retain their specific opening benefits, and the discovery-call action remains unchanged. Headlines and longer body sections retain Ben’s draft direction.

Final rendered review covered all fifteen updated hero screenshots at 1440 × 1000 and the live player-environments product grid and performance page’s featured pool at 1280 × 720. The corrected products communicate distinct usable pools; their natural image proportions and rounded corners remain intact. The introductions and primary actions are legible and fit their existing layouts. No unresolved finding remains within this correction scope. Screenshot: `.run/verification/football-landing-2026-11-16/corrected-pool-products.jpg`.

Validation: `pnpm verify:change` passed formatting, type integration, production browser build and the rendered-site check; all seventeen `e2e/football-landing.spec.ts` checks passed, including synthetic enquiry validation, safe retry and inbox attribution. No real enquiry was sent and nothing was published.

## Pool illustration replacement prompts

Owner-requested replacements, 16 November 2026, generated with the built-in image tool. The approved candid-garden reference was inspected to calibrate light, colour and optical detail. No existing customer photography was edited. These remain illustrative product concepts, not engineering drawings or completed projects.

The selected outputs replace the existing plunge/relaxation URLs and their 480px/800px derivatives. Exports use `cwebp -q 82 -m 6`, generated directly from the PNG outputs, with CSS-only rounding. Both full-size assets are 1536 × 1024; `football-images.json` matches them. Original generation files: `exec-faea9e95-07ad-40cd-a8a7-d2e0367455ba.png` (plunge) and `exec-53ca45b3-e4a9-4dbd-ac81-8bceb5513f6a.png` (relaxation), in the current chat's generated-image directory.

### Plunge pool

Use case: photorealistic-natural. Asset: a landscape 1536 x 1024 photographic product concept for Faunapoolen's English football-club landing pages. Ordinary European football training ground, modest timber-clad changing-room building with a standard human-scale door, a training pitch and goal quietly visible in the distance. Natural stone, irregular cared-for planting, restrained natural colour, single-exposure available daylight, deeper natural shadows, plausible ripples and reflections, gently soft optical detail. Candid garden photography, not a glossy architectural render. Keep the entire pool and its edges visible from a slightly elevated three-quarter view. The pool is the subject, no people, no text, no dimensions drawn on the image, no logos, no watermark, no rounded image border. No HDR, lifted shadows, oversharpening, cinematic colour, glowing blue water, artificial grain, resort styling, or extravagant extras. This is a proposed design concept, not a real completed customer project. Primary request: show an unmistakably SMALL SINGLE-PERSON PLUNGE POOL. Its clear usable water basin is approximately 2 metres by 2 metres, square with subtly softened natural-stone corners, about 1.2 metres deep. The opening must be clearly bounded on all four sides, compact enough for one person, with unobstructed calm water and a visible simple entry step at one corner. A nearby normal doorway and ordinary paving slabs establish believable small scale. It is a pool one person can immerse in, NOT a shallow stream, NOT a cascade-filled rock garden, NOT a long swimming pool, NOT a pond. A very short narrow planted runnel and a small low stone spillway feed one back edge; keep that waterfall minor so the open square pool dominates. Natural filtration planting lies outside the usable pool in a discreet adjoining pocket. The complete 2 x 2 metre water opening and modest paved access sit close to the changing-room building.

### Relaxation pool

Use case: photorealistic-natural. Asset: a landscape 1536 x 1024 photographic product concept for Faunapoolen's English football-club landing pages. Ordinary European football training ground, modest timber-clad changing-room building with a standard human-scale door, a training pitch and goal quietly visible in the distance. Natural stone, irregular cared-for planting, restrained natural colour, single-exposure available daylight, deeper natural shadows, plausible ripples and reflections, gently soft optical detail. Candid garden photography, not a glossy architectural render. Keep the entire pool and its edges visible from a slightly elevated three-quarter view. The pool is the subject, no people, no text, no dimensions drawn on the image, no logos, no watermark, no rounded image border. No HDR, lifted shadows, oversharpening, cinematic colour, glowing blue water, artificial grain, resort styling, or extravagant extras. This is a proposed design concept, not a real completed customer project. Primary request: show a MODEST SQUARE RELAXATION POOL with a clearly bounded usable water basin approximately 4 metres by 4 metres, about 1.2 metres deep, suitable for up to four players spending quiet time together. The water area should look only about four normal door-widths across, with all four sides legible. Keep a calm unobstructed open centre, natural-stone coping, a discreet entry step and a modest bench on the adjacent paved area for scale. A short narrow planted runnel and one small low spillway enter a back corner; natural filtration planting is adjacent and separate from the usable basin. Show a compact pool near the changing rooms, NOT a sprawling recreation pond, NOT a lake, NOT a resort pool, NOT a long swimming lane. Avoid broad decks and large landscapes that obscure the four-metre scale.
