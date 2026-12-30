# All Talentz 2026 redesign — build notes

Figma file: `C8ty6jtMgnzYbXhBCCa0DC` (All Talentz 2026). Specs are pulled with the Figma REST API
using `FIGMA_TOKEN` from the local `.env` (dev-only, never used by the app).

## Foundations (done)
- Tokens: `app/tokens.css` (light + `[data-theme="dark"]`), mapped in `tailwind.config.js`
  as `surface-*`, `content-*`, `line`, `brand-*`, `success|danger|warning|info`.
- Type: `text-display-lg … text-overline` match Figma text styles; fonts in `lib/fonts.ts`
  (Geist, Geist Mono, Poppins for header nav, Montserrat).
- Shadows: `shadow-raised|overflow|overlay|overlay-light`. Easing: `ease-out-back`, `ease-figma-out`, `ease-figma-in-out`.

## Pages (Website page, node ids — desktop / mobile)
| Page | Desktop | Mobile |
|---|---|---|
| Home | 39:2 | 1025:22851 |
| Hire Talentz | 200:15757 | 1030:23264 |
| Healthcare | 255:2420 | 1031:23445 |
| Tech | 282:2 | 1031:24682 |
| Finance | 288:16964 | 1031:25946 |
| Construction & Restoration | 293:6 | 1032:23807 |
| Legal | 293:2072 | 1032:25058 |
| Pest Control | 293:3938 | 1032:26291 |
| Our Solutions | 302:18779 | 1032:27535 |
| Agency | 314:5623 | 1034:24498 |
| Company | 345:6026 | 1034:25406 |
| Our Global Talentz | 365:6441 | 1034:25781 |
| Success Stories | 428:6716 | 1034:26848 |
| Contact | 440:6909 | 1035:24993 |
| Resources | 446:7095 | 1035:25219 |
| Blog | 450:7238 | 1035:25461 |
| FAQ | 452:7381 | 1035:25644 |
| Get Talentz | 454:7637 | 1036:25440 |
| PDP | 461:7760 | 1036:26087 |
| Internship | 478:7938 | 1036:28304 |
| Pricing Model | 632:21817 | 1036:30002 |

Shared: Nav/Menu 682:22403, Company dropdown 484:8271, Resources dropdown 484:8281,
Hire Talentz dropdown 484:8286, Popup · Lead form 726:22671, AI chatbot 988:23212 / 1037:26187,
Mobile header 1021:22916, Final CTA 252:27 / 1024:22838, Footer 252:95 / 1024:22859, Certifications 334:6416.

## Home · Desktop sections (top → bottom)
Header (100) · Hero talent slider (800) · Trusted (1244) · Stats (906) · Industries (1120) ·
How it works (912) · Testimonials (918) · Get started (1270) · FAQ (1040) · Final CTA (809) · Footer (856).
Floating: Theme switch, AI chatbot launcher.

## Prototype motion specs (from Figma interactions)
- Hero talent slider: auto-advance (after timeout, 5s), smart animate 450ms `EASE_OUT_BACK`; dots switch on click, same transition.
- Nav menu items: hover → smart animate 250ms ease-out (dropdown reveal).
- Page navigation buttons: dissolve 300ms ease-out.
- Home "How it works" tabs / prev / next: dissolve 600ms ease-in-out.
- AI chatbot (launcher, quick asks, close, restart): dissolve 200ms ease-out.
- Home lead popup: overlay after timeout, dissolve 350ms ease-out.
Component-level loops (marquees, glass stacks, story roadmap) live on the Design Components page — play them in the prototype before building.

## Build log
- Home: Header (+ Hire Talentz / Company / Resources dropdowns) and Hero talent slider done; checked against
  Figma renders at 1440px (layout within 1–4px; remaining diff is text anti-aliasing).
- Routes for nav links live in `lib/redesign/routes.ts` (existing URLs kept). Pages listed in
  `REDESIGNED_PATHS` hide the legacy SocialMedia bar and WelcomeLeadModal.
- Assets: `public/redesign/{hero,icons,icons3d}`. Hero photos are Figma's 1024px originals (soft on 2x screens).
- Home: Trusted, Stats and Industries done. Section heights match Figma exactly (1244 / 906 / 1120);
  pixel diff vs Figma renders 2.0% / 7.2% / 1.3% (Stats remainder is the blurred office photo and text AA).
  - Hovers from Figma variants: logo tiles 300ms ease-out (mono → colour logo, scale 1.06, brand ring);
    stat cards 250ms ease-out (brand ring, deeper shadow, icon tile turns brand); fan cards 350ms
    ease-out-back (lift 24px, stronger rim + shadow).
  - Stats run Figma's timeline (`st-*` in globals.css, same on mobile): counters roll up and charts draw in about
    2s, then hold until the 10s loop restarts. Figma sets no hold on the charts, which would slowly undo them
    under a finished number, so ours hold like the counters. Static under reduced motion.
  - Wax seals are Figma renders (2x WebP, shadow included), placed at the 198px instance scale.
  - Serif display lines use Instrument Serif Italic (`font-serif italic`).
  - Assets: `public/redesign/{seals,logos,industries,home}`.
- Home: How it works and Testimonials done; both match Figma heights (912 / 918).
  - How it works accordion: open step 600px, closed 260px; auto-advances every 4s while in view, click a
    step to open it; 600ms ease-in-out (width, colours, body fade, window slide). No auto-advance under
    reduced motion.
  - Testimonials ring: 5 stories, centre card 784×440 with two spines each side; next story every 5s
    while in view, arrows/spines change it; 600ms ease-in-out. Client name/role are still the design's
    placeholders, and the play button is decorative until client videos exist.
  - Figma API rate limit hit (see below); vectors for these sections were rendered from cached
    geometry rather than the images endpoint. Assets: `public/redesign/{how,testimonials}`.
- Home: Get started and FAQ done; heights match Figma (1270 / 1040) and FAQ item positions match to the pixel.
  - Brief builder: looping drag-to-reorder demo as in the prototype — 4 moves (industry→2, email→3,
    people→2, how soon→3) that return to the start order; each frame holds 1.6s then animates 450ms.
    Runs only in view; static under reduced motion. The rows are illustrative, not form fields;
    "Get my shortlist" goes to Get Talentz.
  - FAQ: chat-style accordion, one answer open at a time (300ms), first one open by default. The
    prototype lets several stay open; one-at-a-time was requested in review.
    Answers come from `lib/homepage-faqs.ts`, now updated to the design's copy so the FAQPage schema
    matches what's on the page.
  - Figma counts 1px strokes in layout on some frames (brief card, FAQ guide frame, answer bubbles);
    those were added to match heights.
- Home: Final CTA and Footer done; heights match Figma (809 / 856). Both are static in the prototype.
  - Footer is a shared component (`components/redesign/Footer.tsx`) for every redesigned page.
  - Footer links follow the prototype's targets, mapped to existing pages: Industries → hiring services,
    How it works → find talent, Open roles / Careers → internship (as the prototype does),
    Join the watchlist → /our-watchlist (the prototype points at Contact), Academy → /academy.
    No pages exist yet for Terms, Cookie policy or Security; they point at /privacy-policy, as the old footer did.
  - Newsletter submits to Substack (blog.alltalentz.com/subscribe) in a new tab, replacing the old footer's
    plain link to the blog.
- Home: floating Ask AI, theme switch and lead popup done (positions and sizes match Figma).
  - Ask AI (`components/redesign/AskAi.tsx`) is the prototype's scripted assistant: four quick questions,
    1.2s typing indicator, canned answer + one action + two follow-ups, 200ms dissolves. It is not
    connected to a model. Typed questions get a "talk to our team" hand-off (copy not in the design).
    Tawk live chat still loads site-wide; its bubble sits below these buttons and doesn't overlap.
  - Theme switch: the prototype wires neither option and no dark page designs exist, so the choice is
    saved but pages stay light. Hidden for now (not rendered in HomePage); the component is kept for when
    dark designs arrive.
  - Lead popup (`components/redesign/LeadPopup.tsx`): opens 0.8s after load, 350ms fade, once per browser
    session. Posts to /api/quick-lead (same as the old welcome popup: email, Sheets, HubSpot). The
    success and error states aren't designed; they reuse the card's styles.
  - Tailwind 3 only has opacity steps of 5/10 (and 0/100…); values like `/55` silently don't generate —
    use `/[0.55]`.

### Home · mobile layouts (2026-12-15)
- Breakpoint: below 1024px the 390 mobile frame is used, stretched to the width; from 1024 to 1439px the 1440 desktop layout is scaled with `zoom` (`.desk-zoom` + `DesktopScale`, `--dz = width/1440`).
- Each section renders a mobile block (`lg:hidden`) and a desktop block (`desk-zoom hidden lg:block`) in the same `<section>`, so timers and state (hero slides, How it works steps, testimonials) are shared.
- Mobile heights match Figma at 390: hero 826, Trusted 1224, Stats 683, Industries 843, How it works 746, Testimonials 832, Get started 878, FAQ 1058, CTA 432, footer 1177.
- Industries mobile: the frame uses light-theme greys on the dark background (fails contrast), so the desktop's light text colours are used.
- Get started mobile is a real form. "Get my shortlist" saves the answers to sessionStorage (`lib/redesign/hiringBrief.ts`, no email in the URL) and opens /request-talent, which prefills industry, timeline, email and team size.
- Ask AI on mobile: launcher right 16 / bottom 24; panel 358×560 (capped to the viewport height) 12px above it.
- The theme ("Appearance") row in the mobile menu is left out while the theme switch is hidden.

## Hire Talentz (2026-12-16)
- Figma: Hire Talentz · Desktop (200:15757) 1440×7511, Mobile (1030:23264) 390×7933. Route stays `/hiring-services` (SEO).
- Specs came from the Figma clipboard (the REST API is rate-limited until ~2026-12-20); see `scripts/figma/README.md`.
- Hero: six-state industry stack (200:13617…), auto-advance 5s, smart animate 550ms ease-in-out-cubic; tabs and side cards jump.
  The desktop header is transparent over the hero photo (`<Header transparent />`).
- Industry cards: Figma STICKY_SCROLLS frames. Each card pins at 110 + 22i px (mobile 80 + 10i); the stack stays pinned while
  Custom request, the CTA and footer scroll over it.
- Sticky needed `body { overflow: clip }` on redesigned pages: the legacy `overflow: hidden` made `<body>` a scroll container
  that never scrolls. This also makes the mobile header stick on Home. Scroll locks (mobile menu, lead popup) now lock `<html>`,
  which is the element that scrolls.
- Custom request (desktop): the two ribbons draw with scroll (pathLength), and each tile springs in when its ribbon reaches it; the role pill and cursor follow the Executive Assistant tile. Reduced motion shows everything drawn.
- "Explore" buttons go to the industry pages; "Make a custom request" goes to Contact (prototype → 440:6909).
- Final CTA moved to `components/redesign/FinalCta.tsx` (shared).
- Heights match Figma: desktop 7511 (hero 898, intro 264 + 24 gap, cards 6×560, runway 360, custom request 940, CTA 809, footer 856);
  mobile 7933 (hero 895, intro 257, cards 6×646, runway 200, custom request 1032, CTA 432, footer 1177).
- Scroll performance (measured in Chrome, 1680 viewport, dpr 2): the pinned glass cards were the cost.
  - The pin area now ends at the bottom of Custom request, so the cards leave once covered (CTA and footer went 48ms → 16.7ms a frame).
  - `StackBlur` gives each card a state: blur only while a card slides in over the previous one; covered cards hide their content.
    Card stack 35 → ~20ms, Custom request zone 55 → ~24ms.
- Lenis smooth scroll on redesigned pages (`components/redesign/SmoothScroll.tsx`): fine pointers only, off for reduced motion,
  `autoToggle` pauses it while `<html>` is overflow hidden (menu / popup locks), nested scrollers scroll natively. Its CSS is in globals.css.

## Healthcare (2026-12-16)
- Figma: Healthcare · Desktop (255:2420) 1440×5745, Mobile (1031:23445) 390×7412. Route `/hire-healthcare-talents`
  (its `layout.tsx` metadata and schema stay; note its canonical still points at `/healthcare-talents`, which redirects).
- One page for all six industries. Their Figma pages (Healthcare 255:2420, Tech 282:2, Finance 288:16964,
  Construction 293:6, Legal 293:2072, Pest Control 293:3938) share every section, size and widget; only copy, photos,
  icons and widget data change. So each page is `IndustryPage` + a content file:
  - `components/redesign/industry/content/<industry>.ts` — an `IndustryContent` (see `types.ts`).
  - Sections: `IndustryHero`, `RolesBento` (CTA card, status panel, tracker, team collage), `WhyItMatters`
    (rows window, rising chart), `Brings`, `IndustryTestimonials`. Helpers: `parts.tsx`, `solar.tsx` (Solar Linear icons).
  - Differences found across the six: underline position/width, badge card width (Figma keeps its raised corner level,
    done with a % top margin), the "Ready in 7 days" pill is only on some pages, the Certified pill and Cost card label,
    and Tech/Finance/Construction/Legal/Pest have a "Featured review" card in Testimonials (not built yet).
- Motion (not in the prototype; asked for on 2026-12-16), all CSS in globals.css under "Industry pages":
  hero swoosh draws on load, hero cards / role icon / team photos / orbs float; the role icon row is a marquee;
  the status panel rows resolve from a typing indicator to their pill; the tracker ticks its stages in order; the
  window rows cascade in, the flagged row pulses and the cursor clicks it; the chart line draws, then dot and tag pop.
  Brings cards (8s loops): Certified stamps its two seals, raises the verified pill and the cursor clicks it; Fast
  ripples the orb, draws the timeline trunk → spine → branches and brings the steps in (Shortlist bounces, its dot
  pings); Cost Efficient twinkles its stars, grows both bars, then shrinks All Talentz to a quarter and pops the pill.
  `PlayWhenVisible` pauses a section's loops off screen. Reduced motion shows each widget's Figma state.
- Mobile reuses the desktop art scaled, as Figma does: hero collage ×0.514, claims panel and cycle tracker ×0.795,
  Brings cards ×0.855.
- Review marquee: the prototype's AFTER_TIMEOUT swap as a CSS loop (`.ind-marquee`, 1700px per 30s, rows in opposite directions,
  paused for reduced motion). Mobile is a swipeable row.
- Images: people photos are 320px crops in `public/redesign/people/` (shared across industries); page photos in
  `public/redesign/healthcare/`. The video is a still (Figma's placeholder) until a client video exists.
- Review quotes and names are Figma placeholders ("[Client quote about …]"). The Figma frame has opacity 0.94; rendered at 1.
- Heights match Figma: desktop 5745 (header 100, hero 700, bento 920, why 660, brings 720, testimonials 980, CTA 809, footer 856);
  mobile 7411 (Figma 7412; text rounding).

### Tech (`/hire-tech-talents`)

Figma: Desktop 282:2 (1440×5745), Mobile 1031:24682 (390×7475). Content in
`components/redesign/industry/content/tech.ts` on the shared `IndustryPage`.
- New per-page fields: `hero.art` (Figma's photo-and-cards group size; Tech 695.9×629.5, which sets the
  mobile scale), `hero.mobileTweaks` (Healthcare, Finance), `proof.mobileScale` (Healthcare only, its proof
  row is wider than 342), and `testimonials.featured`.
- Featured review card (284:1145): 400×252 at 870,3740, rotated 3°, above the bottom fade; it bobs gently.
  On mobile it follows the review row at 342 wide. Same Robert Jordan review on Tech, Finance, Construction,
  Legal and Pest Control.
- Icons Code, Programming, Cpu, Server, Database, Cloud, Bug added to `solar.tsx`.
- Review quotes are Figma placeholders.

### Finance (`/hire-finance-talents`)

Figma: Desktop 288:16964 (1440×5745), Mobile 1031:25946 (390×7512.5). Content in `content/finance.ts`.
- Mobile hero art is 336.9 wide (`art.mobileWidth`) and its two big numbers are at three quarters size
  (`mobileTweaks` 10.2 / 8.7 px); Healthcare's 10 / 10 moved to the same per-value fields.
- Two flagged rows in the AR aging window (At risk, Write-off risk).
- Icons Wallet, Calculator, Card, Dollar, PieChart, GraphUp added to `solar.tsx`.

### Construction & Restoration (`/hire-remediation-talents`)

Figma: Desktop 293:6 (1440×5745), Mobile 1032:23807 (390×7595.5). Content in `content/construction.ts`.
- The mobile hero scales cleanly (342.5 wide), so no `mobileTweaks`. The longer heading wraps to four lines on mobile.
- Two flagged rows in the bid pipeline (Estimate late, Lost to delay).
- Icons Buildings, Home, Ruler, Calendar, Clipboard, DocumentPlain added to `solar.tsx` (DocumentPlain so it
  doesn't shadow the DOM `Document` type).

### Legal (`/hire-legal-talents`)

Figma: Desktop 293:2072 (1440×5745), Mobile 1032:25058 (390×7528.5). Content in `content/legal.ts`.
- Mobile hero art is 348 wide (`art.mobileWidth`, half size), 6px past the 342 column as in Figma.
- Two role bodies wrap to two lines on desktop (as in Figma); the widgets keep their positions.
- Icons DocumentText, Folder, Microphone, Notebook, Pen added to `solar.tsx`.

### Pest Control (`/hire-pest-control-talents`)

Figma: Desktop 293:3938 (1440×5745), Mobile 1032:26291 (390×7499.5). Content in `content/pest-control.ts`.
- Figma's mobile hero has no "Get Pest Control Talent" button (all five others do). We keep the button, so
  the mobile hero runs 72px taller than the frame (756.8 vs 684.7). Open question for design.
- Mobile hero art at 348 wide with the two big numbers at three quarters size (10.5 / 9 px), as on Finance.
- Two flagged rows (Paperwork, Scheduling calls).
- Icons MapIcon (named so it doesn't shadow the built-in `Map`) and Phone added to `solar.tsx`.

All six industry pages are now on the shared `IndustryPage`.

## Success Stories (`/success-stories`)

Desktop 428:6716 (1440×3873), mobile 1034:26848 (390×5432.2). Built in `components/redesign/stories/`; all
copy is in `data.ts`.

- Story feed (431:270…634): pills filter and arrows page by three, 450ms. Industries end in Figma's dashed
  "coming soon" card. Search works (Figma has no action for it).
- **Content:** Figma writes one story (Healthcare) and leaves five "[Story title]" cards. Those hold the five
  client videos and quotes from the old page, opening in a dialog (youtube-nocookie). Johnson and Hennings
  have no `industry` yet, so they only show under "All". The "3min" chip says "Video".
- Showcase (431:726…966): 5s auto-advance, 600ms, pauses on hover. Apart from Healthcare, slides use the
  headline of their industry page rather than a made-up result. Each links to that page.
- The Healthcare card links to the Healthcare page: there are no story pages to read yet.
- Playwright shows YouTube embeds at 2x on a Retina Mac. Check them in real Chrome.

## Our Global Talentz (`/why-african-talents`)

Desktop 365:6441 (1440×5269), mobile 1034:25781 (390×6541.2). Built in `components/redesign/global/`.

- Hero: the prints drop in one by one and straighten on hover (Figma has no motion here). Four repeats
  outside the 1440 frame carry the back row to the edges of wide windows.
- How we vet: follows the frame's timeline. The cards rise in, then a 4s loop: "Screened" pulses, the test bars
  fill and empty, the seal stamps, the "Ready to place" card slides in with its tick. `gv-*` keyframes in
  globals.css, paused off screen (`data-play`). Mobile reuses the cards at zoom 0.9, smaller below 390px.
- Meet the talent: "Talent profile stack" (369:2…172), 4s auto-advance and 0.6s in-out-cubic as in Figma.
  Pauses on hover and focus. **Figma only has Louis Plaine; the other three are "[Talent name]"
  placeholders.** They show in dev, and `draft` keeps them out of production. Fill them in at the top of
  `Talent.tsx`. With one profile the arrows, dots and auto-advance are hidden.
- Trained on: also on the timeline. Topics slide in, the illustration floats, the orange highlight moves 01 to 04
  every 10s. The circle's border changes with it (Figma leaves 01 without one, so it would vanish when white).
- The mobile "How we vet" eyebrow is centred; Figma left-aligns it over a centred heading.
- The hero's reduced motion uses `<MotionConfig reducedMotion="user">`. Branching `initial` on `useReducedMotion()`
  causes a hydration mismatch.

## Company (`/about-us`)

Desktop 345:6026 (1440×5446.8), mobile 1034:25406 (390×4681.2). Built in `components/redesign/company/`.

- Hero: five photo cards fan out from the middle one on load, then lift on hover.
- Our Story roadmap (symbol 357:2…782; mobile 1058:26762…) is scroll-driven. The section pins: 2400px
  of extra scroll on desktop, 2000px on mobile, below the sticky header. Scrolling through it rides
  the scooter from its entrance to 2026. The prototype's moves and easings become scroll distance, and
  its 1.8s pauses are shortened, so the page is taller than the 5446.8 frame. In every variant the
  scooter sits on the road's centre line, angled along it, so `Roadmap.tsx` places it on the real
  curve each frame. A stop turns orange once the scooter is halfway to it, and the current one glows.
  On screens shorter than the section, the pin shifts up so the road stays in view. With reduced
  motion nothing pins: the road is shown still, all stops reached, and it scrolls sideways.
- On wide screens the road runs out straight to the window's edges. The flags flutter (`co-flag`).
- Our standard: the Agency medals (`Medal` from `agency/Certifications.tsx`) on the dark glass panel.
- Leadership (desktop) runs Figma's timeline: the slots rise in and stay put while the people crossfade through
  them (0.6s). Click a strip to bring that person forward; hover or focus pauses it. Figma moves on every 3.2s
  but its text never changes; ours does, so it waits 5s. Mobile has no timeline: a snap row in step with the bio.
  - The Figma photos are stock placeholders, so the real team photos (`/redesign-25/teams/`) are used:
    Sadiq Isu, Abdul Isu, Thompson Opurum, Gina Isu, Michael Nwoseh. Only Sadiq's bio is in Figma; the
    other short bios are condensed from the old About page.
  - The social icons are left out (no profile links exist), and the bio moves up into their place.
  - #B6B6B6 text on white fails contrast (2:1), so the subtitle, roles and bios use #71717A.

## Agency (`/outsource-with-agency`)

Desktop 314:5623 (1440×6197), mobile 1034:24498 (390×7299.3). Built in `components/redesign/agency/`.

- Hero: photo with a cream top veil, glass copy card, "Build your team" card. Loops (`ag-*`): the team
  slots fill, "+" breathes, the size chips step 1 hire → Team → Agency → Enterprise, and the hotspot
  pings. The logo strip reuses `logos/*-mono` and runs to the window's right edge on wide screens.
- On mobile the "Dedicated account manager" hotspot sits in its own row (+20px). Figma's absolute pill
  lands on top of the team card.
- Compare: ticks spring in on view. Who this is for: hover state 321:8 (photo 110%, deeper shade,
  headline +10px up, orange border and glow), 450ms.
- Process runs Figma's timeline (`ag-*`, same on mobile): cards rise in one after another, each scene enters once,
  then repeats every 3s (bubbles float, lens sweeps to "Match", cursor clicks and "Live" pulses, line redraws).
  The line's end dot sits on its tip (Figma has it 14px lower).
  On mobile each card starts when it is reached (`--o` removes the wait for the cards before it).
- Certifications: CSS gold medals (symbol 326:2) holding the real certificate logos, which are in
  `public/redesign/certs/`. The `seals/` images are the orange wax-stamp versions used on Home. The
  medals stamp in on view and lift on hover.

## Our Solutions (`/find-talent`)

Desktop 302:18779 (1440×5075), mobile 1032:27535 (390×7112.7). Built in `components/redesign/solutions/`.

- Hero: dark (#17181C). The step slider (304:57) auto-advances every 3s with a 600ms in-out-cubic
  move, pauses on hover, and a card click jumps to that step. The card row shifts 0/0/−130/−250 and is
  clipped to the 800px frame. On mobile it's a swipeable snap row that still auto-steps until touched.
- Header: new `dark` prop (white top-level links, `logo-light.svg`). Figma keeps the dark-on-dark header
  here, which is unreadable.
- Qualities: six frosted 400×400 cards with a UI vignette each, looping on `sol-*` keyframes. Mobile uses
  the same cards at zoom 342/400.
- Pricing: glass panel and mirrored ribbon (blend lighten, edges masked). The toggle is a real switch
  (Figma has no action): "Hire in the US" dims the All Talentz card. On view the US price gets struck
  through, the cost meter fills, and the cursor clicks "Get Talentz". On mobile the VS chip sits between
  the cards (Figma leaves it below them).
- FAQ: reuses the Home `FaqItem`. Figma only writes the first answer; the other three are adapted from
  `data/faqData.ts`.
- Gotchas: Tailwind 3 has no `/55` or `/65` opacity steps (use `/[0.55]`). A `bg-[…]` holding several
  layers with a bare colour isn't generated, so those fills are inline. Gradient hairlines use
  `.grad-border`. Turbopack caches the PostCSS output by content, so if new arbitrary classes are
  missing in dev, edit `globals.css` (touching it isn't enough).

**Deliberate deviation (all industry pages, mobile):** the "Why it matters" window card uses compact rows
(label and detail stacked left, chip right, 54px each; title and filter chip share the header line) instead
of Figma's ~120px stacked rows. Asked for on 2026-12-16 since the card is decorative. The section drops from
1296 to about 950 tall, so mobile pages run about 346px shorter than their Figma frames.

## Contact (`/contact-us`)

Desktop 440:6909 (1440×3117), mobile 1035:24993 (390×3099). Built in `components/redesign/contact/`.

- One responsive block rather than separate mobile and desktop markup, so the form exists only once.
- Form posts to `/api/enquiry` (email to the BD team). Industry is new and required; message is now optional.
  Errors, sending, failed and thank-you states aren't in Figma.
- Industry select (442:2 and states): keyboard-usable combobox, 200ms.
- reCAPTCHA: production only, above the button, not in Figma. The form grows 96px there. The CSP has to allow
  `google.com/recaptcha/` and `gstatic.com/recaptcha/`; without it the widget never loads and nothing can be sent.
- Kept from the old page: the line saying we may save progress (`useFormPersist` sends partial details to HubSpot).
  It adds 48px on mobile.
- No lead popup on this page.
- Testing: submitting on localhost fires real GA4/Ads events. Block those hosts as well as the form endpoints.

## Resources (`/resources`)

Desktop 446:7095 (1440×4195), mobile 1035:25219 (390×4695.7). Built in `components/redesign/resources/`.
New route: the nav's "Resources" used to open `/blog`, which is kept for the Blog design (450:7238).

- Articles are real posts from Sanity (`feed.ts`, 60s revalidate); Figma has placeholders. "All" leads with the
  newest post marked featured, then the latest three. Each pill shows the newest four posts of its blog category
  (mapping in `data.ts`), so a quiet category shows fewer. Reading time is estimated from the post's length.
- Long headlines drop a size to fit Figma's card heights; phones let the cards grow instead.
- Posts whose slug has a space or slash are skipped because their pages 404.
- Hero cards: Figma has no motion or links. They deal out on load, lift on hover, and set the industry filter.
- Newsletter form goes to blog.alltalentz.com/subscribe, like the footer form.

## Blog (`/blog`)

Desktop 450:7238 (1440×3509), mobile 1035:25461 (390×5210.2). Built in `components/redesign/blog/`.

- Real posts from Sanity (`posts.ts`, sharing helpers with `resources/feed.ts`). The lead is the newest post marked
  featured; cards are the newest six. Row heights follow the longest headline, so the page height varies.
- "Load more" is a link to `?page=n`, which shows the first n × 6 cards. It works without JavaScript, keeps old
  `?page=` links alive and lets search engines reach older posts.
- `?category=` (used by the tags on article pages) and `?search=` still work, with a line showing the filter and a
  "Show all" link. The old page's search box, category pills and sort menu aren't in Figma, so they're gone.
- Mobile: the "Blog" chip sits above the heading and "Load more" below the posts, as on desktop.
- The lead's second chip is the date (Figma has a second category; most posts only have one).
- Article pages (`/blog/[slug]`) have no Figma design and still use the old look.

## FAQ (`/faq`)

Desktop 452:7381 (1440×3260), mobile 1035:25644 (390×3656.2). Built in `components/redesign/faq/`; questions are in
`data.ts`, which also feeds the FAQPage schema in `app/faq/layout.tsx`.

- Figma has 11 questions. The 13 others from the previous page are marked `more`: they show after "Read all FAQ", in
  a topic, or in a search. Where the two overlapped, Figma's answer is used.
- Figma's hybrid answer is a "[Answer to confirm]" placeholder; the Our Solutions answer is used instead.
- The sidebar stays in view while scrolling on desktop if the window is at least 780px tall.
- The lines between topics reach the frame edge (in Figma they stop 60px short).

Mobile text sizes: clipboard captures report the desktop type size even where Figma's Mobile mode overrides it.
If a text box's height isn't a multiple of its line height, use the smaller step (40/48 → 28/36, 32/40 → 24/32,
20/28 → 16/24).

## Get Talentz (`/request-talent`)

Desktop 454:7637 (1440×4691), mobile 1036:25440 (390×5608.5). Built in `components/redesign/get-talentz/`.

- Hero motion is Figma's own timeline (keyframes on the frame, not prototype links): text and cards rise in, each card
  floats on its own period, the "+" pulses every 3s. Values are in `Hero.tsx`, keyframes `gt-*` in globals.css. The
  mobile frame has no timeline, so the row only fades in.
- The form posts to `/api/contact` as before and now also sends company, number of professionals and notes. Unlike the
  previous page it shows an error when sending fails, not a thank-you. The selects start empty (Figma shows them
  filled in), optional fields are labelled, and "Other" asks for the industry.
- `components/redesign/form/` (Field, Select, Captcha) is shared with Contact.
- The home page's short form hands over industry, team size, timeline and email (`lib/redesign/hiringBrief.ts`).
- "Call us" and "Book a call" keep the previous page's phone and Calendly links (Contact in the prototype).
- The "Prefer to talk first" band is centred in its section; Figma has it on the top edge on desktop.
- The previous page's "What happens next" steps aren't in Figma. No lead popup here, as on Contact.

**Figma timelines.** Clipboard captures include them: `KEYFRAME_TRACK` / `KEYFRAME` nodes, linked from each layer's
`parameterConsumptionMap`, times in microseconds. Keyframes at time 0 have no `timelinePosition`. Every page
and shared frame has been checked (2026-12-23): Home, Agency, Company, Global Talentz, Get Talentz, PDP, Internship
and Pricing have one. In Figma, a frame with a timeline shows Static / Animated under Export.

## PDP (`/professional-development-programme`)

Desktop 461:7760 (1440×6323, exact), mobile 1036:26087 (390×8983; ours is 8886, mostly because the Highlights heading
takes three lines, not four). Built in `components/redesign/pdp/`.

- "4 easy steps" runs Figma's timeline: keyframes `pd-*` in globals.css, values in `Steps.tsx`. Each card has its own
  `Play` (`components/redesign/Play.tsx`, shared with Global Talentz), so it also starts on short landscape screens.
- Figma has no hero motion: the cards rise in and lift on hover.
- **Applications are closed**, as on the previous page, so every Apply button opens that message (`Dialogs.tsx`). In
  Figma they go to Contact. To reopen, change `Open which="apply"` to a link.
- "What is PDP" and the round play button show the previous page's five participant interviews.
- FAQ answers 2, 3 and 5 are placeholders in Figma; ours come from the previous page (`data.ts`). To be confirmed.
- "Words from past participants" has client quotes in Figma, not participant ones. To be decided.
- Moved from Figma: the hero's left column is 20px higher (it was cut off), the group photo shows the faces, the
  recording bars clear the timer, and all four mobile photos fill the width.
- White text on the pale end of the orange background is hard to read (as in Figma). To be decided.
- No lead popup: it asks for hiring enquiries.

## Internship (`/internship`)

Desktop 478:7938 (1440×6438, exact), mobile 1036:28304 (390×8834; ours is 8872). Built in
`components/redesign/internship/`.

- "More than an internship" and "Three simple steps" run Figma's timeline: keyframes `it-*` in globals.css, one `Play`
  per card.
- **Applications are closed**, as on the previous page. The hero form is shown but disabled and says so, and every
  Apply link and department row scrolls to the "Applications closed" section (`#apply`).
- To reopen, the form needs more than Figma draws: `/api/internship` also requires a CV, course, two department choices
  and three written answers.
- "Learn more" scrolls to the programme section. In Figma it opens the PDP page.
- `public/redesign/internship/doodles.svg` is one 1440px tile, repeated sideways on wide screens.
- Changed from Figma: the star's eyes are centred, mobile form labels are 12px (9.8px in Figma), the mobile eyebrow is
  above the heading, and the two hero tabs are fully rounded on mobile.
- White text on the orange card and orange text on the white card are low contrast, as in Figma. To be decided.
- No lead popup: it asks for hiring enquiries.

## Pricing Model (`/pricing-model`)

Desktop 632:21817 (1440×5373, exact), mobile 1036:30002 (390×9444; ours is 9277). Built in
`components/redesign/pricing/`.

- The hero cards run Figma's timeline: keyframes `pr-*` in globals.css, values in `Hero.tsx`. Same on mobile, starting
  when the cards come into view.
- "Hire Now" opens the request form with the role filled in (`HireNow.tsx`, through `lib/redesign/hiringBrief.ts`).
- Changed from Figma: "Hire Now" buttons line up across a row, the hero text starts under the logo (15px further right),
  the mobile label is above the heading, the heading lines have no gaps between them, and the mobile rate cards
  alternate left and right as on desktop. A few small greys are slightly darker so they can be read.
- Deployment times disagree and are kept as they are: "under 48 hours" in the hero, "within 2 weeks" on the Call Center
  card and in the page description, "within 7 days" elsewhere on the site. To be decided.
- `components/redesign/Icon.tsx` (Figma's Linear icons) is shared with Internship.

## Real photos (2026-12-30)

The designer replaced the AI-generated photos in Figma with real ones. Ours were re-exported with Figma's crops.

- Changed: the hero photos on Home, Hire Talentz, the six industry pages, Our Solutions, Agency, Company, Global,
  Success Stories, Resources, Get Talentz, PDP, Internship and Pricing, plus the Hire Talentz tiles and industry avatars.
- Home: people are now transparent cut-outs, the dots moved to Figma's new spots, and each slide has its own wash colour.
  Technology's laptop is cut off in the source photo, so its edge fades out on wide screens.
- Agency: the "Dedicated account manager" dot moved to y 432.
- Unchanged in Figma, so unchanged here: story and article cards, review avatars, role cards, talent profiles, vetting
  faces, PDP highlights and steps, testimonials, pricing roles.
- Not applied: Figma's Blog post images (ours come from Sanity) and Leadership stock photos (ours are the real team).
- Changed from Figma: the card over the Home photo on phones sits 60px lower, off the faces.

## Hire Talentz phone hero (2026-12-30)

Below 1024px the hero no longer follows Figma's mobile frame: its side cards were cut off on the right and the tabs
wrapped into a tall block past the photo. It now mirrors the desktop: active card in the centre with a neighbour either
side (tap or swipe to change), and one row of tabs that scrolls to keep the active one in view.
