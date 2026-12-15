# AQRO — website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · React Bits components (GSAP is used only by the depth carousel).

React Bits in use (sources in `src/components/reactbits/`, brand wrappers in `src/components/fx.tsx`):

| Component | Where |
|---|---|
| BlurText | Home hero headline |
| SpotlightCard | Home hero — spotlight behind the Meenakshi PNG |
| Folder | Home "Our services" (`ServiceFolders` in `ServiceSwitcher.tsx`) |
| SpecularButton | Every red CTA (`StarButton` in `fx.tsx`) |
| FlexCarousel | Web Development hero backdrop (uses web projects from `portfolio.ts`, sample posters until then) |
| TearTicket | AI Video Production hero |
| Prism | App Development hero backdrop |
| ReflectiveCard | About → founder cards |

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Routes

`/` · `/about` · `/services/creatives` · `/services/ai-video-production` · `/services/app-development` · `/services/web-development` · `/work` · `/contact`

## Adding portfolio projects

Open **`src/content/portfolio.ts`** — it has one list per service and a copy-paste example at the top.

1. Drop files into `public/portfolio/<service>/` (folders already exist).
2. Add an entry: `title`, `cover` (required) plus any of `client`, `year`, `description`,
   `video` (an .mp4 path or a YouTube/Vimeo link), `images` (extra images) and `url` (live site / store link).

Each project shows on its service page **and** on Work (with filters), and opens in a lightbox that plays the
video or flips through the images. Until a service has projects, its page shows three "coming soon" slots.

## Other content

| What | Where |
|---|---|
| Client logos | `src/content/data.ts` → `clients` (files in `public/clients/`) |
| Team | `src/content/data.ts` → `team` |
| Email / phone / location / socials | `src/content/site.ts` → `site.contact`, `site.social` |
| Service copy, offers, steps, FAQs | `src/content/site.ts` → `services` |
| Domain | `src/content/site.ts` → `site.url` |

## Contact form — EmailJS & backup integration

The contact form (`src/components/ContactForm.tsx`) integrates **EmailJS** (`@emailjs/browser`) via `src/lib/emailjs.ts`.

Set these in `.env.local` (or Vercel Environment Variables, see `.env.example`):

```env
NEXT_PUBLIC_SITE_URL=https://aqro.in
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
```

Template variables sent to EmailJS: `from_name`, `from_email`, `reply_to`, `phone`, `company`, `service`, `budget`, `message`, `to_email`, `site_url`, `submitted_at`.

Optional server-side backup (`/api/contact`):
- `CONTACT_WEBHOOK_URL` — JSON POST to Zapier / Make / Slack / a CRM, or
- `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (+ `CONTACT_FROM_EMAIL`) — email via Resend.

If neither is configured yet, visitors are offered a one-click pre-filled `mailto:` link and direct call buttons so no lead is lost.

## SEO & AI Discovery

- `/llms.txt` (`public/llms.txt`) — structured studio summary for AI crawlers and LLMs
- `/robots.txt` (`src/app/robots.ts`) — search and AI crawler directives referencing sitemap and `/llms.txt`
- `/sitemap.xml` (`src/app/sitemap.ts`) — XML sitemap of all public routes with priorities
- JSON-LD `Organization` + `WebSite` schema in `src/app/layout.tsx`

## Brand

- `public/brand/aqro-logo.svg` (blue + red, for light backgrounds) and `aqro-logo-reverse.svg` (white + red, for blue/dark), vectorised from the supplied logo. Favicon: `src/app/icon.svg`.
- Visual elements are built from the logo itself: the red corner mark (`Mark`), and the ring/stem/shoulder shapes in the hero (`Composition`). Service glyphs live in `src/components/Glyph.tsx`.
- Fonts (self-hosted): Sora for headings, Instrument Sans for body.
- All motion respects `prefers-reduced-motion`.

## React Bits components

Vendored in `src/components/reactbits/` (JS + CSS, with `.d.ts` types). Brand wiring lives in `src/components/fx.tsx`.

| Component | Where |
|---|---|
| Silk | Home hero, About hero, closing CTA on every page (`SilkBackdrop`) |
| StarBorder | Primary red CTAs — nav, hero, service heroes, CTA (`StarButton`) |
| LogoLoop | Clients on Home and About (`ClientLoop`) — fills from `clients` in `src/content/data.ts` |
| DriftWall | Backdrop of the Creatives hero (`CreativeWall`) |
| DepthCarousel | Creatives portfolio (`CreativeCarousel`) — click the front card to open the project |

Until real creatives are added to `portfolio.creatives`, the wall and carousel use the sample posters in
`public/placeholders/` (delete them once you have 6+ real projects). Until client logos are added, the loop shows
placeholder slots.
