# FAANG Tech Lab admin panel

One place to change everything on faangtechlab.com and the TalentQuest page: **faangtechlab.com/admin**.
No code. Edit a field, press **Publish**, and the live site updates in about 1–2 minutes.

---

## What you can change, and where

| Admin section | Screen | What it controls |
|---|---|---|
| **1 · Placements & reviews** | Placed students | Every card on the placement wall: name, photo, company, logo, package (LPA), course, year, degree, story, offer letter, YouTube clip |
| | Company logos | The two scrolling logo rows |
| | Student video reviews | The vertical video cards (upload MP4 or paste a YouTube id), cover image, name, quote, order |
| | Google reviews & rating | The 4.9 ★ box, review count, and each review card |
| **2 · Homepage** | Top announcement strip | The blue strip at the very top: on/off, text, highlighted part, link text |
| | Hero & numbers | Badge, the two headline lines, the yellow word, paragraph, button labels, big photo, photo label, the 4 number boxes, and the minimum LPA for the rotating student cards |
| | CEO message & demo class videos | CEO name, role, photo, quote, video (file or YouTube), cover, vertical on/off; demo class video |
| | Path to placement | The 6 steps: title, short line, details, image |
| | Placement assistance | Badge, heading, fine print, the 4 points |
| | Courses | Each course: name, role, duration, mode, prerequisites, topics |
| | LMS tour | Each feature: title, text, built-in screen or your real screenshot |
| | Campus tour & gallery photos | Sideways-scrolling campus photos and the gallery |
| | FAQ | Questions and answers |
| | Section headings & small texts | Every small heading, heading and paragraph above each section, the "You could be next" card, the final call to action. Write `{count}` to show a number (e.g. "{count} students on what changed for them") |
| **3 · Team** | Our team | Everyone in the team section, their group, role, extra line and photo. Drag to reorder |
| **4 · TalentQuest** | TalentQuest page | **Registration link, test link, results link**, registration-closes / exam / results **dates**, exam name, tagline, scholarship amount, mode, fee, eligibility, duration, what you win, courses, steps, topics, **rules, terms & conditions**, FAQ |
| **5 · Settings** | Business details, SEO & footer | Phone, WhatsApp number, email, address, maps and reviews links, hours, LMS link, social links, Google title/description, the image shown when the link is shared on WhatsApp, footer text |

### Handy behaviours
- **Order**: drag items by their handle. Order in the admin = order on the page (the placement wall always sorts by package).
- **TalentQuest registration link empty** → every Register button opens WhatsApp with a ready message, so no QR scan is wasted.
- **TalentQuest test link** → paste it on exam day; the page turns green and shows **Start the test**.
- **Dates** → India time. When "Registration closes" is set, a live countdown appears; it disappears by itself after the date.
- **Top strip off** → switch "Show the strip" off.
- **"Mark as sample"** → shows a small yellow *sample* tag. Untick it once the data is real.

### Photo and video sizes (keep the site fast)
| What | Shape | Size |
|---|---|---|
| Placed student photo | Square | 600×600 or more, plain background, JPG under 300 KB |
| Team photo | Portrait 4:5 | 640×800 or more |
| Company logo | Wide | about 400×150, little empty space around it |
| Path step / campus / hero photos | Landscape | 1400–1600 px wide |
| Video review | Vertical 9:16 MP4 | **under ~20 MB** (export at 720p). Longer or bigger → upload to YouTube (unlisted is fine) and paste the id |
| Share image | Landscape | 1200×630 |

Uploads from the admin go to `public/media/uploads/`.

---

## Use it on your laptop (works today, no GitHub login)

In `Projects/faangtechlab-site/web`:

```bash
npm run dev
```

This starts the website **and** the admin's local helper together. Then open **http://localhost:3100/admin/index.html**. It opens straight to the content: no login on this computer (login is paused until we go live).

Edit anything → **Publish → Publish now** → "Entry saved". The change is written straight into `content/` and shows on http://localhost:3100 right away.

To put your edits on the live site, run (in a second terminal, in the same folder):

```bash
npm run publish
```

It saves the admin edits (`content/` and uploaded files) and sends them to GitHub; Netlify updates the live site in about 2 minutes.

> The live site's `/admin` has no login and shows these steps instead. Editing happens only on a computer with this project.

> If you see **"Login with GitHub"**, the local helper isn't running: stop and run `npm run dev` again (or run `npm run admin` in a second terminal).
> The GitHub login is only for the live site and is switched on later (steps below).

---

## Put it online (one-time setup, about 20 minutes)

We use **Netlify**: free for a site this size, rebuilds the site automatically on every admin save, and has the "Login with GitHub" step for the admin built in.

### 1–2. GitHub repository ✅ done
The website lives at **https://github.com/nagasai-2003/faangtech** (the repo's top level is this `web` folder), and the admin is already pointed at it (`repo: nagasai-2003/faangtech` in `public/admin/config.yml`).
Commit your local changes, then send them there:
```bash
cd ~/DJSAI/CODES && sh Projects/faangtechlab-site/web/scripts/push-site.sh
```
Bring GitHub's latest (admin saves, teammates' pushes) to this laptop first:
```bash
cd ~/DJSAI/CODES && sh Projects/faangtechlab-site/web/scripts/pull-site.sh
```
Both stop instead of overwriting work that exists only on one side.

### 3. Create the site on Netlify
1. app.netlify.com → **Sign up with GitHub**.
2. **Add new site → Import an existing project → GitHub** → pick `nagasai-2003/faangtech`.
3. Build settings fill themselves from `netlify.toml` (command `npm run build`, publish `out`). Press **Deploy**.
4. In about 2 minutes you get a link like `https://something.netlify.app`. Open it and check the site.

### 4. Turn on "Login with GitHub" for the admin
1. github.com → your photo → **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Application name: `FAANG Tech Lab admin`
   - Homepage URL: your Netlify link (later `https://faangtechlab.com`)
   - Authorization callback URL: `https://api.netlify.com/auth/done`
   - **Register application** → **Generate a new client secret**. Keep this tab open.
2. Netlify → your site → **Site configuration → Access & security → OAuth → Install provider → GitHub** → paste the **Client ID** and **Client secret** → Install.
3. Open `https://YOUR-SITE.netlify.app/admin/` → **Login with GitHub** → you're in.

### 5. Connect faangtechlab.com
Netlify → **Domain management → Add a domain** → `faangtechlab.com` → follow the DNS records Netlify shows (add them where you bought the domain). HTTPS turns on automatically.
Keep the old site's files backed up until the new one is live and checked.

### 6. Let teammates edit
Anyone who edits needs a GitHub account added to the repository: GitHub repo → **Settings → Collaborators → Add people** (Write access). Remove people the same way.

---

## If something goes wrong
- **Admin says "Login with GitHub" but nothing happens** → step 4 isn't finished, or the callback URL isn't exactly `https://api.netlify.com/auth/done`.
- **Saved, but the site didn't change** → Netlify → **Deploys**: the newest build shows the reason if it failed. A previous good version stays live meanwhile.
- **Undo a change** → every save is a GitHub commit; Netlify → Deploys → pick an older deploy → **Publish deploy** puts the old version back instantly.
- **Upload fails** → the file is too big. Shrink it, or use YouTube for videos.

## For developers
- Content lives in `content/*.json`; `data/*.ts` reads it, adds defaults and types. Components only import from `data/`.
- The admin is Decap CMS (`public/admin/index.html`, pinned version) configured by `public/admin/config.yml`. Every key in `content/*.json` must have a field there, or the admin drops it on save.
- Don't name a list field `items`: Decap mis-renders it in this setup.
