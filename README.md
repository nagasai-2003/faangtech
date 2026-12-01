# faangtechlab.com

The FAANG Tech Lab landing page. Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP (scroll effects), Motion (animations), Lenis (smooth scroll).
It builds to a plain static website, so it can be hosted anywhere.

## Run it

```bash
npm install
npm run dev        # http://localhost:3100, updates as you edit
npm run build      # writes the finished website to /out
npm start          # serves /out locally to check the build
```

## Change the content (no coding needed)

Use the admin panel: **faangtechlab.com/admin** (on your laptop: `npm run dev`, then http://localhost:3100/admin/index.html, no login).
Everything on the site is there: placements, logos, video reviews, Google reviews, hero numbers, CEO video, courses, LMS tour, photos, team, FAQ, every heading, TalentQuest links/dates/rules, phone, email, address and SEO.

Full guide, including going live on Netlify: **[ADMIN.md](ADMIN.md)**.

The content itself lives in `content/*.json`. Photos and videos live in `public/media/` (admin uploads go to `public/media/uploads/`).

## Leads and tracking

Copy `.env.example` to `.env.local` and fill in what you use. All of it is optional.

- **Demo form.** With no setting, a booking shows a "Confirm on WhatsApp" button that opens WhatsApp with the student's details filled in. To also receive every booking by email, create a free access key at web3forms.com and set:
  ```
  NEXT_PUBLIC_LEAD_ENDPOINT=https://api.web3forms.com/submit
  NEXT_PUBLIC_LEAD_ACCESS_KEY=your-key
  ```
  Any endpoint that accepts a JSON POST works (Formspree, a Google Apps Script that writes to a Sheet, or your LMS later).
- **Google Analytics 4**: `NEXT_PUBLIC_GA_ID=G-XXXXXXX`
- **Meta Pixel** (Facebook/Instagram ads): `NEXT_PUBLIC_META_PIXEL_ID=...`

Events sent on every important tap: `cta_demo`, `generate_lead` (Meta: Lead), `contact_whatsapp` and `contact_call` (Meta: Contact), `view_video`, `view_placement`, `exit_nudge_shown`. Each carries `where` (hero, nav, wall, mobile_bar …) so you can see which section converts.

Rebuild after changing `.env.local`.

## Deploy

Hosted on **Netlify** (settings in `netlify.toml`: build `npm run build`, publish `out`). Every push, and every save in the admin panel, rebuilds and goes live in about 1–2 minutes. Step-by-step setup, including the admin login and the domain: [ADMIN.md](ADMIN.md#put-it-online-one-time-setup-about-20-minutes).

Keep the old site's files backed up until you've checked the new one live.

## Page structure

`app/page.tsx` lists the sections in order. Each section is one file in `components/sections/`. To move or remove a section, change that list.

Order (built for attention and conversion): Hero with placed faces → Company logos → Placement wall → Student video stories → CEO message → Path to placement → Placement team → Demo class and booking → LMS tour → Courses → Campus tour → Mentors → Gallery → Reviews → FAQ → Final call to action. On phones, a Call / WhatsApp / Free demo bar stays at the bottom.

## Wording note

The page says **"100% placement assistance"**, never "100% placement", and the footer and FAQ say what assistance covers. Keep it that way: a flat placement guarantee is what India's advertising regulator (ASCI) acts on.
