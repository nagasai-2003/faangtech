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

All text, numbers, people and photos live in three files in `data/`. Edit them, save, rebuild.

| What | Where |
|---|---|
| Phone, WhatsApp, email, address, top batch strip, hero numbers, CEO quote and video, demo-class video | `data/site.ts` |
| Placement wall (faces, packages, companies) | `data/placements.ts` |
| Company logos, student video stories, placement team, mentors, path steps, courses, LMS tour, campus photos, gallery, reviews, FAQ | `data/content.ts` |

Anything still marked `sample: true` shows a small yellow "sample" tag on the page. Remove the tag when you put real data in.

### Add a placed student
1. Put a square photo (at least 600×600) in `public/students/`, e.g. `public/students/ravi-teja.jpg`.
2. Add one line to `data/placements.ts`:
   ```ts
   { name: "Ravi Teja", photo: "/students/ravi-teja.jpg", company: "Infosys", companyLogo: "/logos/infosys.svg", package: 6.5, course: "Java FS", year: 2026, degree: "B.Tech CSE, 2025" },
   ```
   Optional: `video` (a YouTube id of their clip), `offer` (an offer-letter image with personal details blurred), `story` (one or two sentences).
3. The highest package automatically becomes the big card. Filters for course and year build themselves.

Only add students who agreed to be shown.

### Company logos
Put logo files (SVG, or PNG with a transparent background) in `public/logos/` and fill in `logo` for each company in `data/content.ts`.

### Videos (CEO message, demo class, student stories)
Upload to YouTube (unlisted is fine). Copy the id from the link (`youtube.com/watch?v=THIS_PART` or `youtube.com/shorts/THIS_PART`) into `youtubeId`. Until then, the play button shows a "video coming soon" screen.
Videos only load when someone taps play, so the page stays fast on mobile data.

### LMS screenshots
The LMS tour uses built-in mock screens. To show a real screenshot, put it in `public/img/` and set `image: "/img/your-file.png"` on that feature in `data/content.ts`.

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

`npm run build` produces `/out`. Any of these works:

- **Vercel or Netlify (recommended)**: connect the GitHub repo, build command `npm run build`, output folder `out`. Every push goes live.
- **Your current host**: upload the contents of `out/` to the site's public folder, replacing the old files.

Keep the old site's files backed up until you've checked the new one live.

## Page structure

`app/page.tsx` lists the sections in order. Each section is one file in `components/sections/`. To move or remove a section, change that list.

Order (built for attention and conversion): Hero with placed faces → Company logos → Placement wall → Student video stories → CEO message → Path to placement → Placement team → Demo class and booking → LMS tour → Courses → Campus tour → Mentors → Gallery → Reviews → FAQ → Final call to action. On phones, a Call / WhatsApp / Free demo bar stays at the bottom.

## Wording note

The page says **"100% placement assistance"**, never "100% placement", and the footer and FAQ say what assistance covers. Keep it that way: a flat placement guarantee is what India's advertising regulator (ASCI) acts on.
