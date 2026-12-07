# NOSIRROT: Official Site / EPK

A fast, mobile-first press-kit and booking site for NOSIRROT, built with [Astro](https://astro.build) as a fully static site. There's no framework runtime, and only about 7 KB of JavaScript in total.

```
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
```

## 1. Fill in your details (one file)

All content and settings live in **`src/config/site.ts`**:

| Placeholder | Key |
|---|---|
| Domain | `domain` (also `site` in `astro.config.mjs`) |
| Logo files | `logo` (put files in `public/brand/`) |
| Booking email | `contact.bookingEmail` |
| Management contact | `contact.management` |
| Hero video + poster | `hero` |
| Performance clips | `clips` (YouTube ID, Vimeo ID, or `/media/` file) |
| Live DJ sets, remix/original, catalog links | `music.sets`, `music.tracks` (SoundCloud players load on tap) |
| Colour palette | `palette` ('current', 'refined', 'afterhours', 'pink') |
| Social links | `socials` |
| Mike Majlak video testimonial + quote | `endorsement` (paste his exact line into `quote`) |
| Photo collage | `moments` (4 to 6 best shots) |
| About portrait | `portrait` |
| Denver Event DJ URL | `localEvents.url` |
| Analytics IDs | `analytics` |

Anything left empty (`''`) is **hidden** on the live site. While `showPlaceholders: true`, empty slots show up as dashed "Placeholder" boxes. **Set `showPlaceholders: false` before launch.**

Content rules for this site:
- Use only genuine NOSIRROT performance footage.
- Don't add tour dates, venues or credits that haven't been verified.
- Only publish endorsements you have written permission to use.



## 2. Video

```
bash scripts/compress-video.sh path/to/footage.mov hero hero      # hero loop
bash scripts/compress-video.sh path/to/set-clip.mov clip-01 clip  # selected clip
```

- **Hero:** a silent loop, 12 s by default (set `START=` and `DURATION=` to trim). The script outputs:
  - a mobile version, 720p, about 1-2 MB
  - a desktop version, 1080p, about 3-5 MB
  - each as both MP4 and WebM, plus a poster JPG
- **Clips:** the full clip with audio, 1080p max, MP4 plus a poster.
- For smaller files, use `PRESET=slow`. It takes longer to encode.
- For long sets, hosting on YouTube or Vimeo is lighter than self-hosting. Use `type: 'youtube'` with the video ID.

How video loading works:
- The hero video starts loading only once the page has finished loading and the browser is idle.
- It's skipped for Save-Data connections, 2G connections and reduced-motion users. They see the poster instead.
- It pauses when scrolled out of view.
- It has a visible pause button.
- Clips use click-to-play facades, so no YouTube or Vimeo code loads until someone taps a clip.

## 3. Booking (email, no form)

Booking is one email to `contact.bookingEmail` (jake@dubdbmanagement.com, confirmed).
- **Email to book** opens a draft with the subject and a short checklist already filled in (`booking.include`, `booking.subject`).
- **Copy email** copies the address, for people whose email links don't open an app.
- A click on any booking email link is the conversion event `booking_email_click`. It measures a click on an email link, not a sent email or a confirmed booking.

## 4. Mike Majlak referral (code BIGMIKE)

- **Share link:** `https://www.nosirrot.com/bigmike`. It opens the site at the referral section, tagged `utm_campaign=bigmike`.
- **Book with BIGMIKE** opens the booking email with "code BIGMIKE" in the subject and first line.
- Terms are one line in `referral.terms`.

## 5. Analytics & conversion tracking

Fill in any of these in `analytics` and only the ones you set will load:

- GA4
- Google Ads (conversion ID + lead label)
- Meta Pixel (loads when the browser is idle)
- Plausible (cookieless)

Events sent:

| Event | When |
|---|---|
| `book_cta_click` | Any Book button (`location`: header / hero / sticky_mobile) |
| **`booking_email_click`** | **Click on a booking email link** (`location`, `referral` params). Conversion event; also fires the Google Ads conversion if configured. Meta gets it as a custom event, not `Lead`. |
| `booking_email_copy` | Copy email button |
| `video_play`, `music_click`, `music_play`, `social_click` | Engagement |
| `local_events_click` | Click-through to Denver Event DJ |
| `outbound_click` | Any other external link |

In GA4, create a **new web data stream** for the NOSIRROT domain (separate from Denver Event DJ's `G-QXX13HK13B`, so leads from the two sites don't mix), paste its ID into `analytics.ga4Id`, and mark `booking_email_click` as a key event (name it "Booking email click" in reports).

You can tag any new link with `data-track="event_name"` and `data-track-foo="bar"`.

If you use GA4 or Meta Pixel with visitors in regions that need consent, add a consent banner.

## 6. SEO

- Title, description, canonical, Open Graph and Twitter tags are set in `src/layouts/Base.astro` from `site.ts`.
- Share image: `public/og.jpg` (1200×630).
- `sitemap.xml` and `robots.txt` are generated at build time from `site.domain`.
- MusicGroup structured data (JSON-LD) lists your profiles so Google can connect them.
- After launch: add the domain in Google Search Console and submit `/sitemap.xml`.
- Lighthouse (mobile): Performance 96, Accessibility 100, Best Practices 100, SEO 100.

## 6b. Performance notes

- CSS is inlined, so there's no render-blocking stylesheet request.
- The display font is subset to about 28 KB (Archivo, variable width and weight) and preloaded with a metric-matched fallback. Rebuild it with `python3 scripts/subset-font.py`.
- Body text uses the system font stack: zero bytes to download.
- Form inputs are 16 px or larger, which stops iOS from zooming in.
- Tap targets are at least 48 px.
- GitHub Pages sets its own cache headers (about 10 minutes); asset file names are content-hashed, so updates show up immediately after deploy.

## 7. Media sources

All media came from `Desktop/Nosirrot Assets` and `Desktop/NOSIRROT/Nosirrot Artist Images`. Originals stay there; `public/media/` holds web versions (720p video, WebP photos).

## 8. Launch gate

`astro.config.mjs` blocks the GitHub Actions build until: the domain is set, the booking email is confirmed (`bookingEmailConfirmed: true`), a GA4 ID is set, and `showPlaceholders` is false. Local builds only warn.

## 9. Deploy

- **GitHub Pages (free, same as Denver Event DJ):** push to a repo, then Settings → Pages → Source: GitHub Actions. `.github/workflows/deploy.yml` builds and publishes on every push to `main`. For a custom domain, add it under Settings → Pages and point DNS at GitHub.

Before launch:
- Set `domain` in `site.ts` (the build config reads it from there).
- The share image is `public/og.jpg` (NYC photo + logo).

## Structure

```
src/
  config/site.ts          ← all editable content & settings
  layouts/Base.astro      ← <head>, SEO, JSON-LD, analytics
  components/
    Header  Hero  Music  Endorsements  Clips  Moments  Bio
    Booking  Socials  Referral  LocalEvents  Footer  Analytics
  scripts/
    track.ts              ← one call → GA4 / Ads / Meta / Plausible
  pages/index.astro, pages/bigmike.astro
public/  brand/ (logo)  fonts/  media/ (web-encoded photos & video)  og.jpg  favicon.svg
  pages/404.astro          ← custom 404 (GitHub Pages serves it automatically)
scripts/ compress-video.sh  subset-font.py
```
