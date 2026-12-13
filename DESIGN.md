# Design Direction: Portfolio Mochamad Faizal Aditya Pratama

## Reading & Dials
Reading this as: personal portfolio for hiring managers and IT leads, in a calm editorial technical style, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

- **ENERGY 2 (Balanced):** Clear typographic hierarchy and a soft sky-blue framing band on Hero and Contact, without loud gradients or decorative clutter.
- **RHYTHM 2 (Consistent with deliberate breaks):** Sections alternate composition rather than repeating identical card grids: asymmetric Hero with summary spec-sheet, portrait + editorial prose About, borderless 3-column Skills table, structured chronological Experience timeline with category filter, horizontal Education rows, featured-first Credentials layout, and flat 2-column Contact split.
- **MOTION 2 (Interactive transitions, owner preference):** Tactile click pop & ripple feedback on navbar, buttons, and filter tabs, smooth anchor scroll (700–1050ms), staggered filter entry, and synchronized light/dark theme transition with rotating sun/moon icon. *(Owner override on R-39: `prefers-reduced-motion` gating removed per explicit user request so interactive animations always play regardless of OS visual-effects settings.)*

## Identity & Motif
- **Subject:** Mochamad Faizal Aditya Pratama, IT Support and S1 Sistem Informasi graduate (Malang, East Java).
- **Identity motif:** Crisp off-white paper surfaces framed by a soft sky-blue band (`#eaf3fc` in light, `#131e2e` in dark) with gentle curved top/bottom transitions on the bookend sections (Hero and Contact) and numbered section indices (`01.` to `06.`) in sentence case.

## Palette (WCAG AA Verified)
Core palette: neutral slate paper + ink, with one deliberate sky-blue accent.

### Light Mode
- Page / Tinted / Hero band: `#f9fbfd` / `#f2f6fb` / `#eaf3fc`
- Surface / Soft surface: `#ffffff` / `#f5f9fd`
- Text primary / secondary / muted: `#141d29` / `#4a596c` / `#526275` (5.90:1+ on all light surfaces)
- Accent blue / hover / soft tint / ink: `#2563a6` (6.15:1 with white, 5.48:1 on hero) / `#1d508a` / `#e7f2fc` / `#1e4e7c`
- Error text: `#b42323` (6.19:1+ on light surfaces)

### Dark Mode
- Page / Tinted / Hero band: `#0f141c` / `#131a24` / `#131e2e`
- Surface / Soft surface: `#18212d` / `#1e2938`
- Text primary / secondary / muted: `#ecf2f9` / `#a5b5c8` / `#93a4b8` (5.77:1+ on all dark surfaces)
- Accent blue / hover / soft tint / ink: `#7ab8f0` (8.60:1 with `#0e1621`) / `#90c5f4` / `rgba(122, 184, 240, 0.14)` / `#b8dcfa`
- Error text: `#f58a8a` (6.22:1+ on dark surfaces)

## Typography
- **Headings:** `Plus Jakarta Sans` — geometric warmth with sharp legibility for Indonesian headings and names.
- **Body:** `IBM Plex Sans` — engineered technical-editorial clarity suited to IT Support, networking, and systems documentation; avoids the default `Inter` look.
- **Case & tracking:** Sentence case on labels and section indices; no wide-tracked uppercase labels.

## Decision Log (R-31)
- **Why sky-blue bookends only:** Frames the opening introduction and closing contact form so the reader feels clear entry and exit points without tinting every section heavily.
- **Why light default with dark toggle:** Hiring managers typically review portfolios in daylight office settings, while technical reviewers often prefer dark mode; both themes are maintained to WCAG AA.
- **Why borderless Skills columns & timeline Experience:** Avoids copy-paste boxed cards and reflects real content structure (competency pillars vs. chronological work history).
- **Why minimal inline icons:** Icons appear only on functional controls (theme toggle, menu, download CV, external link, send) where they clarify action, not as decorative boxes above text blocks.
- **Why glassmorphism only on scrolled navbar:** Single elevated navigation bar keeps page context subtly visible while scrolling without turning content cards into glass.
