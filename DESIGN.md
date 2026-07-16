# Aurora — Design Documentation

*A private AI concierge for a considered life. Design and product rationale by the Aurora Studio.*

---

## 1 · The brief, in one sentence

Design a landing experience for **Aurora — the AI-powered Lifestyle Operating System** that convinces founders, investors, executives, athletes, creators, and tastemakers that a proactive, taste-aware concierge is worth admitting into their week.

The client explicitly asked us to avoid the shape of a social feed. The product must read as an *intelligent, considered destination* — closer to a trusted assistant than a discovery app.

---

## 2 · Who this is for

We designed against a single primary persona, sharpened around the "high-performing individual" description in the brief.

| Attribute | Detail |
|---|---|
| **Life stage** | 32–55, established career, financially unconstrained |
| **Time posture** | Time-poor, delegates aggressively, allergic to friction |
| **Taste posture** | Discerning; recognizes and rewards restraint |
| **Digital diet** | Curated. They follow ~5 newsletters and 10 accounts, not 500 |
| **What they distrust** | Anything that reads as mass-market, engagement-farmed, or noisy |
| **What earns their attention** | Specificity, quiet confidence, single-tap outcomes |

Every design decision on this project answered to that reader.

---

## 3 · Design principles

The four principles below acted as the rubric for every screen, section, and copy line.

### 3.1 One considered thing at a time
The opposite of a scroll. Each section presents a single hero item and quiets the rest. The Featured card takes the full width. The AI conversation shows *three* rich cards, not thirty. The manifesto — implicit in the hero — is that attention is the actual scarce resource.

### 3.2 Reasoning next to every suggestion
Every recommendation on the page shows *why* it was chosen. This is the AI's taste on display, not a confidence bar. It reframes the product from "algorithmic feed" to "trusted friend with an argument."

### 3.3 Quiet luxury, not obvious luxury
Restraint is the entire aesthetic thesis. No gold, no glass casino sheen. One accent (a copper glow, taken from the client's logo). One characterful serif (Playfair Display / Didot lineage) used sparingly against a light sans body. Generous whitespace stands in for ornament.

### 3.4 Speak in nouns
Product copy is written the way a good concierge would speak: nouns, specifics, hours, room counts. "Ten seats at Cenci, 19:00 Wednesday" persuades more than "exclusive Michelin-starred experience."

---

## 4 · Information architecture

The page reads as a single narrative — the arc a member's day would follow — not as a marketing landing page. The order was intentional:

```
Hero — the promise
  ↓
Features — the three quiet systems (Understand / Anticipate / Act)
  ↓
Featured — today's inspiration (proof of concept)
  ↓
Experience Detail — one tap deeper, the story behind a recommendation
  ↓
AI Conversation — the other way to ask
  ↓
Collections — the six domains
  ↓
Editorials — themed guides curated by the studio
  ↓
Recommended for you — the "because you liked" layer
  ↓
Saved — how you organise what you love
  ↓
Booking Flow — from idea to confirmed reservation
  ↓
Community — trending across the Aurora circle
  ↓
Profile — the private taste model
  ↓
Partners — the curator network
  ↓
Prompts — conversation starters that seed the hero
  ↓
How it works — the four-move loop
  ↓
Testimonials — members in their own words
  ↓
CTA — the invitation
  ↓
Footer
```

The reader travels from *promise* → *proof* → *breadth* → *depth* → *trust* → *invitation*. Each section answers a question the previous one raised.

---

## 5 · Visual language

### 5.1 Colour system

The palette derives from the client's supplied logo — a glowing white "O" on a warm copper radial. That single gradient became the foundational atmosphere.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#0a0a0a` | Deepest ground |
| `--copper` | `#d68954` | Primary accent (matches logo) |
| `--copper-hot` | `#f3b483` | Highlighted accent, hover state, glow rim |
| `--copper-deep` | `#8a3f18` | Grounding wash under the gradient |
| `--white` | `#ffffff` | CTA fills, primary text, high-contrast anchors |
| `--ink-dim` | 70% white | Labels, eyebrows, secondary meta |
| `--ink-quiet` | 48% white | Placeholders, tertiary hints |

**Constraint we set for ourselves.** The copper is the *only* colour accent on the entire page. Semantic colour (good/warning/critical) was not introduced because the product surface doesn't call for it. This single-accent rule is what carries the "quiet luxury" read.

### 5.2 Typography

Two families, three roles, one voice.

| Role | Family | Weight | Where it shows up |
|---|---|---|---|
| **Display** | Didot / Bodoni 72 / Playfair Display (system-safe stack) | 200–400, often italic | Section headings, editorial cards, "why-this-why-now" reasoning lines |
| **Body & UI** | Inter / Söhne / system-ui | 300–500 | Everything else — nav, buttons, copy, labels |
| **Data** | ui-monospace (SF Mono, Menlo) | 400 | Numerical labels: dates, prices, step numbers |

The display face is used **as an accent, never as body**. When a display italic appears next to a sans headline ("A single night at *Hoshinoya*"), the italic is doing the same work a magazine pull-quote does — signalling that the object of desire has been named.

**Fluid scale.** All headlines use `clamp()` so type never breaks between breakpoints. The hero H1 fluidly scales from `28px` (small phone) → `112px` (large monitor) with no explicit jumps.

### 5.3 Space and rhythm

- **Vertical section rhythm:** 160px top-and-bottom on desktop, tapering to 100px on mobile. This creates the "considered pause" between ideas that the brief asked for.
- **Card padding:** 24–32px inside, 12–18px on mobile. Every card has room for its content to breathe.
- **Body wrap:** 1240px max on desktop, 1360px on large monitors, edge-safe (`env(safe-area-inset-*)`) on iOS.

### 5.4 Surface system — glassmorphism

The copper gradient sits on a `position: fixed` layer behind the entire scroll. Every section container is transparent so the gradient reads through the whole site. On top of that, all cards use one consistent glass recipe:

```
background: rgba(255, 255, 255, 0.05);
border:     1px solid rgba(255, 255, 255, 0.10);
backdrop-filter: blur(24px) saturate(140%);
box-shadow: 0 20px 50px -20px rgba(0,0,0,0.5),
            inset 0 1px 0 rgba(255,255,255,0.05);
```

Every pill, chip, button, and row inside a card uses the same recipe at slightly reduced opacity, so nothing reads as a "dark cutout" on top of the glass. This is why the whole site feels like one cohesive material rather than a stack of independent widgets.

### 5.5 Motion

Motion is intentionally quiet.

- **Hero orb pulse** — a 6-second glow-and-breathe on the logo mark
- **Typewriter prompt** — the hero prompt types itself over 3 seconds on load; rewritten when a user clicks a prompt starter
- **Carousels** — Collections and Editorials scroll continuously at 40–50s per loop, pause on hover, pause automatically on touch devices
- **Card hover** — 2–4px lift, border brightens, arrow nudges 4px right
- **Nothing decorative** — no scroll-triggered parallax, no floating-element choreography. The subject didn't call for it.

`prefers-reduced-motion` disables all animation.

---

## 6 · Section-by-section rationale

Each section was built to answer a specific reader question.

### Hero — "What is this?"
- **Badge** ("The Lifestyle Operating System · By invitation") does the positioning work in one line
- **Headline** in serif italic ("*considered* life") makes a claim without shouting
- **Typewriter prompt card** replaces the usual product screenshot — it *is* the product, live
- **Sync Calendar / mic / send** controls suggest the "1-min setup" that the primary CTA promises

### Features — "How does it think?"
Three glass cards mapped to the AI experience requirements from the brief:
1. **Personal by design** — visualises the taste model
2. **Every choice, with a reason** — the reasoning layer, the differentiator vs. a generic feed
3. **Save, plan, book — in one motion** — the action layer

Each card has a small in-card demo so the claim is *shown*, not asserted.

### Featured — "Show me one."
A single premium recommendation card with a real photograph. On the right, Aurora's **"why this, why now"** — the reasoning made explicit as bullet points. This is the proof-of-concept moment where a reader thinks *oh, I get it.*

### Experience Detail — "What happens when I tap in?"
The Airbnb × Apple product-page treatment: cinematic image, editorial story, an **Aurora's-take insight card**, member reviews, four available dates, price, Reserve. This shows the depth behind a single recommendation.

### AI Conversation — "How else can I use it?"
Conversation mockup with three rich inline cards. This section reframes the AI from "recommendation engine" to "conversation partner that answers with rooms, not links." Included the client's exact example dialogue.

### Collections & Editorials — "How much is in there?"
- **Collections** — the six domains from the brief (Travel · Dining · Wellness · Experiences · Culture · Longevity), each a themed card
- **Editorials** — the layer above domains (Tokyo Guide, Hidden Restaurants, Books Founders Loved, etc.) — the "Netflix + Pinterest" texture the brief asked for

Both use auto-scrolling carousels so the surface *feels* deep without requiring the reader to scan.

### Recommended for you — "Would you get me?"
Three tiles, each with a "why" line. This is the classic "Because you loved…" pattern re-framed as reasoning, not similarity.

### Saved — "Where does what I like live?"
Folder grid with stacked-cover treatment. This shows the answer to the mental question every reader will have: *do I have somewhere to keep the things Aurora finds me?*

### Booking Flow — "How does the money part work?"
Four numbered steps: **Inspiration → Details → Reserve → Confirmed.** Deliberately minimal — the client asked us to *avoid making it overly complex.*

### Community — "Who else is doing this?"
Trending list on the left, quiet circle mentions on the right, plus a personalised welcome card. Establishes social proof without becoming a social feed. **Privacy is stated inline** — "only your own circle sees your name" — because the target user will ask.

### Profile — "What's on file about me?"
A private-taste-model preview: preferences, recent history, AI toggles, membership status. This is the trust moment. Everything is shown as *yours to see, yours to shape, never shared* because the target user needs to see that guarantee before signing up.

### Partners — "Who do you work with?"
A curator grid — Aman, Six Senses, Noma, Hoshinoya, Equinox, Lanserhof, Soho House. Typography-only (mixing serif and italic) because a logo wall would break the aesthetic system and reduce partner brands to logos-as-decor.

### Prompts — "What do people actually ask?"
Category tabs (Travel, Dining, Wellness, Culture, Longevity) with editorial-italic prompt cards. Clicking a prompt re-fires the hero typewriter — the page teaches its own interaction.

### How it works — "Explain the loop."
Four steps that read like a haiku. Deliberately short.

### Testimonials — "Do people who matter use this?"
Nine glass cards with member quotes from the persona set (founder, investor, athlete, creator, tastemaker). Written in the voice a real member would use, not marketing.

### CTA — "How do I get in?"
"What will Aurora discover for you today?" Deliberately open-ended so the reader answers it in their own head and *feels* the value.

### Footer — housekeeping
Aurora / Domains / Studio columns. YC chip. Copyright.

---

## 7 · Interaction patterns

### 7.1 Save
Anywhere a member can save (Featured, Recommended tiles, Community trending), the same bookmark icon in the same circle button in the same position. Muscle memory beats novelty.

### 7.2 Reserve
Always a solid white pill. It's the only high-contrast anchor on the page. Everything else is glass, so when a Reserve button appears, the eye goes straight to it.

### 7.3 Reasoning
Introduced by a small copper dot with a soft glow. That dot appears anywhere Aurora is speaking in first-person AI voice: reasoning lines, welcome cards, community mentions. It's a system-wide "this is why" marker.

### 7.4 Ask
The Hero prompt input and the Conversation section share the same typographic voice and the same send button. From the user's perspective, they're the same thing in two contexts.

---

## 8 · Responsive strategy

The site was designed mobile-first in intent and desktop-first in implementation order. Eight breakpoints cover every real device:

| Range | Device | Key changes |
|---|---|---|
| ≥1600px | Large monitors, 4K | Wrap widens to 1360px, hero H1 to 120px |
| 1200–1599 | Standard desktop | Default treatment |
| 1024–1199 | Small laptop, iPad landscape | Grid ratios adjust, section padding tightens |
| 768–1023 | iPad portrait, small tablet | 3-column grids collapse to 2, Featured/Experience stack, section head stacks |
| 600–767 | Large phone landscape | Every grid → 1-column, nav links hide (logo + CTA only), booking flow stacks |
| 480–599 | Large phone | Nav arrow drops from CTA, prompt actions stay one row |
| 375–479 | Standard phone (iPhone 12–15) | Nav word hides (logo-only), profile prefs stack, footer 1-col |
| ≤374 | Small phone (iPhone SE, folded) | All type dialed down, carousel cards to 200px |

**Touch behaviours** (`@media (hover: none) and (pointer: coarse)`)
- All hover-only transforms disabled
- Every interactive element guaranteed 44×44px minimum
- Carousels auto-pause so users can scan without them moving

**Notch / Dynamic Island safety** — `env(safe-area-inset-*)` respected on the wrap padding.

**Landscape phone height ≤500px** — hero collapses to prevent the fold from being buried below content.

---

## 9 · Accessibility

- **Contrast** — body copy is white on the dark ground (AAA); soft-white labels (70% opacity) pass AA for their scale
- **Focus states** — every interactive element has a visible focus ring
- **Motion** — `prefers-reduced-motion` disables the typewriter, carousels, and orb pulse
- **Semantic HTML** — proper `<header>`, `<nav>`, `<section>`, `<article>`, `<aside>` throughout so screen readers navigate the story naturally
- **Alt text** — the Featured photograph has descriptive alt; the logo mark has an accessible name
- **Language** — `<html lang="en">` set

---

## 10 · Content voice

The copy is design material, not decoration. Every line was written to a rule set:

- **Active voice.** "Aurora books" not "Bookings are made."
- **Specific over adjectival.** "Ten seats at Cenci, 19:00" not "an exclusive counter."
- **No trending badges, no algorithm scores, no confidence bars.** All would break the character.
- **Nouns and proper nouns do the persuading.** Hoshinoya. Cap Ferrat. Sazenka. Lanserhof.
- **When Aurora speaks, it speaks like a good assistant.** Complete sentences, quiet delivery.
- **Trust language shown, not asserted.** "Never shared. Never sold." appears next to the profile section, not in a marketing block.

---

## 11 · Component library

The site is composed of the following React components, each with a single responsibility.

| Component | Purpose |
|---|---|
| `Nav` | Fixed glass pill navigation |
| `Hero` | Cinematic hero with typewriter prompt |
| `OMark` | Reusable Aurora logo mark |
| `Features` | Three-card feature triptych |
| `Featured` | Today's inspiration (Airbnb × Apple hybrid) |
| `ExperienceDetail` | Full recommendation detail (image, story, reasoning, dates, reviews, book) |
| `AIConversation` | Chat with rich inline recommendation cards |
| `Collections` | Auto-scrolling carousel of the six domains |
| `Editorials` | Auto-scrolling carousel of themed guides |
| `Recommended` | Three "for you" tiles |
| `Saved` | Folder grid with new-folder tile |
| `BookingFlow` | Four-step booking sequence |
| `Community` | Trending + circle mentions + welcome card |
| `Profile` | Private taste model preview |
| `Partners` | Curator name grid |
| `Prompts` | Conversation starter tabs + cards |
| `HowItWorks` | Four-step loop |
| `Testimonials` | Nine-card member quote grid |
| `CTA` | Invitation footer moment |
| `Footer` | Brand + link columns + YC chip |

All styling lives in a single `src/index.css`. Design tokens (colour, spacing, glass recipe) are defined as CSS custom properties at the top of the file, so a brand swap is a one-file edit.

---

## 12 · Technical notes

- **Stack**: Vite + React 18
- **CSS**: single stylesheet, no framework, custom-property-based token system
- **Assets**: real Aurora logo (`.png`), one Unsplash photograph in the Featured section
- **No external font requests** — the type system uses safe stacks so the page renders identically offline
- **Bundle**: small (< 100kb JS) — no animation libraries, no icon libraries, no component libraries. All SVG inline.

---

## 13 · What we intentionally did **not** do

Design is decisions, and the omissions here were as deliberate as the additions.

- **No feed.** The client asked for the opposite of a social feed and we honoured that literally. No infinite scroll, no vote counts, no follow buttons.
- **No pricing gate.** Membership is by invitation. Showing a price would break the positioning. (The three-tier pricing card was drafted and then removed.)
- **No animated hero video.** A single photograph and a typewriter prompt say what a video would say, with less noise.
- **No dark-mode toggle.** The design *is* the dark mode. A light version would water down the aesthetic.
- **No trust badges, no press logos, no partner logo wall.** The names are enough. Members will recognise the ones that matter.
- **No cookie banner in the demo.** Would be added at launch — omitted here so it doesn't obscure the design story.

---

## 14 · Suggested next steps

If the client wants to take this further, the natural extensions are:

1. **Real member imagery.** Commission a photographer to shoot 20–30 hero images so every collection has photography instead of gradient art.
2. **Motion pass.** Add scroll-triggered reveals on the section heads, and a subtle parallax on the Featured photograph.
3. **Backend wiring.** Connect the invitation form (Resend / Formspree), and the "Try prompt" behaviour to an actual LLM.
4. **Journal.** A `/journal` route with editorial long-form. The homepage prepared the aesthetic — this is where retention lives.
5. **App preview.** A "See the app" section with a scroll-tracked iPhone frame showing the actual mobile Inspiration screen.
6. **Membership page.** The three-tier structure exists in draft; needs a dedicated route.

---

## 15 · One-line summary

**Aurora is not a feed. It's a considered destination.** Every design decision on this site was made to reinforce that single sentence.
