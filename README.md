# Pi Education website

Bilingual (English / 中文) website for **Pi Education**: online Leaving Cert and Junior Cycle grinds.
Built by rezonance with [Next.js](https://nextjs.org) and Tailwind CSS, hosted on [Netlify](https://www.netlify.com).

English is at `/en`, Chinese at `/zh`, and the bare address goes to English.

## Put it online (Netlify)

1. In Netlify: **Add new site → Import an existing project → GitHub → `pi-education`**. Netlify detects Next.js, so keep its settings and press **Deploy**.
2. **Forms:** after the first deploy, open the site's **Forms** tab and enable form detection if asked, then redeploy. Under **Forms → Notifications**, add an email notification to `pieducation.ie@gmail.com` so every trial request arrives by email.
3. **Domain:** **Domain management → Add a domain → `pieducation.ie`**, then put Netlify's name servers into the domain's settings at the registrar. HTTPS is set up automatically.

Every push to `main` redeploys the site.

## Change things

| To change | Edit |
| --- | --- |
| Tutors, reviews, form handling, domain | `site.config.ts` (search for `TODO`) |
| English text | `content/en.ts` |
| Chinese text | `content/zh.ts` (keep the same shape as the English) |
| Colours and styles | `app/globals.css` |
| Logo files | `public/brand/` |

In headings, `[[word]]` puts a word in a navy box, `((word))` in a gold box, and `{{word}}` adds a gold underline.

**Still to fill in before launch:** tutor names, photos, Trinity courses and subjects; Zeyu's photo and the other subjects on his results card; real reviews (then set `showReviews: true`). Have the privacy policy checked by someone qualified, and have the Chinese text read by a native speaker.

## Forms

The free-trial and contact forms are sent to **Netlify Forms**. Netlify learns which forms exist from `public/__forms.html`, so if you add or rename a field in `components/Forms.tsx`, change it there too. If sending ever fails, the visitor's email app opens with the details filled in.

## Run it on your computer

```bash
npm install
```

```bash
npm run dev
```

Then open <http://localhost:3000>.

## Licences

Inter and Source Serif 4 are used under the SIL Open Font Licence (`app/fonts/`).
