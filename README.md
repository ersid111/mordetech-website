# MordeTech Solutions — website

Next.js 16 (App Router) + TypeScript + Tailwind. Every page is generated as
static HTML at build time; only the lead API runs on demand.

```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
npm run check          # typecheck + lint + tests
```

## Why it is built this way

The previous site rendered itself in the browser from a template that shipped to
every visitor. That single decision produced most of its defects: raw `{{ token }}`
placeholders in the served HTML, duplicated DOM in crawl output, in-page anchors
that resolved to a hidden copy of the page, and content invisible to anything
that does not execute JavaScript.

Server rendering removes that class of problem rather than patching instances of
it. A placeholder cannot reach the browser because the HTML is finished before it
is sent.

## Layout

```
src/
  app/            routes; each folder is a URL
    api/lead/     form submission endpoint (the only server-rendered route)
  components/     Header, Footer, LeadForm, RoiCalculator, InspectionCell, SignalChain, ui
  content/        all copy and business facts — edit here, not in components
  lib/            nav model, SEO helpers, validation schema, ROI calculation
legacy/           the previous static site, kept for reference, never deployed
tools/qa/         audit scripts (link, contrast, interaction, performance)
```

## Editing content

Everything a non-developer would change lives in `src/content/`:

| File | Contains |
|---|---|
| `site.ts` | Phone, email, address, founder, company facts |
| `solutions.ts` | The four solution pages: copy, capabilities, stack, FAQs |
| `industries.ts` | The six industry pages |
| `case-studies.ts` | Case studies, including result and approval status |
| `types.ts` | The shape each of the above must follow |

Adding an industry means adding one object to `industries.ts`. The page, the
navigation entry, the sitemap entry and the schema all follow automatically —
there is no second place to update.

### Publishing a case-study result

Results are withheld by default. A number appears only when it is both verified
and sourced:

```ts
results: [
  { value: '94%', label: 'Reduction in defect escape rate',
    verified: true, source: 'Customer QA report, March 2025',
    note: 'Approved by email 12 Mar 2025' },
],
clientApproved: true,
```

`publishableMetrics()` filters out anything missing `verified` or `source`, so
forgetting to confirm a figure means it does not render — rather than rendering
unconfirmed. This is deliberate: the previous site published figures with no
sample size, period or sign-off.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `LEAD_WEBHOOK_URL` | Yes, for the form to deliver | Any endpoint accepting a JSON POST: a Formspree form, a CRM webhook, or your own handler |

Set it in Vercel under Settings → Environment Variables. **Until it is set the
form validates and then tells the visitor it is not connected, directing them to
WhatsApp or email.** It never reports success for a message that went nowhere.

You already have a Formspree account — `legacy/careers.html` posts to form
`xlgoyvzn`. Create a second form there for sales enquiries so applications and
leads stay separate, and use its URL here.

## Design system

The shared palette lives in `tailwind.config.ts`. The inspection illustration uses its own sensor colours.

| Token | Use |
|---|---|
| `ground` / `ground-raised` / `ground-edge` | Deep navy foundation for dark sections |
| `paper` / `paper-raised` / `paper-edge` | Layered navy reading surfaces |
| `ink` / `ink-soft` / `ink-muted` / `ink-invert` | Text, in descending emphasis |
| `action` / `accent` | Cyan fills with navy text and cyan links on dark surfaces |
| `copper` | Figures and data only — never chrome. `copper-light` on navy |
| `signal-ok` / `signal-warn` / `signal-crit` | State, kept separate from the accent |

Type: Archivo (display), Source Sans 3 (body), IBM Plex Mono (data labels), all
self-hosted at build time by `next/font`.

Sample pages are checked for text contrast by
`tools/qa/contrast.mjs`. Changing a colour means re-running it.

## AI vision demo

Use **Try AI vision** on the homepage to inspect a clear part, a blocked bore or a chipped rim.
**Show on line** passes the classification to the animated PLC and IoT display.
The three-nearest-neighbours classifier in `src/lib/vision.ts` compares two image
features with 24 synthetic references. It runs locally and only demonstrates
these synthetic examples. It has no connection to a real camera or control system.

## Factory scenes

The homepage opens with three manually selected scenes in FactoryHero.tsx.
A canvas draws sparks over the welding arc. CSS animates the status LEDs
and inspection beam on the other slides. The scenes pause off screen and
respect reduced motion. The photographs are generated illustrations.
The AI vision button and the inspection section open the same interactive demo.

## Industrial inspection animation

The homepage uses an illustrative AI-generated factory scene. It depicts a
simulated inspection and does not represent a customer installation or a live
data feed. The logo uses a white tree on black with a white wordmark.

`src/components/InspectionCell.tsx` positions an SVG scan and animated data paths
over the 1536 × 1024 factory WebP. The eight-second animation covers scanning, AI inspection, PLC acknowledgement and an IoT dashboard update. Each of the four equipment controls links to a solution. Keep the photo, SVG viewBox and callouts aligned when
replacing the image. The animation pauses off-screen, on user request and under
reduced motion. SignalChain illustrates how a vibration sample reaches a
maintenance team. It plays once on entry and has a replay button.

## Deployment

Vercel detects Next.js from `vercel.json`. Push to `main` and it builds.
`.vercelignore` keeps `legacy/` and `tools/` out of the deployment — without it
every repository file is publicly served, which is how the previous site exposed
a stale Next.js export carrying outdated canonical tags.

## Redirects

Old URLs permanently redirect to their new homes in `next.config.ts`. Both extensionless and
`.html` forms are covered, so inbound links and search rankings survive.

| Old | New |
|---|---|
| `/ai-solutions` | `/solutions/ai-vision-inspection` |
| `/services` | `/solutions` |
| `/demo` | `/solutions/industrial-iot-oee` |
| `/case-study-1..3` | `/case-studies/<slug>` |
| `/news`, `/sustainability`, `/careers` | `/about` |
| `*.html` | extensionless equivalent |

## Quality gates

```bash
npm run check                                    # types, lint, 23 unit tests
node tools/qa/audit.mjs                          # links, headings, schema, redirects
node tools/qa/contrast.mjs                       # WCAG AA contrast
node tools/qa/interaction.mjs                    # form, calculator, keyboard, responsive
node tools/qa/vision.mjs                         # AI demo and controller outcomes
node tools/qa/anim.mjs                           # inspection, pause, replay, reduced motion
node tools/qa/share.mjs                          # regenerate the social preview after hero or logo changes
node tools/qa/perf.mjs                           # Core Web Vitals
```

The QA scripts need a running server and a Chromium binary:

```bash
npm start -- -H 127.0.0.1 -p 3500 &
CHROMIUM_PATH=/path/to/chrome node tools/qa/audit.mjs
```

## Outstanding content approvals

See `CHANGELOG.md` → "Claims removed pending verification". Several figures,
testimonials and certification claims from the previous site are not present
because they could not be evidenced. Each is listed with what is needed to
restore it.
