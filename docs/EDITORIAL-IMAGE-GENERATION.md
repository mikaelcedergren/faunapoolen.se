# Editorial image generation

Current style authorities, each with approved visual references:

- Photographs: [candid garden photography with natural depth](PHOTOGRAPHY-STYLE.md).
- Architectural pool plans: [luminous landscape architecture blueprint](ARCHITECTURAL-ILLUSTRATION-STYLE.md).

Earlier prompts below record provenance. Use the relevant current style guide for future edits;
the blueprint guide owns the reusable prompt, scene briefs and transparent website export rules.

## 15 December 2026 – Water gardens

For Water gardens and its homepage introduction, the owner requested close details with a
shallow depth of field and visible bokeh. Keep this tighter framing specific to these features.
The closing frame is the exception. The owner requested a wider view from home to show how the water fits into the garden.
These six images illustrate possibilities for an existing garden. They do not document installations.

Built-in Imagegen used the approved candid garden photograph for light and colour and Gotland
1541 for stone texture. The photographs themselves are unchanged. The new exports live under
`public/assets/images/faunapoolen/editorial/water-garden-` at 1536 × 1024 and 768 × 512
(`-small`), WebP quality 87, or 91 for the closing photograph.

Shared prompt

> Create one original photoreal editorial still, wide landscape 3:2, full bleed. The supplied first image is a style reference for colours and believable sunlight only, the second is only a material reference for Scandinavian stone. NEW DIRECTION: MUCH closer, a quiet detail in a real small Swedish garden, taken by a garden photographer with a fast 100mm macro lens wide open, f/2.0. Extremely simple, dreamy and intimate. One tiny point of interest, crisp in a very narrow focal plane, everything behind melts into beautifully smooth natural bokeh. Atmospheric real lens rendering and soft glimmers. The garden is only suggested. Less is more. No overviews, no wide shots, absolutely no pool, no big pond, no house, no horizon, no people. No busy textures, clutter or excessive sparkles, no artificial sharpening, no HDR, no surreal effects, no teal cast, no artificial grain. Understated natural colours, deep shadows, a few highlights can clip. No text or graphics.

Scene prompts

- **opening** — A glistening, narrow ribbon of clear water trickling naturally off the shallow projecting lip of a single low, weathered, moss-fringed grey granite ledge in a tiny handmade garden stream. A close-up only 40 cm across, viewed from the side almost at water level. The ledge comes in from the right edge, its mossy edge in sharp focus where a thin, uneven veil of water spills to the shallow surface just a few inches below. Place the cascade RIGHT of centre at 68 percent horizontal. Dark olive-green velvety garden bokeh in deep shade, smooth, subdued and uncluttered on the left and centre, a few out-of-focus shafts of late afternoon light high on the right. One delicate fern leaning into the right edge. A tiny quiet moment, as if you could hear it. No large waterfall, no obvious plumbing. Cinematic wide framing, allow wide crop.
- **home** — A low view of water falling over a single flat stone into a garden pond, with one pink water lily, ferns and a softly blurred chair on the terrace. Use ordinary diffuse morning light, real droplets, natural colour and a single exposure. No HDR, boosted greens or artificial sharpening.
- **pond** — A single small ivory white water lily with a butter yellow centre just opening between two simple, broad, matte green lily pads, just above the surface of an inky reflective little garden pond. Beautiful diagonal composition. The tip of a petal and golden stamens catch the morning sun at the focal point, subtle authentic reflection just underneath, a few beads of water on the nearest pad. View nearly level with the water from only 35 centimetres away. Deep olive background melts into buttery green bokeh. Soft leaf edges in foreground. Not an exotic lotus, no other flowers.
- **fountain** — An intimate detail of the top of a small outdoor rustic ribbed dark brown glazed earthenware urn fountain in someone's garden. Seen slightly from above and side. ONLY the uppermost quarter of the vessel, cropped by bottom of frame. A tiny bubbling dome of water barely 3cm high in the centre of the water-filled bowl, gentle concentric ripples wetting the thin circular rim, a single rivulet trickling over its side catches the sunlight. A few wet glints. Beautiful simple tactile surface of the handmade pot. Background completely out of focus, warm green and honey evening bokeh, soft sunlight and a shadow of a leaf. No surrounding scene, no jets.
- **koi** — Intimate quiet, tight close-up on a single actual Japanese Kohaku koi fish passing just below the gently rippling surface of a planted garden pond. Viewed diagonally from above. Its head emerges visually from deep cool shadow into a soft pool of light, a small irregular vermilion patch on an ivory white head, eye and short fine barbels in focus near centre-right, harmlessly curious, closed mouth, anatomically exact. Soft watery distortion. Body trailing off out of focus to the left behind the soft reflection of a branch, a blurred sliver of green sedge in the near corner. Rest of frame is velvety, near black olive water, with a few abstract silvery light reflections. No other fish, avoid oversaturated orange or busy patterns.
- **closing** — The owner chose a low viewpoint from the pond towards a terrace. Two stone fountains and a red and white koi are in focus, with an older woman having coffee in the background. ImageGen created a fresh composition in overcast daylight. Follow the [photography guide](PHOTOGRAPHY-STYLE.md) for all future images.

> A candid Swedish garden, seen across a small pond towards the terrace. Focus on the two bubbling stone columns at the right and the ripples below them. Place one red and white koi just under the surface beside the lily pads. In the soft background on the left an older woman sits at her table with coffee. Ordinary overcast daylight, neutral colours, a single exposure, deep shadows. No HDR, tone mapping, enhanced local contrast, sharpening, golden glow or artificial lighting.

## 25 October 2026: Swim together waterfall direction

Owner requested the same illustration with the connecting waterfall returning from the planted
pond into the swimming pool. The canonical `public/assets/images/faunapoolen/editorial/package-summer.png`
and its three served `package-summer-{480,960,1448}.webp` exports change. The approved reference
snapshots remain unchanged. Responsive WebP exports use quality 85 and preserve alpha transparency.
The exact corrected 1448 × 1086 composite is preserved in
`docs/reference-images/package-summer-waterfall-corrected.png`.

Generated with built-in Imagegen, using the existing production image as the edit target and
style reference, genuine transparency enabled, and the unchanged master prompt from the
[architectural illustration guide](ARCHITECTURAL-ILLUSTRATION-STYLE.md), followed by this scene prompt:

> Use case: precise-object-edit. This is a surgical EDIT, not a new illustration. The attached existing Swim together medium package image is the sole EDIT TARGET and approved visual reference. Preserve this exact image, geometry, all stones, planted pond, curved timber path, deck and its two loungers, pool entry steps, trees, foliage, water color, fine drafting lines, canvas, framing and transparency. Change ONLY the small waterfall at the boundary between the planted pond at bottom-left and the swimming pool at upper-right.
>
> Currently the white waterfall drops down-left into the planted pond and makes a circular splash among the plants. REVERSE THIS FLOW: the planted pond is the upstream side; water must pass over the SAME stone divider and fall UP-RIGHT into the OPEN BLUE SWIMMING POOL. Put the white falling-water strands on the upper-right/pool-facing side of this same spillway, with a small foamy landing and expanding ripples entirely inside the blue swimming pool. Remove the former down-left falling water and splash from the planted side, restoring that tiny area as calm planted pond water. Make the lip and tiny drop read coherently as water leaving the planted pond and entering the main pool. Do not merely add a second waterfall: there must be exactly one waterfall at this connection, now reversed. Keep the edit confined to the existing waterfall and its immediately adjacent landing water. Everything else must remain identical, including other water details. No arrows, new features, labels or redesign.
>
> Output one genuine transparent PNG on the existing 1448 by 1086, 4:3 canvas. Preserve exact full illustration scale and positioning.

Full-image attempts changed surrounding details, so the owner explicitly approved precise
compositing. The selected first output supplied only the waterfall, its landing ripples, and the
small planted-water area exposed by removing the old cascade. It was aligned and masked onto the
original, retaining the adjacent original boulder. The second full-image attempt was rejected.

Pixel comparison of the full-resolution composite confirms the entire original alpha channel
and all pixels outside the local patch are unchanged. When integrating onto `main`, its newer
mobile image budget and export dimensions were retained: the public PNG is 770 × 577 and the
largest WebP is 1303 × 977, with the existing 480px and 960px variants. These web exports are
resized copies; the archived full-resolution composite preserves the exact pixels. All public
exports remain below 750,000 bytes and retain their stable URLs and transparency.
The waterfall now lands on the open swimming-water side; the planted side has no falling water.

The five main editorial images were regenerated on 17 September 2026 with the built-in image generation tool. They are AI concept imagery, not photographs documenting completed installations.

The owner retained two motifs: a family gathering on the deck after a swim, and a hand touching water. The other three images use new scenes. The accepted direction is beautiful, natural photography with unposed moments, restrained colour, softer detail and imperfect available light. No HDR, tone mapping or enhanced local contrast. The real Gotland photographs supplied the reference for light, materials and garden character and were not modified.

Existing image URLs and 1536 × 1024 dimensions are preserved. Existing alternative text still describes the new scenes. Legacy article imagery and supplier artwork are outside this five-image update.

The original generated PNG files remain in the Codex generation folder. Website assets are WebP exports at quality 88, with no additional creative retouching. The evening image received an anatomy correction through the image generation tool before export.

## Homepage hero revision — 30 September 2026

The owner requested the intimate evening mood of the live site's hero: warm rim light,
natural bokeh and a darker garden scene, with centred text. The replacement was generated
with the built-in image tool and exported to the existing `hero-family.webp` URL at
1536 × 1024, WebP quality 88. It depicts a couple in a natural pool at dusk and remains
labelled as concept imagery. The original Gotland photographs remain unchanged.
The homepage uses the framework cover hero with centred alignment, a 25% overlay. The owner removed the bottom fade on 30 September 2026.

Generation prompt:

Use case: photorealistic-natural. Create one beautiful photographic website hero, landscape 3:2 at 1536x1024. A real-feeling intimate Swedish garden at blue hour on a late summer evening. A modest natural swimming pond with irregular weathered granite edges, water plants and birch trees, and just a glimpse of an older timber cottage. Two adults, a couple in ordinary swimwear, quietly enjoying the water together near the far right edge of the pool, viewed from behind and in soft profile, immersed to their shoulders; relaxed candid moment, no posing or eye contact with camera. Keep them toward the lower right side, not behind the central headline area. Exactly two people with believable anatomy and natural proportions; visible arms/hands anatomically coherent and submerged parts obscured naturally by water. Emotional feeling: closeness, an evening you wish would last, a garden to come home to. Cool naturally dark blue-green water and foliage, small practical warm garden lamps along the distant edge softly tracing the couple's hair and shoulders with subtle warm rim light. A few distant amber lights dissolve into gentle authentic optical bokeh, some out-of-focus foreground leaves softly frame the side edges. Shallow but plausible depth of field, 50mm lens around f/2.8, softly resolved skin and stone. Keep the broad CENTRAL upper and middle area visually calm and dark with water/soft dark foliage for large white centered website text added later. Across the lower half the water is dark, with delicate broken reflections that blend naturally into a dark ocean blue website. Landscape must feel inviting and lived in, modest garden scale rather than a hotel or glossy luxury property. Ordinary single exposure with naturally dark shadows losing detail, soft photographic optics, restrained natural color and plausible warm-cool available light. No HDR, no tone mapping, no lifted shadows, no enhanced local contrast, no crunchy textures, no oversharpening, no glowing water, no cinematic color grading, no added artificial grain, no staged advertising tableau. No typography, no graphic fade, no logo, no borders or watermark. This is concept imagery, not a claimed completed installation.

## Original image-set prompts

### water-ripples.webp

The shared invitation above the footer uses a decorative water image generated with the built-in image generation tool on 17 September 2026. The output is saved at `public/assets/images/faunapoolen/water-ripples.webp`, 2172 × 724 pixels, exported at WebP quality 88 without creative retouching. It is concept imagery, not a documented installation. The section links to the localized pricing page.

Use case: photorealistic-natural. Asset type: wide website section background photograph for a Scandinavian natural swimming pool company. Primary request: just water, a calm tactile water surface that feels fresh and natural. Scene: close overhead photograph of gently rippling clear deep teal-blue pond water, soft natural daylight reflected in delicate moving lines. Entire frame is water, no edge or horizon. Composition: panoramic landscape, subtle low contrast ripples across frame; left half especially calm and dark enough for white website heading overlaid later, more glancing light toward right. Mood: quiet, elegant, inviting real water, restrained Scandinavian editorial photography. Avoid: people, hands, plants, stones, architecture, tiles, objects, typography, logos, graphics, strong sun flare, harsh white highlights, overtly artificial cyan. No text. Generate 2400x800 if supported.

### hero-family.webp

Reference assets: `gotland/1528.webp`, `gotland/1451.webp`.

Use case: photorealistic-natural. A beautiful candid photograph from a family summer afternoon in an ordinary Swedish garden, landscape 3:2, 1536x1024. Make an entirely NEW scene. References are real photographs used for believable garden scale, materials and the unpretentious quality of the place, not a property to reproduce. Photograph from across a modest natural swimming pond: a mother in a faded blue swimsuit is standing waist deep, reaching out to her young daughter in a normal swimming costume who is carefully entering from a broad stone step, father sitting further away on the grass drying his hair with a towel. Their attention is on the water and each other, no one performs for the camera. Figures on the right half, open quiet water across the central area. Irregular pale stone edges, ordinary reeds and birch trees, a glimpse of an older painted timber summer cottage, grass in uneven patches. The best spontaneous photo from a real family album: tender, appealing, unforced. Soft bright cloud cover, neutral colors, gently subdued greens, ordinary grey-blue water with small ripples and some reflection obscuring the bottom. SINGLE EXPOSURE ordinary camera JPEG, limited dynamic range, optical softness, smooth quiet surfaces with no enhanced microtexture. Let dark foliage lose detail. Absolutely NO HDR, no tone mapping, no clarity slider, no hyper-sharp rocks, no saturated emerald water, no glossy luxury architecture, no dramatic sunshine, no cinematic grading, no artificial grain, no text. Natural beauty comes from the moment, not spectacle.

### water-touch.webp

Reference assets: `water-touch.webp`, `gotland/1451.webp`.

Use case: photorealistic-natural. Re-photograph the motif of image 1: one hand trailing fingertips in pond water beside natural granite and a few reeds. Landscape 3:2, 1536x1024. Keep the appealing intimate motif, but make it noticeably more natural and less perfect. Image 2 references real stone and water only. A spontaneous single-exposure photograph taken in gentle open shade on a Swedish summer day, normal unretouched skin, hand relaxed and slightly cupped rather than carefully fanned, a small imperfect ripple breaking around fingers. Water is soft slate blue-grey, partly transparent and partly reflecting a cloudy sky; visibility into the water is uneven. Rough wet stone at right, only a few reeds crossing the edge. Less decorative pattern everywhere, no glittering golden caustic web; broad quiet areas of water. Focus gently on fingertips, near stones and background fall slightly out of focus as a real normal lens would. Restrained color, natural low microcontrast, some deep shadow, no fill lighting. Beautiful understated photograph, neither gloomy nor degraded. Absolutely NO HDR, tone mapping, clarity, oversharpening, detailed texture on every surface, luminous skin, turquoise enhancement, artificial grain or cinematic color grade. Do not merely recolor the input: make a fresh photographic capture of its motif. No text, border or watermark.

### evening-deck.webp

Reference assets: `evening-deck.webp`, `gotland/1528.webp`.

Use case: photorealistic-natural. Make a fresh, genuinely candid photographic version of the evening gathering motif in image 1, landscape 3:2 at 1536x1024. Preserve the family of three with towels/blankets and mugs on a weathered timber deck beside their swimming pond, the house at right and Swedish woodland. Image 2 is a reference for ordinary garden realism only. The first image is too perfect, evenly detailed and arranged: do NOT reproduce that rendering style. An unposed moment after a swim, mother turned slightly towards the child, father leaning back on one hand while holding a mug with the other, their towels wrapped unevenly with different folds and slightly different muted tones. Natural family warmth, relaxed, no one looking at camera. Photograph shortly after sunset with soft dull grey-lilac remaining sky, no golden sunset spectacle. A small practical wall lamp, no arranged lighting. Ordinary SINGLE EXPOSURE camera photo at ISO 800: shadows of trees and distant rocks fall dark and lose detail; highlights in pale sky are allowed to wash out, camera does not recover everything. Face and fabric detail modest and natural, optical softness, gently low saturation. Water reflective and dark grey-blue with irregular ripples. Still a lovely well-composed photograph, but spontaneous and believable. NO HDR whatsoever, no tone mapping, no lifted shadow detail, no local contrast enhancement, no crunchy stones or razor-sharp foliage, no glowing teal water, no cinematic color grading, no added fake grain. No text or borders.

### architecture-threshold.webp

Reference assets: `gotland/1496.webp`, `gotland/1528.webp`.

Use case: photorealistic-natural. Create a completely new standalone photograph, landscape 3:2, 1536x1024. References show real Swedish garden photographs: use their modest human scale and naturally imperfect exposure, not the exact property. A quiet view from just inside an older Swedish timber summer cottage through a partially open white-painted wooden door to a small stone-edged swimming pond a few metres across a lawn. Frame casually at standing eye level, an off-centre doorway edge cropped along left, only a little interior visible; garden and pond form most of the picture. Two slightly weathered garden chairs sit informally by the far side of the water, one striped towel thrown over a chair back, birch trees and hedges further away. No people. The garden is cared for and inviting but has irregular grass, small flowers in mixed clumps and normal mismatched stones, not a designed fantasy landscape. A beautiful everyday moment on a softly cloudy summer morning. Single exposure of the garden leaves the indoor doorway dark; a pale sky can go nearly white. Natural grey-green foliage and blue-grey reflections; clean water not impossibly transparent. Ordinary good camera JPEG, restrained saturation, mild optical softness, no edge sharpening, no decorative texture everywhere. ABSOLUTELY NO HDR, no tone mapping, no artificially opened shadows, no balanced interior/exterior exposure, no glowing highlights, no luxury glass villa, no spa model, no cinematic grading, no artificial grain. One photograph, no collage, text or border.

### waterscape-koi.webp

Reference assets: `gotland/1451.webp`, `gotland/1528.webp`.

Use case: photorealistic-natural. Entirely new garden photograph, landscape 3:2, 1536x1024. Reference photographs provide true-to-life Swedish plants, stone and normal camera rendition, not the scene to copy. Candid garden detail photographed while walking around an established small koi pond in a leafy Swedish garden. A low winding brook trickles into it in the upper right background, a handful of irregular lily pads near the left bank, a few orange-and-white koi visible only in patches below gently rippled reflections. No child, no villa, no people. Natural low viewpoint from the grassy bank, an unarranged soft leaf at the near edge. Pond fills foreground and centre, a simple weathered garden bench half visible behind native greenery at the far edge. Intimate, charming real garden, plenty of quiet water, modest scale, not an extravagant designed resort. Thin cloud softens midday light, restrained natural green foliage, water dark grey-green with a washed pale sky reflection, no fluorescent colors. Fish partly hidden rather than all displayed perfectly. Single exposure from an ordinary good digital camera; gentle optical softness and smooth areas without hypertexture. Dark shaded corners may lose detail. Beautiful unforced photography. Absolutely NO HDR, no tone mapping, no clarity enhancement, no oversharpening, no glowing emerald water, no kaleidoscopic caustics, no dramatic waterfall, no cinematic color grading, no artificial grain. No text or border.

### Evening anatomy correction

Edit this photograph. Correct ONLY the father's anatomy at the right: he currently has three arms. Remove the extra arm that descends on the LEFT side of his torso to a hand resting on the deck near the child, at roughly x=1260,y=600 in the 1536x1024 image. In that area show his swim shorts/lap and unobstructed deck instead. His LEFT arm must bend naturally forward with its hand holding the mug. His RIGHT arm extends backwards towards the far RIGHT edge and supports him on the deck. Exactly TWO arms and TWO hands total. Retain the same torso, head, relaxed seated position and towel over shoulder. Keep the mother, child, pond, scene, framing, natural low light, soft photographic texture and restrained colors unchanged. No HDR, no extra detail enhancement. Landscape 1536x1024.

## Homepage process background — 30 September 2026

The owner supplied `ChatGPT Image Sep 30, 2026, 09_23_07 PM-4.png` for the
“From the first idea to your first swim” section. The image is used unchanged in
composition and colour, exported at its original 1672 × 941 resolution as
`editorial/process-evening.webp` at WebP quality 86. It is decorative concept
imagery, not evidence of a completed installation. The owner explicitly requested the unfiltered image without a fade or dark
overlay; readability treatment is deferred to a later design iteration. The
background is confined to the homepage composition. The three steps now use the
framework's frosted cards, matching the masthead; the photograph itself remains unfiltered.

## Certification emblem — 30 September 2026

The owner supplied `ChatGPT Image Sep 30, 2026, 09_48_10 PM.png` as the approved
certification emblem. It is copied unchanged to
`public/assets/images/faunapoolen/aquascape-certified-emblem.png`. Its original
1254 × 1254 PNG already contains transparent pixels; no background removal or
regeneration was needed. It replaces the composed wordmark and certification
label on the homepage and shared certification section.

## Waterscape pause revision — 30 September 2026

The owner requested an image more directly related to “A place to pause in your own garden.”
The built-in image generation tool created a new candid concept scene of a woman resting
on a bench and watching koi beside a modest stream. The original Gotland image
`gotland/1451.webp` was a reference for garden scale and materials, and remains unchanged.
The generated scene is not evidence of a completed installation. Reviewed seated anatomy,
hands, visible fish, bench contact, reflections and the scene's natural garden scale.

Saved to `public/assets/images/faunapoolen/waterscape-koi.webp`, preserving the established
shared image URL and 1536 × 1024 dimensions. Exported to WebP quality 88 without creative
retouching. The owner's follow-up requested evening light, more contrast and no HDR;
the final generated edit uses warm practical lights, cool water reflections and deep shadows. The homepage and waterscapes page share this asset. Localised alternative text
identifies the new scene as concept imagery.

Generation prompt (built-in tool):

Use case: photorealistic-natural.
Create a new editorial photograph for the website section "A place to pause in your own garden." Supporting copy: "Watch the fish, listen to a stream or settle beside a quiet pond. We build water features around the way you want to spend time outdoors."
The attached real Gotland garden photograph is a reference ONLY for believable Swedish garden scale, natural stone and ordinary photographic character. Do not reproduce the property or imply the new scene is that completed installation.
Scene: an intimate, cared-for but unmanicured Swedish back garden. A woman around fifty in an ordinary soft oatmeal cardigan, loose muted-blue trousers and simple flat shoes sits comfortably sideways on a weathered wooden garden bench immediately beside a small ornamental koi pond. Seen candidly from slightly behind and in profile, she has stopped for a peaceful moment and looks down at two or three naturally proportioned orange-and-white koi visible below the near water surface. Relaxed shoulders, one forearm resting naturally on her lap and the other hand loosely on the bench; exactly two arms and two hands, natural face and proportions. No camera-facing pose. Her seated figure should be clearly visible at medium distance and emotionally central, occupying around a third of the frame height, not a tiny figure in a landscape.
The pond is clearly an ornamental garden pond, not a swimming pool: irregular low weathered stone banks, a few lily pads, iris leaves and native grasses. A modest narrow stream visibly trickles over two low stones into the pond a few feet from the bench. A small glimpse of a simple timber garden shed or cottage in the distant foliage locates it at home. Compose the human moment, fish and small stream together so all remain visible in a landscape 3:2 crop. Photograph from a nearby grassy bank at a natural seated-eye height. Do not fill most of the frame with empty water.
Soft available late-afternoon light filtered through a tree, a hint of warmth on her cardigan and surrounding leaves, believable water reflections partly hiding the fish. Ordinary single-exposure camera photo: neutral muted greens, softly resolved skin, unposed gesture, some deep shadows losing detail and mild optical softness. Beautiful and inviting, casually lived in. No HDR, tone mapping, enhanced local contrast, oversharpening, crunchy foliage, glowing water, cinematic grading, artificial grain, luxury advertising staging, text, logos, watermarks or borders.
Output one standalone photograph, landscape 3:2, ideally 1536x1024.

Final evening edit prompt (built-in tool):

Edit this generated concept photograph. Preserve the woman seated naturally on the wooden bench watching the koi, the small ornamental pond, modest stream, Swedish garden scale and cottage. Keep coherent anatomy and the same intimate everyday moment. Change the lighting and time of day substantially: late blue hour, an evening garden with strong photographic contrast. Several small practical warm lights at different depths: a shaded wall lamp beside the cottage door, a discreet low garden light softly grazing the stream, and a small lantern near the bench. Lights create localized warm amber pools, a soft rim along the woman's hair and cardigan, and believable broken warm reflections on the water. Remaining sky light gives cool slate-blue reflections. Much of the foliage and parts of the bench naturally disappear into deep shadow. Fish are only partly visible near a light reflection, not glowing. Keep the subject recognizable through believable side lighting, without flat fill light. Photograph with a normal camera in one exposure, allowing lamps to clip slightly and shadow detail to be lost. Softer optical detail, realistic low-light colour, natural highlights. The previous bright image feels too evenly detailed: remove that excessive visibility and crunchy texture. Absolutely NO HDR, no tone mapping, no lifted shadows, no clarity enhancement, no oversharpening, no fake grain, no heavy cinematic colour grade, no luminous water, no staged luxury advertising look. The contrast should come from actual warm lamps against the dark evening garden. Keep landscape 3:2 1536x1024, no text, no watermark, no border.

### Final documentary revision

The owner found the first evening version artificial. The final replacement is a new
photographic composition: a woman in a garden chair, seen candidly from behind, with
restrained blue-hour exposure, fewer practical lights, softer detail and darker foliage.
This version supersedes the two earlier generated scenes above. Saved only for the homepage
as `public/assets/images/faunapoolen/editorial/waterscape-pause.webp`, at 1536 × 1024,
WebP quality 88 (249,442 bytes), without additional creative edits. The established
`waterscape-koi.webp` and waterscapes page retain their original image; the new landscape
composition is specific to the homepage section.
The built-in tool was used. Original generation output:
`/Users/wolfie/.codex/generated_images/01a0de4f-fa2a-7fb0-8224-ef054766b8da/exec-45da5d62-66d8-4619-9520-9621bb9056cf.png`.

Final prompt:

Use case: photorealistic-natural.
Create a NEW photographic capture, not a polished render or a recolouring of the previous composition. This should pass for a professional documentary garden photographer's candid evening photograph in an ordinary established Swedish garden. The supplied real Gotland photo is a material/scale reference only, not a property to reproduce. Landscape 3:2, 1536x1024.

Photograph an unposed moment of a woman in her fifties seated comfortably at the edge of a small koi pond, pausing to look at the water and listen to a short stream. Frame from just behind her left shoulder at a few metres distance: her softly lit back and partial profile on the left, dark water and a low trickle entering from irregular stones on the right. Ordinary light-grey cotton jumper, dark trousers, simple weathered garden chair. No styled cardigan texture, no perfect bench/tableau, no looking at camera. Her hands rest naturally mostly obscured in her lap; plausible seated anatomy. One indistinct orange koi may be seen below a patch of water near her gaze, with most fish obscured by reflection; do not make the fish a staged display. A few water iris leaves and irregular low planting. Small everyday pond, not a resort, fantasy garden or dramatic waterfall.

Time: late blue hour, just enough ambient sky light to expose the sitter. Two practical light sources in the scene: an ordinary warm wall light on an older timber cottage softly visible in the background, and a small low shielded path light near the water further right. Also a subtle warm interior window. Their placement must make practical sense. No theatrical rim light, no uniformly illuminated foliage, no lit garden objects everywhere. The main lighting on the woman is soft remaining skylight, with only a very faint warm spill from the house. Water reflections are dim, broken and physically related to those light positions, never long molten-gold stripes crossing the whole pond. High contrast from natural exposure: deep dark foliage, some black corners with no detail; the few lamps can clip. Natural cool-grey-blue water and muted olive foliage with small warm accents.

Photographic treatment is crucial: 35mm full-frame documentary photograph, f/2.8, single exposure at dusk, focus on the sitter and near bank with a gentle falloff in the distance. A subtle amount of optical softness; avoid individual crisp leaves across every depth. Professional composition is appealing but asymmetrical and incidental, with a near leaf softly intruding at one edge and a little ordinary garden lawn visible. Normal imperfect garden, clean and cared for, no deliberately shabby styling. No glamour polish, no commercial lifestyle staging, no digital-render geometry, no artificial smoothness, no enhanced local contrast, no HDR, no tone mapping, no lifted shadows, no clarity slider, no sharpening halos, no crunchy textures, no glowing water, no cinematic grading, no fake film grain. The image must feel observed in a real moment, with believable exposure and restrained colour. No text, logos or borders.

## Owner-supplied planning illustration — 30 September 2026

The homepage “You do not need a finished plan” section now uses the owner-supplied `ChatGPT Image Sep 30, 2026, 11_10_10 PM.png`: an overhead pool design moving from line drawing to a rendered garden. It is served as `public/assets/images/faunapoolen/editorial/pool-design-concept.webp` at its original 1536 × 1024 size, encoded at WebP quality 90 with no visual edits. The original threshold photograph is preserved. Localized alternative text identifies this as a concept illustration.

## Owner-supplied nature-pool hero — 2 October 2026

The nature-pools page uses the supplied evening image of illuminated stone steps and
reflections in a nature pool. The supplied PNG is stored as
`public/assets/images/faunapoolen/editorial/nature-pool-evening.webp` at its original
1672 × 941 dimensions, encoded at WebP quality 90 without visual edits. It is concept
imagery, identified as such in localized alternative text, not a completed-project
photograph. The original hand-touching-water asset remains unchanged.

## Architectural pool illustrations, 2 October 2026

- Generated with the built-in image-generation tool (style-transfer).
- Style reference: `public/assets/images/faunapoolen/editorial/pool-design-concept.webp`.
- Final assets, both 1536 × 1024, WebP quality 90 with original alpha preserved:
  - `public/assets/images/faunapoolen/editorial/pool-filtration-architecture.webp`
  - `public/assets/images/faunapoolen/editorial/pool-garden-architecture.webp`
- The filtration section uses an architectural cutaway; the layout section uses a separate overhead garden concept. These replace the simple SVG diagrams.
- No baked-in text or numbered callouts. Localized alternative text and captions describe them as concepts, not construction drawings or completed installations. The three-point explanations remain ordinary page text.
- Both assets were visually inspected for material continuity, readable linework, plausible water and planting, and fit against the page background. Existing Gotland photographs and homepage illustration are unchanged.

### Filtration prompt

> Create a premium landscape architect's explanatory concept illustration for a natural swimming pool website. Use the supplied image ONLY as a visual style reference: its exquisite fine ivory architectural drafting lines transitioning into realistic stone, water and planting. Do not reproduce its pool or deck arrangement. NEW COMPOSITION: a three-quarter overhead axonometric cutaway of a compact natural swimming pool system. On the left a deep open swimming basin edged in irregular pale natural stone; back left a small discreet intake/skimmer bay; on the right an adjacent raised planted gravel biological filtration bed with natural reeds and grasses. The front edge is sliced open to reveal water depth, gravel filter layers and a single understated connecting pipe route in architectural linework. A small return cascade connects filter to swimming water. The left third transitions into intricate white technical construction linework, while the right two thirds have finely rendered natural materials and muted clear teal water. Include delicate drafting extension lines and restrained contour details around the composition. Beautiful coherent architectural presentation, believable small garden scale, restrained natural colours, no HDR or glowing water. No people, no lettering, no numbers, no legends, no logos, no cartoon icons, no thick outlines, no dashed flow arrows. This is a conceptual illustration rather than an engineering construction plan. Isolated on a TRUE TRANSPARENT BACKGROUND, including space between the outside drafting lines. Designed to sit on very dark blue-green #001922; ivory linework must remain visible on that dark background. Full composition safely within the canvas, approximately 3:2 landscape format, no rectangular backdrop, no cast shadow rectangle.

### Garden-layout prompt

> Create a premium landscape architect's garden concept plan for a natural swimming pool website. Use the supplied image ONLY as a visual style reference: exquisite fine ivory architectural drafting lines seamlessly transitioning into realistic stone, water, timber and planting. NEW DISTINCT DESIGN, do not reproduce reference pool shape or deck arrangement. Strictly overhead orthographic plan of an elongated softly rectangular swimming basin oriented diagonally from lower left to upper right. Pale limestone steps enter at lower left from a small timber seating terrace with two simple chairs. Beyond the swimming basin on the upper right is a clearly separate shallow planted gravel filtration garden, with reeds, sedges and a narrow connecting water channel. Irregular boulders, herbaceous planting and a small tree tie the whole garden together. Make the open swimming water visually legible, and show that planting, filter bed and terrace occupy extra space around it. Lower left portion of the design is precise fine ivory architectural wireframe, contour lines and botanical plan symbols; upper right portion smoothly resolves into beautifully realistic natural materials and muted transparent teal water. Fine extension lines and construction guides extend beyond the design. Elegant richly detailed architectural study, believable ordinary garden scale, natural subdued colours, no HDR, no glowing water, no cartoon icons or thick outlines. No people, no lettering, no numbers, no labels, no measurements, no logos. Conceptual garden layout rather than a construction plan. TRUE TRANSPARENT BACKGROUND outside the garden and between drafting lines, NO rectangular backdrop. Intended for a very dark blue-green #00141b page so linework must be light ivory and clearly visible. Full composition entirely within canvas with generous breathing room, approximately 3:2 landscape format.

## Nature-pool ownership image, 2 October 2026

- Final asset: `public/assets/images/faunapoolen/editorial/pool-care-leaves.webp` (1536 × 1024).
- Generated with the built-in image-generation tool; optimized to WebP for the site.
- Purpose: show the actual routine described in the care section: removing fallen leaves.
- The image is illustrative, not a Faunapoolen installation photograph. Its localized caption and
  alternative text say so. The Gotland section continues to use untouched real project photography.
- Visual inspection: plausible net, leaves, water intersection and reflection; no people or anatomy;
  restrained overcast light and colour. The net remains the subject in the section's crop.

Prompt:

> Use case: photorealistic-natural. Create a single landscape 3:2 editorial photograph for a nature-pool website section about ordinary pool care. Close view of a simple dark fine-mesh pool skimming net on a slim pole being drawn across the surface near weathered pale limestone pool edging, collecting just four or five fallen birch leaves. The mesh and leaves are clearly readable, the net intersects the water plausibly and small irregular ripples radiate from it. Only the pole enters from the lower right edge, no hands, people or extra tools visible. Small Scandinavian garden natural swimming pond, muted green reeds near one edge, dark naturally clear water with real sky reflection, subtle underwater stones partly visible. Beautiful professional garden documentary photograph, quiet overcast daylight, natural restrained color, plausible single exposure with uneven shadows, optical softness toward background. Frame the net as the subject at mid-left with plenty of water around it; no wide landscape, house, seats or swimming figures. No HDR, no tone mapping, no lifted shadows, no crunchy detail, no cyan glowing water, no dramatic cinematic grade, no artificial grain, no text or logos, no perfectly staged landscaping. This is an illustrative care image, not evidence of a specific installation.

## Everyday enjoyment on the nature-pools page, 3 October 2026

- Created with the built-in image-generation tool, then edited with the same tool to bring the
  couple closer together and make their shared smile the emotional centre.
- Final asset: `public/assets/images/faunapoolen/editorial/pool-everyday-morning.webp`,
  1122 × 1402, WebP quality 88. Format conversion only; no retouching or cropping after generation.
- Used in the new everyday-enjoyment section immediately before the Gotland case study.
  One generous photograph keeps the shared moment legible beside the three benefits.
- Localized caption and alternative text identify this as AI concept imagery. Existing real
  Gotland photographs remain unchanged.
- Inspected the couple's anatomy, contact with the deck and water, reflections, garden scale,
  colour and exposure. The final scene shows an affectionate shared smile at close range.
- Original generation output: `/Users/wolfie/.codex/generated_images/01a10126-e36f-7413-914f-e393aea39f72/exec-e194f89c-1354-4210-bb83-947ac4cf141c.png`.
- Final edited output: `/Users/wolfie/.codex/generated_images/01a10126-e36f-7413-914f-e393aea39f72/exec-ea75d336-966d-4990-9ced-8af6be3b6254.png`.

### Initial generation prompt

Use case: photorealistic-natural.
Create one candid editorial photograph for a Swedish natural swimming pool website. Portrait 4:5 composition, ideally 1200x1500. The purpose is to let a visitor imagine an ordinary summer morning at home with a small natural swimming pool.
Eye-level view from the near bank, as if the viewer has stepped outside barefoot. In the middle distance, an adult woman around forty is taking a relaxed breaststroke swim across clear, naturally dark water; only her head, shoulders and part of her arms break the surface, with believable small ripples and water refraction. At the far side, her adult partner sits sideways on a low weathered timber deck, wearing a loose ordinary linen shirt and shorts, one bare foot resting on a lower step; a simple coffee mug is beside them. They are casually looking toward each other, not at the camera. Real unposed bodies, ordinary faces, relaxed incidental moment, no exaggerated smiles.
The pool is genuinely small Swedish garden scale with a clear open swimming area, pale irregular limestone edging and a few rounded boulders; restrained reeds and loose perennial planting along ONE bank, with mown lawn and part of an everyday timber house softly visible beyond. Not a wild lake, not a resort or a lavish estate. Composition gives the lower third to close water and softly reflected sky; people are recognizable human moments in the environment, not portrait subjects. Keep both people away from extreme frame edges. Inviting, naturally cared for, incidental imperfection.
Available early summer morning light, soft oblique sunshine and some naturally deep shadows. Real single exposure, subdued natural greens, soft optical detail, plausible reflections, slight distance blur. Water reflects the sky and surroundings, never luminous turquoise. Photograph feels observed, not staged. No architectural drawing, diagrams, text, logos, borders or collage. No HDR, tone mapping, lifted shadows everywhere, enhanced local contrast, crunchy foliage, oversharpening, glowing water, cinematic grading, artificial grain, flawless landscaping or glossy luxury advertising. Coherent human anatomy and physical interaction with water and deck are essential. This is AI concept imagery, not a record of an actual installation.

### Final edit prompt

Edit this AI concept photograph. Keep the same believable Swedish garden, small natural swimming pool, weathered timber deck, pale stone and loosely planted borders, ordinary house, natural morning light and candid photographic treatment. Keep portrait 4:5 and the same two adult people.
Make the emotional centre a shared, affectionate laugh at close range. Move the woman in the water right up to the deck beside her seated partner; she rests her forearms naturally on the low deck edge and looks up toward him. He leans slightly toward her, one relaxed hand gently on her upper arm. Their faces are close enough for an intimate conversation, both visibly smiling in a spontaneous genuine laugh, not posed for an advertisement, not looking at camera. Hands and arms must be anatomically correct, with no merged limbs or extra fingers. Her submerged body stays plausibly below the water and deck, with no transparency tricks. He is stably seated on the deck and his feet meet water naturally. Frame a little closer so their connection reads even in a website half-column, while retaining enough open water, stone and planting to imagine the garden and the swim. Keep the mug incidentally on the deck. Avoid staged glamour, kissing pose, overt sexuality, exaggerated laughter, stock-photo teeth or theatrical gestures. Realistic skin and body proportions.
Candid professional documentary photo, restrained natural colour, soft optical detail, true single exposure, irregular reflections and small ripples physically tied to the people and surroundings. No HDR, no tone mapping, no boosted clarity, no crunchy foliage, no lifted shadows everywhere, no oversharpening, no glowing cyan water, no cinematic colour grading, no artificial grain, no text or watermark.

## Public-photo treatment, 3 October 2026

The owner approved **candid garden photography with natural depth** after comparing contrast and
blur revisions. The [style guide](PHOTOGRAPHY-STYLE.md) and its committed
[approved reference](reference-images/candid-garden-approved.png) are the repeatable authority.
The approved PNG is also the source of `pool-everyday-morning.webp`; the stronger blur trial was rejected.

Applied the treatment to 27 existing visible photographs, alongside the approved couple image,
across the main public pages and guide articles. Reused assets serve all three locales.
All edits used the built-in Imagegen tool with the existing asset first and the approved reference
second. The reference supplies photographic treatment only, never its people or garden.
Original subjects, scene purpose and source attribution were retained. Supplier illustrations
remain credited as inspiration; edited imagery must not be presented as project evidence.

Exclusions: all Gotland case-study files wherever reused; the three architectural concept drawings;
and the architectural house/pool rendering `public/assets/images/blog/blog-post-mood-image-1.jpg`.
Logos, emblems, non-photographic assets, unused legacy assets and metadata-only social crops were
outside the visible-photography pass. Public image paths and pixel dimensions stay unchanged.

Generated PNGs were inspected before conversion to the existing dimensions and formats: WebP
quality 88 or JPEG quality 90. Conversion/resizing only; no additional creative retouching.
Original generated outputs remain in `/Users/wolfie/.codex/generated_images/01a10126-e36f-7413-914f-e393aea39f72/`.
The approved reference output is `exec-26a09f19-621d-4b8e-b438-ebc7c5d08a76.png`.

### Shared edit prompt

Use case: photorealistic-natural. IMAGE 1 is the EDIT TARGET. IMAGE 2 is the owner-approved PHOTOGRAPHIC STYLE REFERENCE ONLY. Edit image 1, never reproduce the couple or garden from image 2. Preserve image 1's subject, people and identities if any, composition, viewpoint, setting, actual objects, image aspect ratio and time of day. Do not add people, invented features or decorative props.
Apply candid garden photography with natural depth: the eye of an experienced photographer with the spontaneity of a casual family photograph. Meaningful subject in focus, surroundings gently softer yet clearly recognizable. Match the RESTRAINED amount of blur in image 2, not a dreamy portrait: no big bokeh discs, no featureless smeared background. Water ripple texture remains readable; depth falls off progressively, only the very nearest foreground noticeably softer. No portrait-mask outlines.
Strengthen believable separation of actual light and shadow. Deeper natural shaded areas can lose detail; some small highlights may approach clipping. Retain readable subjects. Avoid artificially even lighting and recovered shadows. Match reference's natural tonal depth and softness, adapting to the target's own daylight or evening setting rather than imposing sunlight at night. Keep restrained natural colour, neutral skin and realistic water reflections. Where people exist retain casual warmth and unposed interaction, not model poses.
No HDR, tone mapping, global shadow lifting, enhanced microcontrast, clarity slider, crunchy foliage or fabric, oversharpening, artificial grain, glowing water, teal-orange/cinematic grading, glamour retouching or glossy advertising polish. No text, border or watermark. This is a faithful photographic treatment, not a redesign of the scene.

For guide/supplier assets, replace “No text, border or watermark.” with “Do not add new text,
borders or watermarks. Preserve all existing attribution and markings exactly.” Append the
asset-specific direction below as `TARGET-SPECIFIC:`. Use the target image and saved approved
reference in that order.

### Asset-specific direction and output

#### faunapoolen/hero-family.webp

Keep the couple in the lower right enjoying the evening pool, open water on the left for homepage text, existing practical garden lights and blue-hour setting. Focus gently on the couple and water at their distance, soften distant house and foliage moderately. Do not turn the image into daylight or over-darken the visible couple.

Output: `exec-fbb30560-4ed4-4ab9-959f-1828f419e6a9.png`.

#### faunapoolen/water-touch.webp

Preserve exactly one natural hand trailing fingertips in the water, existing fingers and striped sleeve, granite and reeds. Give the skin and water beautiful directional available daylight with deeper reflected shadows. Fingertips and immediate small ripples are the focus; stones and distant reflected water gently soften. No anatomy changes.

Output: `exec-1e127871-9689-479f-9dd9-5f9d381a1435.png`.

#### faunapoolen/evening-deck.webp

Keep exactly the same three family members on the deck after swimming, towels, mugs and dusk. Preserve every limb: father exactly two arms and two hands, one hand with mug and other supporting him. Gentle separation of family from the garden; modest available sky light on faces, deeper woodland shadows, same unposed family moment.

Output: `exec-910eb75e-c733-4cc0-818a-2fe281ad66de.png`.

#### faunapoolen/waterscape-koi.webp

No people added. Keep the pond, partly visible koi, lily pads, low stream, bench and modest garden scale. Direct attention to middle pond and stream with gentle softness at far shrubs and nearest edge. More natural depth between sunlit vegetation and shady water, no fluorescent fish or water. Preserve geometry and believable fish underwater.

Output: `exec-abf3ebfa-b478-485f-902b-015baf855fc1.png`.

#### faunapoolen/editorial/waterscape-pause.webp

Keep the seated woman viewed from behind, small koi pond and stream at blue hour. Preserve her relaxed posture and low practical lights. She and near water are focus; garden and house gently softer but recognizable. Preserve remaining sky light so the woman is readable, deepen distant shade without losing the entire scene. No daylight.

Output: `exec-63f089d6-d943-492d-8652-6565865ec485.png`.

#### faunapoolen/editorial/nature-pool-evening.webp

Keep exactly the illuminated stone steps into the evening pool and their placement. Reduce the current overly glossy luminous cyan water and heavy decorative background bokeh into believable dusk reflections, small practical light highlights and restrained gentle optical depth. Steps are the focus, garden still recognizable. No people. Keep wide landscape.

Output: `exec-d3a20b97-f5f8-415f-976b-bf65dba30558.png`.

#### faunapoolen/editorial/process-evening.webp

Keep the lantern, casually draped towel and steps beside the pool at dusk. Lantern and towel are the focus, water reflections and garden readable, mild depth only. Reduce the overly theatrical saturation of warm lights, retain realistic deep shade and soft cool sky light. Preserve wide composition for text overlay.

Output: `exec-49a7c8fc-2386-462e-9f21-f178cf5d97da.png`.

#### faunapoolen/editorial/pool-care-leaves.webp

Keep the exact black skimming net collecting five fallen leaves, its pole entering from the lower right, water and stone edging. The net/leaf/water intersection is the focus with gentle depth into distant reflected water and nearest pole. More directional available daylight with bright small water highlights and naturally deeper shaded water; no new objects or people.

Output: `exec-1cbe39bd-0ccc-49c8-b0c9-7d5119c0e5bd.png`.

#### blog/blog-post-the-difference-between-natural-pool-and-traditional-pool.webp

Keep this exact real natural pool, stone formations, waterfall and tropical planting. Only a restrained photographic colour/contrast/focus edit, preserving all physical details. Remove harsh yellow-green oversaturation and crunchy texture; natural neutral stones and water, soft distant vegetation. No people or scene redesign.

Output: `exec-67c8fdc8-f90e-4d0e-9e3f-9bd9ccddbd49.png`.

#### blog/blog-post-5-problems-with-a-natural-pool.webp

Keep the exact downward viewpoint, two shoes, jeans, hose, pump, cables, stone edge and fish pond. Equipment is useful subject matter: keep its configuration readable and unchanged. Restrain the orange/green cast, create natural tonal depth without losing the pump or fish. Subtle distance-based softness only.

Output: `exec-598eb2d8-ebce-4b2a-8454-e19a915eecb8.png`.

#### blog/Blog-Golf-Header-Image.webp

Keep this exact golf-course landscape, green, flag, stream and house. Remove the overly golden commercial colour cast; a casually observed natural daytime photograph, with varied sun and shade and restrained greens. Landscape depth is broad: only mild foreground flower softness and distant optical falloff, no toy miniature effect.

Output: `exec-63f0e36a-05c4-48d9-9ab0-f6f602e03608.png`.

#### koi-ponds/pool-pond-hero.webp

Preserve this EXACT construction-state photograph: excavator with CASE lettering, unfinished pool basin, gravel, boulders and surrounding paving. Do not complete the pool or move equipment. Remove the existing artificial dark blue gradient across the lower half and restore plausible naturally lit construction detail there. Natural documentary daylight, modest contrast, deep shade where physically present. Minimal depth softening in far background only, maintain legibility of the construction. Preserve any existing markings exactly.

Output: `exec-ad704be1-60e1-47c5-8e89-efaf532860ec.png`.

#### blog/sports-stars-natural-ponds.webp

Preserve the exact existing cascade, rocks, garden paths, bridge and brick house. No people. Focus on the middle cascades, keep the house and planting recognizable with gentle falloff only. Restrain saturation and harsh texture, use true natural light and shade. No scene redesign; this is an existing example, not a new installation.

Output: `exec-8068cd18-72e4-40b0-941c-529d472c0af8.png`.

#### blog/blog-post-water-storage-solutions.webp

Keep the same woman, identity, outfit, apron, hose, hands, water spray and vegetable garden. This is a candid gardening task, not a posed portrait. Preserve her exact gesture and mood. Subtler yellow-green tones, more believable shadow separation, focus on woman and nozzle with background plants gently softened. Preserve realistic spray and hose continuity.

Output: `exec-f9269617-d5ee-4876-8012-6dd214ae40b9.png`.

#### blog/blog-post-creating-harmony.webp

Preserve this exact family scene: little girl touching the pond, two adults on chairs, logs, plants and lily pads, and their positions and identities. Keep every face and hand anatomically unchanged. IMPORTANT: retain the existing Aquascape logo and copyright mark in the bottom left exactly and legibly; do not remove or replace attribution. Apply only restrained natural colour/tonal/depth treatment. Family and pond are meaningful subject, far foliage gently softer; no strong blur, no new people or scene changes.

Output: `exec-786b7a90-47bc-4b54-804a-3b875aedd485.png`.

#### blog/small-features-for-small-spaces.webp

Keep the exact fire-and-water bowl feature, its spout, flame, stone setting and surrounding plants. No people. Preserve the real product design and water flow. Soften the oversaturated green and yellow look into natural tones, warmer highlights from actual flame, deeper shade, focus on bowl and water with garden only gently softened. No redesign of product or garden.

Output: `exec-f66ae770-b2e0-4e29-a14d-4312ce992935.png`.

#### blog/blog-post-how-to-manage-algie.jpg

Preserve this macro-like underwater view of algae-covered rocks and small aquatic growth. Algae is the article's subject: do not clean it away or change the ecosystem. Give natural subdued green, readable but softly resolved plant detail, meaningful focus on middle foreground algae and gentle distance falloff into darker water. No cyan neon tint, no glowing plants or sharpened texture.

Output: `exec-4d6bbb0b-34e5-4733-a3d1-b3a37b3983b4.png`.

#### blog/blog-post-how-water-is-filtered.webp

Preserve the same little waterfall, rocks, reeds, surrounding planting and warm practical underwater light. Remove the source's excessive blue-purple cast and crunchy texture, yielding natural dusk colour with subtle warm localized illumination and deeper shadows. Main waterfall focus, mild softness behind it. Do not make water glow or alter feature geometry.

Output: `exec-6c416025-c032-4fc9-aa6e-0d481c3b2fbd.png`.

#### blog/blog-post-why-you-should-have-a-natural-pool.webp

Keep this exact swimming pool with shallow gravel edge, natural boulders, open deeper water and small waterfall. Natural daylight, restrained colour and real reflections, more depth between sunlit stone and shaded water; retain plausible visible shallows. Mild far-background and near-edge softness only. No added people, features or architectural changes.

Output: `exec-ec94978a-a275-4310-a827-570a19faac8b.png`.

#### blog/18.webp

Keep the same golfer, identity, full follow-through pose, two arms and hands, club, clothing, shoes, golf course and wooded hillside. Preserve the exact moment and equipment. Apply natural restrained light/colour, focus on golfer, gently soften distant hillside without losing its shape. No dramatic sports advertising treatment or invented motion blur.

Output: `exec-149695a4-440c-4c98-8422-b1bcd543c40d.png`.

#### blog/19.webp

Wide golf-course landscape with pond and hills. Preserve terrain, pond shoreline, sky and course features. Broad landscape keeps substantial depth of field, only subtle distance softness; absolutely no miniature/tilt-shift band of blur. Natural muted greens and honest sun/shade.

Output: `exec-af538395-56c8-4eee-8660-138888558e4a.png`.

#### dirty-pool.webp

This educational image shows a DIRTY green conventional pool with debris, ropes, hoses and basketball hoop/court. Preserve all these conditions exactly; do not clean the water or beautify the setting. Only make photographic light, colour and modest optical separation natural. Keep useful documentary detail.

Output: `exec-279aa6c7-45d4-42b1-b2c6-a95cb3667e7a.png`.

#### plunge/aquascape-plunge1.jpg

Portrait photograph of a small rocky waterfall, plants and water lily. Preserve stones, cascade, planting, framing and all source attribution/copyright watermark exactly as is. Focus on waterfall and near pool; gently soften distant plants without erasing the setting.

Output: `exec-134f1174-202a-4eae-bef1-483ffe6bb7e5.png`.

#### swim/aquascape-swim3.jpg

Small garden swimming pond surrounded by stone, fence, chairs and garden. Preserve precise pond outline, stone placement, fence, chairs and all existing features. Treat as honest garden photograph; natural shadows and gentle far-background softness only, maintain useful detail and water texture.

Output: `exec-bd465851-6a08-4413-b14a-82d31891930b.png`.

#### swim/aquascape-swim2.webp

Exactly preserve the original family of five by their pond: two seated adults, toddler and two girls at water edge. Preserve faces, clothes, pose and relative positions, incidental unposed gestures. Preserve Aquascape attribution watermark exactly. Natural warm family moment, relaxed light/shadow; gentle optical depth with all family figures readable, no extra people or limbs.

Output: `exec-871fccfa-a284-4a2c-b809-a1d5b8d98105.png`.

#### waterfront/aquascape-waterfront4.jpg

Wide natural swimming pond with large stone/beach edge, palms, bench and garden. Preserve all geometry, materials, plants and objects; don't invent swimmers. Moderate daylight contrast and softened distant garden, keep landscape's naturally broad depth of field and readable ripples.

Output: `exec-9a72e8b2-fd38-49fe-a1fa-ce10edc4b0fd.png`.

#### blog/aquabasin-pump-fountain.webp

Dusk photograph of two bowl fountains with warm spill lighting among stone and plants. Preserve both bowls' shapes, heights, placements, flowing water and actual installed lights. Reduce exaggerated purple-blue saturation to plausible dusk colour, deeper shade, believable warm light. Gentle background optical softness. Do not add sun, flames, people or equipment.

Output: `exec-df8c8ab0-ae73-4081-8019-38a3f68274d5.png`.

## Public page refinement — 3 October 2026

Created with the built-in Imagegen tool. Images were inspected for plausible water, reflections, garden scale and fish anatomy. The faceless team bust is a temporary placeholder, not a likeness. WebP encoding uses quality 85. Original generated PNGs remain in the Codex generated-images folder. The pool-conversion replacement retains its public URL; other assets are new.

### pricing

Workspace asset: `public/assets/images/faunapoolen/editorial/pricing-garden.webp`.

On 3 October 2026, replaced with the owner-supplied `ChatGPT Image Sep 30, 2026, 09_26_46 PM-3.png`: water droplets, a natural stone edge and warm evening reflections. Converted at its original 1672 × 941 resolution to WebP (quality 90), without cropping or visual edits. The pricing hero has no bottom fade and uses the shared Aquascape certification strip below it. This is concept imagery, not a completed-project photograph.

Original generation prompt (superseded image):

> Use case: photorealistic-natural. Create a wide landscape 1536x1024 editorial photograph for a Swedish nature-pool pricing page. A believable medium-sized natural swimming pool in an ordinary well-kept Scandinavian garden, irregular local stone coping, shallow stone steps at the left, clear naturally dark green water with realistic ripples, timber terrace and soft planting beyond. An inviting attainable garden, not luxury architecture. No people. Composition: pool and materials across the lower two thirds, garden beyond, room for centred headline overlay. Photograph fills the entire image with consistent natural exposure to every edge: NO baked-in fade, gradient, vignette, text, labels, logos, borders or watermark. Directional available afternoon light, restrained colour, deeper natural shadow with some detail lost, occasional bright highlights, gentle optical depth of field but all garden structure recognisable. Candid believable photography, not a 3D rendering. No HDR, lifted shadows, crunchy textures, oversharpening, glowing water, artificial grain or cinematic grading.

### conversion

Workspace asset: `public/assets/images/koi-ponds/pool-pond-hero.webp`.

Prompt:

> Use case: photorealistic-natural. Create a wide landscape 1536x1024 editorial photograph for an article 'Can your existing pool become a nature pool?'. A real-feeling older rectangular swimming pool set into a modest Scandinavian garden: straight existing concrete coping, gently weathered pale paving, clear subdued blue-green water, simple ladder at the far end, established shrubs and a small timber house in the background. Shows a plausible existing pool to assess, not a completed conversion, not a before-after montage. No people. Perspective from a corner at standing eye level, water occupying most of the foreground and centre, garden recognisable beyond. Natural directional daylight, deeper shade, restrained colours, slight optical softness with clear water texture. Absolutely NO gradient or fade anywhere in the pixels, NO vignette, no text, watermark, logos or borders. Full photographic detail extends to all four edges. No HDR, tone mapping, oversharpening, artificial grain, cinematic colour grade or glossy luxury staging.

### koi

Workspace asset: `public/assets/images/faunapoolen/editorial/waterscape-koi-detail.webp`.

Prompt:

> Use case: photorealistic-natural. Landscape 1536x1024 candid editorial garden photograph for a Swedish water-garden website. No people. Available directional daylight, restrained natural colour, deeper natural shade, plausible reflections and water texture, gentle optical depth but recognisable planting, ordinary cared-for garden with incidental weathering. No HDR, tone mapping, lifted shadows everywhere, glossy luxury styling, oversharpening, grain, cinematic grade. No words, logo, watermark, borders, vignette or baked-in fade. Subject: three believable koi fish just below the clear green surface of a modest garden pond, seen obliquely from its stone edge, with irregular stonework and a few marginal plants. Each fish has plausible anatomy with head and paired fins and a single tail. Reflections partially obscure the fish naturally. Pond dominates composition; lush but ordinary garden beyond. Inviting, intimate and calm.

### stream

Workspace asset: `public/assets/images/faunapoolen/editorial/waterscape-stream.webp`.

Prompt:

> Use case: photorealistic-natural. Landscape 1536x1024 candid editorial garden photograph for a Swedish water-garden website. No people. Available directional daylight, restrained natural colour, deeper natural shade, plausible reflections and water texture, gentle optical depth but recognisable planting, ordinary cared-for garden with incidental weathering. No HDR, tone mapping, lifted shadows everywhere, glossy luxury styling, oversharpening, grain, cinematic grade. No words, logo, watermark, borders, vignette or baked-in fade. Subject: a small recirculating stream winding through a leafy Scandinavian garden, clear water spilling over two low natural rock steps into a shallow pool. Small-scale believable flow, pebbles, ferns and irregular perennials. Eye level slightly above water from one side. Emphasise moving water without exaggerated foam or silky long exposure. No swimming pool.

### reflecting

Workspace asset: `public/assets/images/faunapoolen/editorial/waterscape-reflecting.webp`.

Prompt:

> Use case: photorealistic-natural. Landscape 1536x1024 candid editorial garden photograph for a Swedish water-garden website. No people. Available directional daylight, restrained natural colour, deeper natural shade, plausible reflections and water texture, gentle optical depth but recognisable planting, ordinary cared-for garden with incidental weathering. No HDR, tone mapping, lifted shadows everywhere, glossy luxury styling, oversharpening, grain, cinematic grade. No words, logo, watermark, borders, vignette or baked-in fade. Subject: a shallow still rectangular reflecting pond edged with naturally weathered stone beside a modest Scandinavian terrace. Still water reflecting a small birch and sky, a timber chair off to one side and relaxed grasses. A restrained architectural pond you look at rather than swim in. Clean geometry softened by irregular planting, no luxury mansion.

### portrait-placeholder

Workspace asset: `public/assets/images/faunapoolen/editorial/team-placeholder.webp`.

Prompt:

> Create a square 1024x1024 raster image to serve as a temporary team portrait placeholder on a refined Scandinavian garden website. One simple generic anonymous head-and-shoulders silhouette sculpted in matte pale warm-grey clay, with absolutely no facial features, no hair detail and no resemblance to a real person. Soft muted grey-green plain backdrop and gentle available side light. Centred balanced head and shoulders crop with generous room, understated and unmistakably a placeholder. No text, letters, initials, symbols, logos, border or watermark.

## 3 October 2026: architectural package illustrations

Owner requested the homepage's architectural look for the approved buying-experience design.
Reference: `public/assets/images/faunapoolen/editorial/pool-design-concept.webp`.
Three independent 1536×1024 generations, inspected for complete pool edges, coherent overhead
geometry and separation between water, planting and decks. They are conceptual compositions,
not scaled plans or evidence of installed projects. The comparison includes a shared caption.
Originals remain in the Codex generated-image directory; workspace copies use WebP quality 88.

Shared prompt (each subject below substituted independently):

> Use case: stylized-concept. Create ONE new landscape 1536x1024 architectural concept illustration for a Faunapoolen pool-package comparison. Input image is a STYLE REFERENCE only. Match its overhead orthographic architectural drawing fading naturally from precise fine white blueprint lines on the left into rendered water, timber, natural stone and planting on the right. Deep dark blue-green background, restrained green plants and natural turquoise water, precise delicate drafting linework. Subject: [subject]. Frame the entire separate installation from directly overhead, generous dark margin on all four sides. Uniform visual style and camera across the set, no perspective or horizon. This is a conceptual garden composition, not an exact construction plan. No people, text, numbers, labels, dimensions, logos, decorative captions or watermark. Do not reproduce the reference pool's exact geometry; draw the described package. No photoreal landscape photograph. Water and garden become realistic only on the right half, maintaining the architectural study character.

- `public/assets/images/faunapoolen/editorial/package-glade.webp`: compact nature plunge pool for short daily dips, about 17.5 m² swimming area, small ordinary garden, compact stone steps, modest timber sitting edge, aquatic plants and a small BioFalls return, no big waterfall.
- `public/assets/images/faunapoolen/editorial/package-summer.webp`: medium family swimming pool about 24 m² and 1.5 m deep, stone edges, underwater light positions, distinct planted wetland filtration zone, separate intake and simple timber deck, no large waterfall.
- `public/assets/images/faunapoolen/editorial/package-horizon.webp`: generous 100 m² natural pool, boulders, low waterfall, abundant planting, underwater lighting, open swimming area and restrained timber seating edge.

## 3 October 2026: distinct transparent package compositions

This revision replaces the earlier blue-background package artwork. The owner requested three visibly different sizes and designs, crisp photographic cutouts overlaid with architectural drawing, real transparency and no fades. The owner also removed visible explanatory illustration captions.

Generated with the built-in Imagegen tool, transparent_background enabled. Saved as RGBA WebP at quality 90, preserving generated alpha. Final assets:

- `public/assets/images/faunapoolen/editorial/package-glade.webp`
- `public/assets/images/faunapoolen/editorial/package-summer.webp`
- `public/assets/images/faunapoolen/editorial/package-horizon.webp`

Shared exact prompt:

> Use case: stylized-concept. One landscape 1536x1024 transparent-background architectural collage for a nature-pool package comparison on a very dark navy website. Not a photograph of a whole garden: an isolated architect's drawing combining sharply cut-out photographic material details and precise warm-white drafting lines. Oblique overhead architectural view, approximately 65 degrees looking down, consistent technical perspective. Photographic water, stone, timber and selected plants have crisp real cutout contours; fine architectural pencil/drafting strokes continue ON TOP OF the photographic portions and extend OUT beyond their edges into the transparent negative space. Include construction outlines, contour lines, step outlines, and lightly sketched planting around and over the real surfaces. The photographic and sketched parts interlock with HARD EDGES, not a left-to-right transition. No fades, no gradients, no feathering, no vignette, no dark rectangle, no background fill, no ground slab, no cast shadow on a backdrop, no paper, no frame. Actual alpha transparency around the entire irregular silhouette and between independent linework. Fine white lines must be legible when placed on dark blue-green. Natural restrained water and material colours, clear readable architecture. No text, numbers, letters, measurements, logos or people. No lounge chairs. Keep all drafting lines and plants within the image with clean margins. This is a conceptual garden design, not an exact engineering plan.

### glade

> SMALLEST OPTION: a genuinely tiny compact round plunge pool, roughly 4.7 metres across, about 17.5 square metres of water. One simple circular stone rim, three compact entry steps cut into one side, ONE small timber standing platform attached tangentially, a modest cluster of reeds behind one edge, discreet BioFalls return with no visible waterfall. Minimal garden perimeter, a few natural rocks. No extensive landscaping, no furniture, no big deck. Show the compact installation at only 55% of the canvas width and 60% height, centred in generous TRANSPARENT empty space, conveying the small footprint. Distinct unmistakable circular geometry.

### summer

> MEDIUM OPTION: an elongated straight-sided swimming pool with rounded ends, about 24 square metres of swimming water and 1.5m deep. Shape is long and narrow, diagonally oriented from lower left to upper right. Natural stone coping with broad entry steps at the near short end, 3 subtle underwater lights and visible small water-jet outlets. A clearly separate narrow rectangular planted wetland filter runs alongside the long right edge, with a narrow stone bridge between zones. One short timber landing on the opposite side with a simple built-in timber bench, no chairs. Moderate planting with reeds, grasses and small shrubs. No waterfall. Occupy about 76% of canvas width and 75% height, including drafting details, showing visibly more construction and garden detail than a simple round plunge pool.

### horizon

> LARGEST OPTION: a sprawling asymmetrical natural swimming lagoon, about 100 square metres of swimming water, a long open swimming bay and a second broad curved cove. A substantial natural boulder WATERFALL at the rear-right spills visibly down TWO low rock ledges into the pool, with convincing falling white water. Extensive layered planted margins, several large boulders, a separate broad planted filtration zone, a stone terrace following the near-left bank, wide stone entry steps, stepping-stones crossing a shallow margin, integrated underwater light positions. An irregular timber walkway curves around one cove, NO lounge chairs. Varied rich garden detail but preserve a large uncluttered open water area. Occupy 91% of canvas width and 85% of height, leaving transparent margin around all architectural lines. A very different sprawling irregular silhouette from a circular plunge or narrow lap pool.

## 3 October 2026: organic architectural package drawings

Replaced all three package assets with organic stone-edged designs, stronger architectural
linework and reduced photographic detail. Built-in Imagegen edits with transparent_background
true, converted to WebP quality 90 while preserving alpha. No visible illustration captions.

Final workspace assets:

- `public/assets/images/faunapoolen/editorial/package-glade.webp`
- `public/assets/images/faunapoolen/editorial/package-summer.webp`
- `public/assets/images/faunapoolen/editorial/package-horizon.webp`

First edit prompt:

> Use case: style-transfer. Edit the supplied pool illustration into a predominantly ARCHITECTURAL LANDSCAPE DRAWING with actual alpha transparency. Landscape 1536x1024. Retain the oblique overhead viewpoint and package scale, but radically reduce photographic detail. Approximately 80% of the entire subject must be precise warm-white and pale grey architectural ink linework with open transparent spaces, 20% isolated crisp material fragments of muted turquoise water and natural stone. Draw clearly visible double contour lines, closely spaced contour curves IN the water, crosshatched stones, sectional step outlines, loose hand-drawn reeds, diagrammatic tree/plant symbols, light construction extensions around and ON TOP OF the coloured details. All parts of the design must visibly be DRAWN, not a detailed 3D miniature with faint outlines. Architectural marks should be strong enough to read when image is only 350px wide on a dark navy website. Natural ORGANIC irregular shorelines, scattered weathered boulders of varying sizes, loose wild planting. No perfect circle, capsule shape, rectangular basin, symmetric rim or clipped shrubs. No photoreal foliage, realistic rippling water, glowing lights or detailed surface rendering. Small hard-edged photographic stone/water fragments can interlock with drawings; NO fades or gradual transitions. No background of any colour, paper, ground slab, vignette, glow, cast shadow, text, labels, dimension numbers, people or furniture. Real transparency around the irregular silhouette and between linework. Keep all marks within frame and retain generous transparent margins.

### glade

> SMALLEST design: compact asymmetrical pebble-shaped woodland dipping pond. A few irregular boulders loosely mark its water edge, three rough stone entry slabs on one side, a small reed clump behind it. No circular masonry rim, no deck. Minimal but elegant: lots of bare architectural contour linework in the water, sketchy plant silhouettes and drawn rocks with only two small coloured water/stone patches. Occupy only 58% of canvas width and 60% height; clearly smallest and simplest.

### summer

> MEDIUM design: elongated gently meandering natural swimming pond, irregular curved banks tapering at one end, diagonal lower-left to upper-right. Loose stepping stones lead into water; a connected irregular shallow reed bed to the right separated by a few large rocks, small timber landing on the left. No straight retaining walls, geometric planter or uniform coping. Moderate varied planting, no waterfall. Draw water depth contours and wetland planting with strong white linework and hatching. Only a few crisp patches of pale water and stone material. Occupy 78% width, 78% height. More detail and larger than small dipping pond.

### horizon

> LARGEST design: sprawling asymmetrical swimming lagoon with a wide bay, a shallow organic planted cove, scattered boulders, large wild reed beds, irregular stone path and a substantial boulder waterfall in rear-right spilling over two rock shelves. Show falling water as precise white ink strokes. Many varied drawn details and landscape contour lines, larger rocks and richer planting symbols, extensive architectural linework visible OVER water and stones. Maintain open swimming water. Only sparse crisp turquoise and warm stone fragments. Occupy 90% width and 85% height. Clearly the biggest and most elaborate natural landscape, no manicured planted beds, no symmetrical masonry.

Final clarity edit applied to each generated drawing:

> Edit this architectural pond drawing. Keep the organic pool shape, natural stones, plants, scale, viewpoint and waterfall if present. Make the ARCHITECTURAL CONSTRUCTION LINES much clearer and bolder: primary drafting strokes approximately 5-6 pixels wide at 1536px canvas resolution, warm-white and fully opaque, secondary strokes 3px. Add unmistakable clean technical construction extensions outside the pool: long offset outline curves, straight projection lines with deliberate cross-tick endpoints, shore contour guides and projected step edges. Lines should visibly cross over the materials as well as extend beyond them into transparent space. Fewer, better spaced water contour lines, with clear white strokes. Must read unmistakably as an architect's drawing in a SMALL 350px-wide website card, not a miniature photographic scene. Reduce fine photorealistic texture and foliage detail further, use crosshatching and hand-drawn plant symbols. Very important: background must be ACTUAL ALPHA TRANSPARENCY with NO glow, NO haze, NO vignette, NO gradient, NO faded colour cloud outside object. Remove any existing halo entirely. Only opaque crisp drawing strokes and sharply edged sparse material patches, clear empty transparent spaces between them. Keep all outer construction lines fully inside frame with comfortable margin. No labels, letters, numbers, people, furniture or logos. Landscape 1536x1024.

## 3 October 2026: pure architectural plans

Owner replaced the photographic collage direction with fine monochrome architectural sketches,
using the left third of `pool-design-concept.webp` as the reference. Generated using the built-in
Imagegen tool with transparent_background true; alpha preserved in quality 93 WebP copies.
Shared package presentation on home, Nature Pools and pricing uses the same three assets:

- `public/assets/images/faunapoolen/editorial/package-glade.webp`
- `public/assets/images/faunapoolen/editorial/package-summer.webp`
- `public/assets/images/faunapoolen/editorial/package-horizon.webp`

Exact shared prompt:

> Create ONE landscape 1536x1024 PURE ARCHITECTURAL LANDSCAPE PLAN DRAWING on genuine alpha transparency. The supplied image is ONLY a style reference: copy the delicate technical drafting style of its LEFT THIRD, completely ignore its photographic right side. Directly overhead orthographic plan view, NOT isometric or perspective. Entire design consists solely of thin pale warm-grey and white pencil/technical pen strokes; NO photography, NO water colour, NO solid material fills, NO rendered textures, NO 3D shading, NO colour. Crisp restrained line weights: primary outlines about 1.5-2px at full1536 width, fine secondary lines ~1px. Readable but never thick/bold. Match a professional landscape architect's early planting and pond plan: loose natural irregular ROCK edges, independently drawn stones, rough stone entry slabs, delicate circular botanical plan symbols, fine hatching in select rocks, spare water contours, restrained construction guides extending slightly beyond objects. No giant bounding cage, no excessive sketching, no decorative curved bands, no sleek designed coping. Pool margin looks shaped by natural stones in an ordinary garden, not a perfectly manufactured curving swimming pool. Transparent empty space everywhere between drawing strokes, including entire water surface. No background fill or vignette or glow or halo or paper. No numbers, lettering, captions, labels, people, chairs or logos. Full drawing centred with generous transparent margin. Three sizes will share this same style but differ in layout and detail.

### glade

> Smallest compact irregular rock-edged dipping pond, approximately17.5m², with three entry slabs at one end, a few reeds and 5-8 scattered large stones. Asymmetrical polygonal natural shoreline, no perfect circle. Simple modest composition occupying65% width and65%height.

### summer

> Medium family swimming pond about24m², elongated irregular outline with rough natural stones, short straight timber landing at one side, small connected shallow wetland planted area opposite, a loose stepping-stone path. More garden detail but ample transparent open swimming zone. No waterfall. Occupy80%width75%height.

### horizon

> Largest100m² swimming lagoon, broad asymmetrical shape with multiple irregular bays, large boulder waterfall drawn from above at back right, extensive reed-bed filtration shallows, planting clusters and rough stone path with stepping stones. Richer but restrained architectural planting plan, no perfect curved masonry edges. Wide open swimming space. Occupy90%width85%height.

## 3 October 2026: replacement with original vector plans

The owner rejected the dense white raster sketches and requested entirely new designs.
Fresh Imagegen drafts also failed the desired balance and small-size contrast. Those raster
files were replaced in the package comparison. That version used original,
hand-authored SVG architectural diagrams, drawn from scratch with no image tracing:

- `public/assets/images/faunapoolen/editorial/package-glade.svg`
- `public/assets/images/faunapoolen/editorial/package-summer.svg`
- `public/assets/images/faunapoolen/editorial/package-horizon.svg`

All three share a 600 × 400 drawing coordinate system, fine muted grey line weights and a
transparent open water area. The compact basin, longer family pool and broad lagoon use
balanced geometry, increasing scope, entry steps, stones, sparse planting and construction
guides. The largest includes a cascade in plan view. Consistent native vector linework replaces
the raster experiments; no photograph, solid shading, dense white foliage, halo or fade is used.

## 3 October 2026: owner-supplied package plans

The package comparison uses the owner's revised PNG plans at 1448 × 1086 resolution.
Their dark teal backgrounds were subsequently removed with built-in imagegen so the site's
own background shows through. The source mapping is:

- `small-new.png` → `public/assets/images/faunapoolen/editorial/package-glade.png` (Daily dips).
- `medium-new.png` → `public/assets/images/faunapoolen/editorial/package-summer.png` (Swim together).
- `large-new.png` → `public/assets/images/faunapoolen/editorial/package-horizon.png` (More room).

The shared pricing section displays the complete images with transparent backgrounds.
These replace the SVG diagrams above and remain concept illustrations rather than completed projects.

### Background removal

Built-in imagegen edited each plan independently with `transparent_background: true`.
The prompt for each was:

> Use case: background-extraction. Input image is the edit target, an approved architectural pool plan for a website. Remove ONLY the flat dark teal background and make that backdrop genuinely transparent with alpha, including empty spaces around the fine drafting lines. Keep the entire original pool design, its exact geometry, framing, scale, water colours and water opacity, wood deck, stones, planting, furniture and delicate white/grey architectural construction lines unchanged. Preserve the original image composition and full drawing; no cropping or redesign. No new shapes, no recolouring, no glow or dark rectangular backdrop. Fine antialiased edges without a coloured matte or halo. Output one transparent PNG.

## 16 October 2026: filtration cutaway review replacement

The owner authorised a local replacement of the specific cutaway criticised in Ben's WhatsApp
feedback, retaining its architectural style for a later review with Ben. Only
`public/assets/images/faunapoolen/editorial/pool-filtration-architecture.webp` was replaced.
Other architectural illustrations are unchanged. The stable image URL and 1536 × 1024 dimensions
are retained, with genuine alpha transparency in a quality-90 WebP export.

Created with built-in Imagegen using the previous cutaway and
`docs/reference-images/blueprint-medium-approved.png` as visual references. Two further Imagegen
edits clarified the pipe route and repaired a visible gap. The final source is
`exec-a6b8bad3-5772-4777-b045-cd60b461ef84.png` in the task's generated-image directory.

The concept follows the intake/pump, bottom-fed wetland distribution space, filter media,
maintenance access and gravity-return sequence described in
[Aquascape's wetland instructions](https://www.aquascapeinc.com/instructions/wetland-system).
This remains an illustrative review candidate, not a verified equipment layout or construction
drawing. Ben must identify his original objection and review this replacement before technical
acceptance. No production publication is authorised by this trial.

### Initial generation prompt

> Use case: style-transfer.
> Create a replacement for the first attached image, a natural swimming pond FILTRATION CUTAWAY for Faunapoolen. Image 1 is the EDIT TARGET and composition/style reference: keep its three-quarter axonometric view, landscape 3:2 framing, open swimming water, natural boulders, planted filter, delicate white architectural linework transitioning into realistic materials. Image 2 is an additional STYLE reference only for fine luminous drafting lines, restrained palette and transparent isolated presentation. Do not adopt its overhead camera.

The old cutaway's plumbing and filter are ambiguous. REDRAW the engineering arrangement into a coherent illustrative Aquascape-style wetland system. This is a conceptual customer illustration, not a construction drawing or product specification. Depict the complete circulation route simply, with realistically connected parts:

1. At the left end of the swimming pond, a small surface intake bay visibly open to the pond at water level. Show a rock-topped intake chamber with open modular storage space beneath.
2. On the dry bank beside this intake, a small discreet external circulation pump in a service recess with accessible cover shown lifted. Short suction pipe from intake chamber to pump. No pump sitting in the planted filter.
3. A single continuous pressure pipe from pump runs along the outer bank, exposed by the front cutaway, then enters the BOTTOM of the planted wetland filter on the right. It must visibly connect to a low horizontal perforated distribution chamber beneath open lattice storage modules. The pipe must NOT bypass the media and feed the waterfall directly or end blindly.
4. Wetland filter: liner-lined excavated basin, bottom sediment/distribution chamber, open lattice modules directly above, graded gravel media above that, rooted aquatic plants on top. Make the bottom distribution void recognisable rather than just a solid pile of gravel. Show a vertical cleanout access shaft connected to the bottom chamber, terminating in a capped accessible opening at the BACK OUTER EDGE of the filter. This is a cleanout shaft, not the pump.
5. Water flows upwards through the filter and collects at the planted upper level, slightly higher than the pond. A short natural stone spillway visibly returns that filtered water into the swimming pond by gravity. Convey flow through physical layout and realistic water only, no arrows or text.
   Make front cross-sections legible at website size. The liner follows the pool and filter excavations continuously. Exposed cut faces indicate a drawing slice, not glass walls or a raised concrete swimming tank. Use natural boulder edges and an ordinary garden scale. Simplify secondary landscaping to keep the connected intake, pump, wetland and return readable. Do not invent additional pipes, drains, pressure gauges, decorative machinery, multiple parallel circuits or disconnected equipment.

Keep fine soft-white, silver-grey and pale-cyan construction lines, contour lines and material hatching, with select areas rendered in realistic stone, subdued moss/olive plants and deep petrol/turquoise water. White wireframe at the left transitions to detailed rendered materials on the right. No glowing water, heavy outlines, excessive white line density, cartoon symbols or photographic blur. Keep all objects and drafting lines inside generous margins. No people, letters, numbers, dimensions, captions, logos or watermark.

Output one 1536 x 1024 landscape image. GENUINE ALPHA TRANSPARENCY outside the irregular illustration and between guide lines. No dark rectangle, opaque ground backdrop, gradients, haze, checkerboard drawn into pixels, shadow plane or vignette. The actual website will provide its dark background. Preserve crisp antialiased white linework and all rendered material interiors.

### Pipe-route refinement prompt

> Edit the attached generated filtration illustration. Preserve its beautiful three-quarter architectural cutaway, composition, water, boulders, plants, fine white wireframe and 1536x1024 framing. Two targeted corrections only:

1. CONNECTED PLUMBING: remove the long exposed pipe running above ground across the BACK bank entirely. Instead show the external pump's discharge pipe descending beside its service recess, running around the outside left bank and along the FRONT of the pool in the cutaway, then joining the existing bottom-left inlet of the perforated horizontal distribution chamber under the planted filter. This must be ONE visibly continuous pressure pipe from the pump outlet to the filter distribution chamber. Reveal it with narrow architectural cutaway strips where needed; do not hide a disconnected junction behind a boulder. Keep the pump suction connected to the intake bay. Keep the filter's capped vertical maintenance shaft and the spillway returning into the pond. No other pipe routes, no blind pipe ends, no pipe feeding straight to the top of the gravel or directly to the waterfall. Do not change the pump location or invent extra pumps.
2. BACKGROUND: eliminate all coloured soft haze, green/grey halo and backdrop remnants around the entire silhouette and drafting lines. True transparent negative space, clean crisp antialiased edges, opaque natural material interiors and fine pale lines. No shadow plane, glow, vignette or coloured matte. Keep the water itself translucent-looking within the pond but not the rock/material surfaces.
   No text, arrows, numbers, labels, logos or other additions. This is a conceptual illustration for later technical review.

### Final connection repair prompt

> Precise small repair to this existing illustration. Keep EVERYTHING else unchanged: framing, transparent alpha, all garden materials, plants, water, pump, filter, pipe route, drawing lines and colours. Repair the visible BREAK IN THE PRESSURE PIPE in the LEFT-FRONT wall: after the tall vertical pipe bends to the right at the lower left, there is a short missing segment before the long diagonal foreground pipe resumes. JOIN these two exposed ends with a continuous dark pipe of identical diameter, same diagonal alignment and matching shading. It must be one unbroken pipe from the left vertical elbow all the way along the foreground into the right-hand perforated distribution pipe. Draw this small pipe segment in front of the pale wireframe wall so the connection is visible; no white wall overlay may cover it. No other changes. Maintain genuine background transparency, do not add background, haze, labels or arrows.

## 16 October 2026: quiet winter pond

Replaced the winter-swimming scene with the owner-approved quiet winter garden pond, without
people. Built-in Imagegen used the previous photograph as the setting reference and
`docs/reference-images/candid-garden-approved.png` for photographic treatment. Final output:
`exec-ea31159d-cd2f-4891-9bcb-a767af48388e.png`. Exported at 1536 × 1024 as quality-90 WebP at
`public/assets/images/faunapoolen/editorial/waterscape-pause.webp`, preserving the existing URL.
Alt text describes the ice, snow-covered boulders and dormant planting in English, Swedish and
Danish. This is illustrative imagery, not a completed customer installation.

### Generation prompt

> Replace the people-centered winter bathing scene in the FIRST reference with a quiet winter garden pond photograph WITHOUT ANY PEOPLE. This is an approved new motif, not a portrait edit. Keep landscape 3:2 framing, 1536x1024, a believable modest Swedish garden, irregular natural boulders and snow-covered planting beside the pond, weathered timber and a glimpse of an ordinary red timber house in the distance. Recompose with the quiet pond as the subject, viewed at standing eye level from its bank. Thin natural ice across much of the pond, a small darker reflective area near the far edge, snow caps on irregular stones and tawny dormant stems; no running waterfall, no steam, no swimming hole, no people, cups or clothing. A softly visible weathered timber bench in the background may suggest a place to sit. Crisp peaceful winter morning, low available daylight with gentle directional light, deeper real shadows and believable snow highlights. FIRST reference supplies the winter garden setting only. SECOND reference supplies photographic treatment ONLY: natural depth, restrained colour, believable light and casual accomplished framing, do not copy its people, summer or house. Garden stays recognisable, subtle optical softness only, not smeared background. Appealing, cared for but not staged or luxurious. No HDR, no lifted shadows everywhere, no crunchy textures, oversharpening, enhanced local contrast, cinematic colour grading, artificial grain or glowing water. Natural reflections and physically plausible snow/ice. No text, logos or watermark. Opaque photographic background.

# 24 October 2026: ornamental waterscapes

Owner-requested replacement for the winter image in the homepage's Other waterscapes section. Generated with built-in Imagegen using `docs/reference-images/candid-garden-approved.png` as a style reference only. Illustrative garden scene, not a completed customer installation. Original: `docs/reference-images/waterscapes-garden-original.png`. Website exports preserve `public/assets/images/faunapoolen/editorial/waterscape-pause.webp` (1536 × 1024) and add `waterscape-pause-small.webp` (768 × 512), WebP quality 82 with metadata removed. Inspected for plausible water flow, natural reflections, garden scale and photographic treatment.

## Prompt

> Create a NEW photorealistic-natural editorial garden photograph for the 'Other waterscapes' section of Faunapoolen, a Swedish garden water-feature website. Landscape 3:2 composition, ideally 1536 x 1024. The supplied image is a PHOTOGRAPHIC STYLE REFERENCE ONLY: use its restrained natural colour, directional available light, deeper authentic shadows, believable highlights and gentle optical depth. Do not copy its people, swimming pool, deck or composition. Subject: several clearly legible ornamental waterscapes integrated into ONE believable, modest, cared-for Swedish back garden in late spring or summer. Show a narrow shallow winding stone-lined stream feeding a small irregular planted ornamental pond, with a low natural stone waterfall near the middle distance. A single discreet bubbling natural stone fountain on a gravel bed beside the stream adds another distinct water-feature type. Make the waterfall, stream and small pond the unmistakable focus, framed from a casual standing or slightly lowered viewpoint on the garden bank. The pond is only roughly two metres across, fringed with marginal plants and a few water lily leaves, emphatically not large or clear enough to read as a swimming pool. Stream water flows downhill coherently over weathered uneven stones; small realistic ripples, wet stones and subdued reflections. Natural irregular planting: sedges, ferns and soft grasses with a few small flowers, weathered limestone and granite, glimpses of lawn and softly recognisable shrubs or an apple tree. Appealing garden scale, informal and lived-in rather than a product showroom or resort. Keep all key water features within the central 80% so a modest crop remains useful. There is no text overlay, fill the image with the scene. No people, swimmers, bathing equipment, pools, broad expanses of water, snow, ice, winter vegetation, artificial architecture, collage, panels, labels, logos or watermark. Photographic treatment: a well-composed spontaneous phone photograph in gentle directional late-afternoon daylight, ordinary exposure with some shade losing detail and a few bright sun highlights. Restrained natural greens. Main water features and stone edges naturally resolved; background garden remains recognisable with only slight optical softness, closest foreground may soften modestly. No HDR, no tone mapping, no uniformly lifted shadows, no enhanced local contrast, no crunchy textures, oversharpening, cinematic grading, artificial grain, glowing turquoise water, heavy bokeh or glossy luxury-advertising finish. Natural hydraulics and plausible reflections. Opaque background.

# 24 October 2026: candid waterscapes revision

The owner rejected the initial ornamental waterscapes image for excessive saturation, sharpness and an artificial appearance. The revised photograph uses quieter colour, softer optical detail and a less arranged garden, with two adults conversing in the background. Water features remain the subject. Built-in Imagegen edit with the first generated image as the target and the repository's approved photograph as the style reference. This is illustrative imagery, not a completed installation.

Current original: `docs/reference-images/waterscapes-garden-candid-original.png`. Replaces both public `waterscape-pause.webp` (1536 × 1024) and `waterscape-pause-small.webp` (768 × 512), metadata-free WebP quality 82. The first attempt at `docs/reference-images/waterscapes-garden-original.png` is superseded and is retained only as generation history.

## Revision prompt

> Revise IMAGE 1, the waterscape photograph, following the photographic treatment of IMAGE 2, our approved style reference. The owner rejected IMAGE 1 as too obviously AI: too much saturation, sharpness and showroom arrangement. Make a decisive change to ordinary candid photography, not a subtle colour tweak. Maintain landscape 3:2. Keep the subject as a small ornamental garden pond with stream, small stone waterfall and discreet bubbling stone fountain, NOT a nature pool or swimming pool, no winter. You may loosen the composition and simplify planting to make this a real ordinary garden snapshot. CAMERA/EXPOSURE: a casually taken photograph from standing beside the stream by someone visiting friends, unforced imperfect framing, medium-wide view. Soft available late afternoon light filtered by thin cloud, no golden sun shafts and no brilliant rim-lit foliage. Real deeper shadows under shrubs, some gently washed-out distant highlights. Substantially reduce yellow-green saturation and local contrast from IMAGE 1. Ordinary muted greens, neutral grey weathered stones, dark reflective pond water. Detail should be softly resolved by a real lens, not digitally sharpened or full of microtexture. Keep the actual stream and waterfall recognisable and in focus, retain believable water ripples; mild optical softness only in the distant garden and near foreground, not smeared blur. GARDEN: less densely designed and less uniformly flowering, irregular groups of ordinary plants with grass between them, incidental slight unevenness but cared for, not shabby. No repeated decorative boulders marching along every bank. Show the stream, pond, low cascade and fountain as a modest part of an everyday garden rather than an exhibition installation. PEOPLE: add two fully clothed middle-aged adults small in the background, sitting on ordinary garden chairs near the house, absorbed in a relaxed conversation with each other. They are incidental, not the focus, not posing or looking into camera, natural scale and anatomy; subtle background optical softness. Do not copy the people or swimming motif from IMAGE 2. This is a real-feeling quiet lived-in garden moment, not glossy landscaping marketing. Avoid HDR, tone mapping, lifted shadows everywhere, enhanced local contrast, crunchy texture, oversharpening, artificial grain, cinematic colour grading, glowing water, artificial bloom and heavy bokeh. No text, logos or watermark. IMAGE 2 provides the visual calibration for natural colour, honest shadows and optical softness only.

## Design studio garden comparison

Built-in ImageGen generated the original photographs and transparent pool artwork. The four WebP exports live in `public/assets/images/faunapoolen/design/`. The same pool image is placed over each unaltered garden background in the editor.

**orchard.webp**

Photorealistic-natural, landscape format 3:2, candid Swedish garden photography. Match the approved reference's naturally weathered materials, restrained colour, realistic soft optical depth and single exposure. The reference is a style guide only. No people, no water, no pool, no words or graphics. View from a slightly raised terrace approximately 2.4 metres above ground, looking diagonally slightly downward over an open lawn. All lower two thirds of the picture are uninterrupted level softly mown grass, centre of lawn in soft open daylight from upper left. Keep a sense of life and place in the far third; no dominant distracting objects or bushes in the foreground. Real camera, healthy ordinary garden, no HDR, no cinematic grading. An intimate old Swedish orchard garden, fruit tree to left and right framing a view out to an old red timber farmhouse with white trim partly visible in upper right, meadow flowers at boundary.

**courtyard.webp**

Photorealistic-natural, landscape format 3:2, candid Swedish garden photography. Match the approved reference's naturally weathered materials, restrained colour, realistic soft optical depth and single exposure. The reference is a style guide only. No people, no water, no pool, no words or graphics. View from a slightly raised terrace approximately 2.4 metres above ground, looking diagonally slightly downward over an open lawn. All lower two thirds of the picture are uninterrupted level softly mown grass, centre of lawn in soft open daylight from upper left. Keep a sense of life and place in the far third; no dominant distracting objects or bushes in the foreground. Real camera, healthy ordinary garden, no HDR, no cinematic grading. Walled Danish town garden with a honey-grey brick garden wall, climbing roses and a small black timber outbuilding on the far left. Garden broad and airy, late spring.

**woodland.webp**

Photorealistic-natural, landscape format 3:2, candid Swedish garden photography. Match the approved reference's naturally weathered materials, restrained colour, realistic soft optical depth and single exposure. The reference is a style guide only. No people, no water, no pool, no words or graphics. View from a slightly raised terrace approximately 2.4 metres above ground, looking diagonally slightly downward over an open lawn. All lower two thirds of the picture are uninterrupted level softly mown grass, centre of lawn in soft open daylight from upper left. Keep a sense of life and place in the far third; no dominant distracting objects or bushes in the foreground. Real camera, healthy ordinary garden, no HDR, no cinematic grading. Woodland-edge garden with silver birch trunks, a mossy weathered granite outcrop and ferns along a deep green woodland boundary, rural Swedish summer cottage land. Open sunny lawn.

**pool.webp**

Photorealistic asset, wide landscape format, isolated entire organic natural swimming pond on genuinely transparent background. Single standalone reusable cutout, no surrounding garden, no rectangular ground plane. Low oblique eye level view from a raised terrace 2.4 metres above ground about 8 metres away, pitched 17 degrees down. Pond about seven metres across, long axis running left to right, wide flattened irregular oval, full open water for swimming, subtly inward-curved far bank. Restrained deep greenish slate water with soft nondescript foliage reflections, clear shallows, irregular submerged gravel at rim, a sparse low irregular mix of weathered granite boulders, sedges, tiny meadow flowers on a small section at the rear left. Rest of rim thin soil, fine pebbles, grass tufts that fade into transparent alpha, NO pedestal, NO cross-section, NO vertical raised soil wall, NO white outline. Pond is sunk flush into an unseen lawn. Photographed in diffuse open daylight from upper left, same believable texture and contrast as approved photography style reference. No people, graphics, text or background. Entire perimeter inside frame, keep margins small.

The final pool used a second ImageGen pass with the original pool and the approved photographic reference:

Edit the first image (isolated transparent natural pool cutout). Second image is the approved optical contrast reference only. Retain this exact pool including camera angle, wide 2:1 aspect ratio, approximate position of stones and plants, the shape and softly lit conditions. Refine ONLY the edge and water surface for compositing onto three garden lawns: replace conspicuous mirror reflections of specific tall tree crowns with restrained diffuse skylight broken up by overlapping small breeze-driven ripples and soft leaf-brown and olive sheens. A little natural sun on left stones. Add a thin uneven feather of short medium green lawn blades and small clover on the near rim, sparse varied tufts of grass at far rim, to interrupt its cookie-cutter silhouette. Remove homogeneous tan soil strips. No pedestal, floating ground, soil cross-section, detached shadow, white edge, scenery or ground plane. The result must read as a pool sunk flush in grass, viewed from about 2.4m terrace height. Entire isolated subject within frame, transparent outside contour, a little alpha breathing room at both sides. Photorealistic, same soft single exposure, non-HDR. Do not add people. Maintain 2:1 asset ratio.

### Interactive garden objects

ImageGen produced the standalone transparent assets `design/fountain.webp` and `design/planting.webp` using the approved photographic reference. Both are cropped to their alpha bounds and exported at up to 780 pixels.

Create a photorealistic transparent garden design editor asset. A single sculptural knee-high weathered charcoal basalt fountain stone, roughly upright rounded monolith, dark and wet, a small bright delicate plume of water gently bubbling 15cm above its top and trickling down its face, very few low river pebbles at its base. Recognisable as a bubbling water feature at thumbnail scale. Entire isolated subject, natural outside contour on true transparent alpha including gaps between blades or water droplets. Ground-level garden object seen obliquely from a slightly raised terrace looking down 17 degrees, ordinary Swedish summer garden, soft available light from upper left, believable detail, warmer sunlit tips. Match the provided photographic style calibration (reference only), no people, no other scenery, no ground tile, no horizon, no artificially thick contact shadow, no text, no HDR. Square frame. Subject fills most of frame without clipping.

Create a photorealistic transparent garden design editor asset. One asymmetrical planting group of three small natural tussocks of Swedish sedge, with arching light olive green blades and a few taller russet seed heads. Dense enough to be readable at thumbnail size. Fine grass perimeter, slight irregular bare soil around roots only. Entire isolated subject, natural outside contour on true transparent alpha including gaps between blades or water droplets. Ground-level garden object seen obliquely from a slightly raised terrace looking down 17 degrees, ordinary Swedish summer garden, soft available light from upper left, believable detail, warmer sunlit tips. Match the provided photographic style calibration (reference only), no people, no other scenery, no ground tile, no horizon, no artificially thick contact shadow, no text, no HDR. Square frame. Subject fills most of frame without clipping.

The Design Studio’s second local asset pass uses isolated photographic WebP cutouts. The pool edge uses irregular grass tufts and weathered shoreline stones for the bright orchard lawn. Side views of the same upright fountain and sedge preserve the water jet and growing direction. The planting border, individual run of stepping stones and low oak platform use the same soft daylight. The deck reference specifically excludes water, trees and ground so the platform can sit in any of the three gardens.
