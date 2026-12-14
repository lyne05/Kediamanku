# Kediamanku visual refinement

Tagline: **design+build**.

## Homepage revision — 30 September 2026

The homepage retains its section sequence: header, hero, logo strip, philosophy, services, projects, process, testimonial, consultation CTA, footer. All 19 routes now share the revised header, footer, local font, and restrained motion. Secondary page section order and route structure remain intact.

- Header: logo is the home link; explicit Home item removed. Consultation label is **Konsultasi Desain**. Desktop dropdowns support hover, click, keyboard, and Escape; mobile navigation uses an animated panel and subcategory disclosures.
- Hero: image-first gallery inspired by [APOLLO](https://apollo-aa.jp/), with independent typography and composition, three crossfading images, subtle zoom, previous/next, and pause/play. Manual navigation pauses autoplay. Autoplay also suspends offscreen, while the tab is hidden, and while the hero has hover/focus.
- Logo strip: original monochrome example wordmarks inspired by the quiet recognition / brand treatment of [INTHEORY](https://www.intheorydesign.sg/) and [Spacebar](https://www.spacebardesign.co/). They are explicitly marked as preview assets, not claimed endorsements. Motion is pausable.
- Introduction: human-centered copy and three values; one-time fade/glide and image reveal informed by INTHEORY motion.
- Services: four existing categories and destinations remain, with descriptions and an image preview on hover/focus. The need-based framing draws from [Furniterus](https://furniterus.com/lemari-custom/).
- Projects: one featured image plus two cards; image-led storytelling inspired by [Spacebar Rooms](https://www.spacebardesign.co/rooms), with simple project metadata.
- Process, testimonial, CTA: straightforward homeowner-oriented flow, using [Dekoruma](https://www.dekoruma.com/) as the requested general reference. No copied guarantees, ratings, testimonials, or claims.
- Footer: calm contact introduction and grouped links with a large original wordmark treatment, inspired by INTHEORY's restrained studio presentation.

Typography: self-hosted Manrope across the website, paired with Georgia italic accents. Font license is in `public/fonts/OFL-Manrope.txt`. No animation library is required. All motion respects reduced-motion preferences; primary content stays visible without JavaScript.

## Illustrative photos

These stock images are visual placeholders, not verified Kediamanku projects. Their UI includes an illustration label. Existing project names and metadata are still sample content.

- living-room.jpg: https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- interior-detail.jpg: https://images.unsplash.com/photo-1600607687920-4e2a09cf159d
- warm-interior.jpg: https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea
- residence.jpg: https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde

Replace partner logos, testimonials, portfolio photos/metadata, and contact placeholders with approved brand assets before launch. Contact downloads a local consultation brief and does not send data. Portfolio concept links prefill the consultation note.

## Validation

- Astro production build: 19 routes.
- Astro / TypeScript diagnostics: no errors or warnings.
- Homepage browser checks at 1440, 1080, 820, 390, and 360 pixels: no horizontal overflow or runtime errors.
- Verified dropdown keyboard / hover / Escape behavior, mobile menu, slideshow manual controls / autoplay / pause, logo pause, service preview, and reduced-motion mode.
- Verified all 19 pages at 1440, 820, and 390 pixels, including the shared revised header/footer.
- Browser QA scripts and review screenshots are in `tmp/home-revision/`.

## Whole-site alignment — 30 September 2026

Interior, architecture, service detail pages, about, projects, insight categories, and contact now use the homepage visual language. Shared page styling lives in `src/styles/pages.css`; `src/scripts/pages.ts` adds one-time reveals with reduced-motion support. Secondary-page content keeps its hero / three-card / CTA composition where present.

Project filters initialize from the URL, update history, and support back navigation. Existing portfolio placeholders are explicitly labeled as concepts. Contact validates the four existing fields and downloads a local `.txt` brief; no backend or outbound submission has been added.

Validation: production build of 19 routes, zero Astro/TypeScript diagnostics, working mobile navigation, project filter/history, project-to-consultation prefill, and brief download. Screenshots and QA scripts: `tmp/site-revision/`.

## Compact white / blue UI — latest revision

- Shared `Wordmark.astro` renders real text. The 1.7 KB local wordmark font contains an outline of the supplied Kediamanku lettering, substituted with an OpenType required ligature. The image is not rendered in the header or footer. The tagline is text; footer color comes from CSS, without a background rectangle.
- To regenerate the wordmark, run `python scripts/build-wordmark.py` with Pillow, NumPy, and fontTools installed. The original supplied PNG remains as the source asset. The special font is for the exact word `Kediamanku`, not general typography.
- `ui-polish.css` defines the compact final layout and deliberate white / pale-blue / navy surfaces. Desktop sections target one viewport at common laptop sizes; small screens and zoomed layouts flow naturally without clipping content or shrinking type below readable sizes.
- Hero images crossfade automatically with no playback buttons, counter, or progress bar. Autoplay suspends on hover, focus, page hiding, and reduced-motion preference. Photo badges were removed as requested; underlying source/provenance and sample-content notes remain unchanged.
- Our Projects uses a centered, layered gallery based on the supplied 5.2-second recording. Buttons, arrow keys, Home/End, and horizontal swipes select projects. Metadata and consultation links follow the active project. No scroll hijacking or automatic gallery advancement. Without JavaScript, all three projects remain visible.
- Navigation uses high-contrast text and a filled active state instead of hover underlines. Consultation buttons retain white text on blue on hover. The footer has explicit light text colors for every link group.

### Eight Golden Rules in the implementation

Based on Ben Shneiderman's current [Eight Golden Rules](https://www.cs.umd.edu/users/ben/goldenrules.html):

1. Consistency: shared header/footer, wordmark, type scale, controls, and palette on every route.
2. Universal usability: responsive flow, keyboard and touch gallery controls, visible focus, skip link, and reduced-motion support.
3. Feedback: current gallery count, active project, current navigation, service preview, and filter result count.
4. Closure: clear navigation destinations and an explicit success message after the local brief download.
5. Error prevention: semantic buttons/links, native required/email validation, and inactive gallery cards removed from keyboard focus.
6. Reversal: gallery previous/next, Escape to dismiss navigation, filter browser-back history, and retained form values.
7. User control: manual project navigation, normal page scrolling, no forced scroll snaps, and reduced-motion handling.
8. Reduced memory load: labels remain visible, project choice carries into the consultation brief, and related content is grouped compactly.

## Dimensional layout and interactive references — 1 October 2026

- The homepage hero now uses a neutral charcoal overlay and neutral CTA colors; photos keep their natural colors.
- Section spacing was relaxed to 58–88 px on desktop and 48 px on phones. Image layers, soft shadows, subtle gradients, and restrained corner radii give the homepage and secondary pages more depth.
- Service hover/focus crossfades and image zoom remain intact. The active row lifts and moves slightly, with reduced-motion handling.
- Home project cards contain both photo and description in one raised surface. Hovering the left/right sides advances the gallery, staying in the middle or leaving stops it. Touch swipes, labeled dot buttons, and arrow/Home/End keys provide equivalent access. The diagonal arrow and requested portfolio sample sentence were removed from this section.
- The supplied `234641.mp4` reference informed the circular process timeline. The selected step is larger and centered, with four smaller neighbors and a detail panel below. All five original steps and descriptions remain available through circles, arrows, and keyboard. Without JavaScript, all details remain visible.
- Testimonials follow the supplied image's alternating overlay composition over an interior photograph. All three cards are explicitly preview copy, with no invented real customer names or ratings.
- The footer's requested marketing paragraph was removed. The text wordmark, consultation link, and grouped navigation remain.

## Visual cohesion update — 1 October 2026
- Compact title-only navigation dropdowns with animated underlines; transparent hero header and solid scrolled state retained.
- Stronger hero photo zoom/pan and 6.5-second crossfades, respecting reduced motion and focus.
- Raised partner tiles, shorter Philosophy heading, larger values, tighter interactive services, cohesive process icons, and slightly smaller testimonials with a darker photo.
- Footer adapted from supplied WLEA video: consultation invitation, circular link, interior photo and layered contact/directory information. Existing contact details preserved.
- White foundations, brand blue emphasis and slate-blue supporting surfaces approximate the requested 60/30/10 composition (excluding photographic content).
- Validation: Astro production build generated 19 pages; browser checks passed at 1440, 768 and 390 pixels with no horizontal overflow or runtime errors. Verified hero motion/cycling, keyboard dropdowns, service hover, three visible process steps, mobile menu and reduced motion.

## Partner logo sources (2 October 2026)
- Takeda: https://www.takeda.com/ — official header/footer vector, blue display variant.
- Mitsubishi: https://www.mitsubishi.com/en/ — official three-diamond vector extracted from the site logo.
- Jaya Konstruksi: https://jayakonstruksi.com/assets/img/Logo-Jakon.png
- Bank Index: https://commons.wikimedia.org/wiki/File:Bank_Index_logo.png — sourced there to Bank Index; official website was unavailable.
- Generic Residential Partner placeholder removed. Founder/team content remains explicitly placeholder.


2026-10-02: Portfolio composition and entrance movement reference: https://doubble.group/my/ . Adapted split photography/copy and staggered portfolio rhythm to Kediamanku colors; no reference assets copied. Founder/team stock placeholders from images.unsplash.com photo-1560250097-0b93528c311a, photo-1580489944761-15a19d654956, photo-1500648767791-00dcc994a43e, photo-1506794778202-cad84cf45f1d. All are labelled placeholders, not actual staff. Showcase briefs/results are illustrative placeholders and are not linked to the real testimonials.

2026-10-02: Reworked projects masthead to a type-led heading above an asymmetric photo diptych, with varied portfolio card proportions and scroll reveals. Removed the project showcase from the testimonial section and restored the staggered client-quote treatment. Founder/team placeholder portraits remain labelled as placeholders and use an Unsplash photo taken in Taguig and Pexels photos 37830403, 31366245, and 36030466.

## Interior Rumah — 19 October 2026

Review: retain the shared white/pale-blue/navy palette, Manrope and italic serif accents, generous editorial spacing, and existing photography. The residential page benefits from tools that connect inspiration to a concrete brief.

Added three selectable atmosphere references with coordinated palettes, descriptions, and consultation links. Added a multi-room priority planner using a native GET form; selected rooms populate the existing contact brief and Interior Rumah service. Existing hero, room collection, material approach, process, FAQ, and shared navigation remain. Images and palettes are explicitly described as references. New layouts stack on phones, controls support keyboard focus, and no new animation is introduced.

Validation: Astro check passed with zero errors/warnings and four existing hints elsewhere; static build generated 36 pages. In-app browser could not reach the local server, so visual and live interaction verification remain unconfirmed.

Interior Rumah follow-up: use shared --sans typography for all text and emphasis; replace local UI colors with existing brand, surface, text, and border tokens. Replace decorative material color circles with neutral material labels. Publish through the site deployment and verify the active HTTP response after changes.

Interior Rumah simplified at user request: replace the previous long page with a compact introduction and wide interior image, three room references, and a consultation CTA. Remove mood selection, planner, process, FAQ, and repeated marketing sections. Continue using shared font and color variables.

Interior Rumah five-section revision: hero; three service scopes; four visual room references; three documented apartment work examples (Wesling kitchen, Lexington wardrobe, Kingland built-in/makan) linked to their actual project pages; final image-led links to Kitchen Set, Wardrobe and Kamar Tidur. Use shared fonts/colors, short copy and existing visual assets. Reference images are distinguished from documented projects.

Interior Rumah reference layout revision: preserve all five sections and their copy. Combine hero and service sections over one photograph with brand-blue overlay, left hero copy and staggered white image cards. Use centered gallery heading and staggered four-column editorial imagery, staggered project photos, and image service cards. Mobile uses a two-column gallery and flowing service cards. All diagonal upward arrows removed from this page. Fonts and colors remain shared site tokens.

Interior Rumah hero: remove outer margins and top header gap, enable existing photo-hero header treatment for this route, and use the same neutral charcoal overlay gradients as Home instead of blue tint. Keep interior content and cards unchanged.

20 October 2026 — extend the approved Interior Rumah layout to all Interior and Arsitektur dropdown destinations, including both category pages. Shared ServiceLanding component and typed services data preserve the approved full-bleed dark/blue-tinted photo hero, three staggered scope cards, optional documented project examples, and three related service links. Each service has its own copy and images. Fasad and renovasi omit unverified project examples; documented examples elsewhere retain accurate project labels. No breadcrumbs, hero CTA, scope introduction, inspiration gallery, or diagonal arrows are reintroduced.

20 October 2026 — temporary service-page revision: use the existing half-photo-hero layout shared by Projects/Insight across all Interior and Architecture routes. Move all three illustrated scope cards into a dedicated section below the hero. Interior pages alone receive a service-relevant AI 3D concept section before project examples, clearly distinguished from portfolio documentation. Keep existing typography, colors, project examples, and related-service navigation.

Service follow-up: scope photos replaced by a centered animated circle that slides right to reveal three service descriptions on hover/focus, with tap/click, close and Escape support. Section titles use English. All section surfaces use shared blue-grey-to-white gradients without divider borders. Portfolio examples are raised animated cards; remove All Projects link. Related-service titles use navbar-style animated underline. Reduced motion is supported.

Service refinement: Design in 3D uses a plain white background only; other sections retain existing blended blue-grey surfaces. Explore service cards lift with a soft shadow alongside the existing animated title underline. Headings, scope stage, concept illustrations and cards use the existing data-page-reveal scroll observer, with separate card wrappers so scroll transforms do not override hover transforms. Reduced-motion support retained.

Architecture follow-up: Arsitek & Desain Rumah, Renovasi Rumah, and Desain Fasad Rumah each link only to the other two architecture services. Add clearly labeled AI 3D concept illustrations for house layout, renovation and facade respectively, and all three on the architecture overview. Preserve the white Design in 3D background, blended other sections, scroll reveals and animated related cards.

Interactive concept viewers: retain original AI render posters and add explicit Putar 3D activation for seven simplified real geometric models. Three.js is dynamically imported only on activation. Pointer orbit/pinch/wheel, keyboard arrows/zoom/reset, labeled buttons, render fallback, resize handling and WebGL error fallback are supported. Only one viewer remains active at a time; previous GPU resources are disposed. Models are clearly identified as simplified interpretations rather than exact 3D reconstructions of the raster renders. No automatic rotation is introduced.

Interactive 3D viewer reverted at user request: restore the original static AI renders, remove activation buttons, controls, runtime and simplified models. Preserve prior page layout, section backgrounds, hover/scroll animations and service navigation.

