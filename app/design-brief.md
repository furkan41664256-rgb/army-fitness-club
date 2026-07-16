# Army Fitness Club — Design Brief

## Design read
For disciplined adults in Mersin who want a premium training experience: a luxury fitness club that feels like a special-forces training facility crossed with a high-end performance lab. Emotional register: intense, focused, elite, cinematic. Dark, quiet confidence with electric-green energy.

## Concept spine
"The site is a mission briefing." Every section reads like a tactical operations console: dark field, glowing readouts, mission-grade typography, data that counts up like a Heads-Up Display. The visitor is being briefed and recruited, not sold to. The barbell and the shield are the recurring motifs; neon green (#00E676) is the "active/locked-on" signal.

## Delivery tier
SPECTACLE. Brief demands awwwards-level, WebGL/particles, custom cursor, scroll-driven cinematic hero. Cinema base + a signature second beat.

## Locked palette (user-specified brand colors — override of default ban)
- `#050505` — near-black ground (ink)
- `#111111` — elevated panel surface (ink-2)
- `#00E676` — primary neon green (signal/active/CTA)
- `#4DFFB8` — mint secondary (gradient pair, glows)
- `White` — primary text, `#A1A1AA`-family for secondary text
Defense: green-on-black is the brand's own "Army" identity; it reads tactical and energetic, not generic-AI because it is anchored to a military motif and a disciplined single-accent system (one green, used as signal, not as ambient glow everywhere).

## Locked type
- Display + body: **Outfit** (300–900). Heavy 800/900 weights, tight tracking (`tracking-tighter`) for the "TRAIN LIKE A SOLDIER" scale. Geometric, modern, premium.
- Mono / readout: **JetBrains Mono** (400–700). Used for stats counters, eyebrow labels, HUD readouts, nav indices.
Loaded via Google Fonts in `<head>`. No serif.

## Tier-1 technique (hero wow carrier)
**Scroll-scrubbed cinematic film (wow-catalog "Scroll-scrub film" [C])**: an AI-generated ~5s cinematic gym film, extracted to ~100 frames on `<canvas>`, scrubbed forward/back by scroll progress. Start state (athlete at rest, soft focus, low light) ≠ end state (locked-on, sharp, full neon rim light, bar loaded). Scroll literally plays the mission sequence. Fallback if video gen fails twice: hero image + GSAP Ken-Burns/zoom-parallax driven by scroll (still scroll-responsive).

## Section plan (home, ordered — families must not repeat consecutively)
1. Hero — fullscreen scrub canvas + overlay headline (split text)
2. Stats — HUD counter strip (4 metrics, count-up)
3. Why Choose Army — 3D-tilt glass icon cards (8 items, bento-ish grid)
4. Equipment showcase — large horizontal-scroll / category cards w/ image zoom
5. Membership plans — 3 pricing cards (featured middle), glow hover
6. Trainers — large circular profile cards w/ hover reveal
7. Programs — interactive category cards grid
8. Transformations — before/after comparison slider + metrics
9. Instagram feed — masonry w/ hover
10. Reviews — infinite auto-scroll marquee carousel (Google-style)
11. Gallery — luxury grid + lightbox
12. FAQ — accordion
13. Final CTA — full-bleed animated headline + dual CTA
14. Contact — split: form + info/map
15. Footer — minimal dark, newsletter, socials, links

Layout families: canvas-hero, counter-strip, icon-bento, horizontal-cards, pricing-trio, profile-grid, category-grid, comparison-slider, masonry, marquee, gallery-grid, accordion, fullbleed-cta, split-form, footer. ≥4 distinct families ✓, no consecutive repeats ✓.

## Eyebrow budget
ceil(15/3) = 5 max. Used sparingly on Stats, Equipment, Membership, Trainers, Contact.

## Asset plan (Higgsfield-generated kit)
- Hero film: 2 hero image candidates (cinematic dark gym, neon-green rim light, athlete mid-deadlift/bench) → pick one → seedance image-to-video (slow push-in, rack focus, light sweep)
- Section plates: 2 atmospheric dark texture plates (concrete+neon haze, smoke)
- Content imagery: 5 equipment category images (strength/cardio/functional/free weights/machines), 4 trainer portraits, 2 transformation pairs (before/after), 6 gallery images, 6 instagram-square images
- Custom icon set: 8 line-glyph icons (24/7, trainers, equipment, clean, coaching, body-analysis, nutrition, group-classes) in green stroke on dark
- Logo/monogram: shield + barbell mark (neon green) for nav + favicon
- OG card: wide social card in brand language

## CTA inventory (each its own garment)
- Hero "Become a Member" — oversized magnetic underlined text-link, underline draws in
- Hero "Book Free Trial" — framed block that fills green on hover w/ clipped text swap
- Stats — none (data only)
- Equipment — row-band CTA shearing grade on hover
- Membership — stamp/press cards (active imprints skew + glow)
- Trainers — circular spinning badge "View profile"
- CTA section — pulsating neon pill "Join Today" + ghost "Free Trial"
- Contact — framed submit block filling on hover
- Nav — links w/ sliding hairline + mono index digits; phone/WhatsApp icon pills
One label per intent page-wide: membership = "Become a Member", trial = "Book Free Trial", contact = "Get in touch".

## Motion
Lenis smooth scroll → GSAP ScrollTrigger bridge (autoRaf:false + gsap.ticker). Scroll-chapter staggered headline builds (split-type). Magnetic nav/CTA via useMotionValue. Screenshot-safe: headline builds fire on mount, scroll effects animate transform/clip only (never opacity-to-zero). prefers-reduced-motion static fallbacks on everything. Custom cursor (spectacle tier). Canvas particle field (ambient, subtle) + mouse-follow glow. Scroll progress indicator. Counters via @number-flow/react.

## Pages
Home (above). About, Membership, Classes, Trainers, Gallery, Reviews, Blog, Contact (real routes w/ content). Privacy, Terms (legal). Nav links to all.

## SEO
Full meta, OG, Twitter cards, JSON-LD (LocalBusiness/Gym + BreadcrumbList + FAQPage), sitemap, robots.
