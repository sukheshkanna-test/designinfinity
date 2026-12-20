# Design-Infinity-2027 delivery

Production Next.js 15 App Router codebase for **Design Infinity** (Chennai, India). Built with TypeScript, CSS Modules, and Lenis smooth scrolling.

## Commands

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build   # production build & static pre-rendering
npm run start   # serve production build
```

## Routes & Structure

```
src/
  app/
    page.tsx              Home (Hero films, Across Rooms, Studio Proof, Client Marquee, Services, Index, Reviews, Journal, CTA)
    work/                 Works portfolio index & 22 project case-study pages
    services/             Architecture & interior design showcase
    journal/              Design journal index & 6 SEO editorial articles
    contact/              Dedicated project consultation desk & brief form
    careers/              Dedicated studio openings & application form
    sitemap.ts            XML sitemap (/sitemap.xml)
    robots.ts             Crawler rules (/robots.txt)
  components/
    home/                 HeroCarousel, AcrossRooms, FounderPortrait, Proof, ClientMarquee, ProjectGrid, Reviews
    services/             Services sticky scene (ArchScene & InteriorScene)
    cta/                  RoomCta configurator (RoomScene)
    contact/, careers/    Form validation & WhatsApp / mailto formatters (lib/enquiry.ts)
    layout/, site/, ui/   Header, MenuOverlay, MenuButton, Footer, Cursor, Loader, SmoothScroll
  data/                   projects.ts, posts.ts, reviews.ts, clients.ts, site.ts, media.json
public/
  media/                  Web-optimized hero videos (.mp4/.jpg), project galleries & client logos
  studio/                 Studio founder photography
scripts/
  build-media.mjs         Asset processor (`--hero` to rebuild hero highlights)
```
