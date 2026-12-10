# Professor Content Update Guide

This guide explains how to update text, publications, courses, slides, translations, and your CV **without touching application code**.

---

## Where Your Content Lives

| What you want to update | File(s) to edit |
|-------------------------|-----------------|
| Name, affiliation, email, office hours, education, awards, academic links | `src/content/data/profile.yaml` |
| Home hero slider (titles, subtitles, buttons, images) | `src/content/data/slides.yaml` |
| Courses & student supervision | `src/content/data/courses.yaml` |
| Committees, editorial roles, reviewing, outreach | `src/content/data/service.yaml` |
| Publications, projects, grants, collaborators | `src/content/data/publications.yaml` |
| My Trips interactive world map (countries, cities, reflections, photos) | `src/content/data/trips.yaml` + `public/images/trips/` |
| Long-form page prose (Bio, Teaching philosophy, Service intro, Research interests) | `src/content/pages/{en,es,it,fr}/*.md` |
| Interface labels (buttons, menu items, headings) | `src/i18n/{en,es,it,fr}.json` |
| Downloadable CV | `public/cv/CV.docx` |
| Hero & portrait images | `src/assets/images/` |

---

## Common Tasks

### 1. Updating Your Bio or Page Text
1. Open `src/content/pages/en/bio.md` (and `es/`, `it/`, `fr/` if translating).
2. Keep the top block between `---` lines (`title`, `description`, `lead`, `updatedDate`) and edit the paragraphs below using normal Markdown.
3. **Automatic English Fallback:** If you add or edit a page in English and don't have a Spanish, Italian, or French translation ready yet, omit that language's file or field—the site will automatically display the English version with a polite notice in the visitor's language.

### 2. Adding a New Publication
Open `src/content/data/publications.yaml` and add a new entry under `publications:`:

```yaml
  - id: "eulises-2027-new-paper"
    title: "Your Publication Title"
    authors: "Eulises, Coauthor Name"
    venue: "Journal or Publisher Name"
    year: 2027
    type: "journal" # Options: journal | conference | book | chapter | preprint
    doi: "10.1234/example.2027"
    preprintUrl: "https://arxiv.org/..."
    featured: true
```

The Research page automatically sorts publications newest-first and updates the Year and Type filters.

### 3. Updating Your CV PDF
Replace `public/cv/CV.docx` with your latest file (keeping the same filename), or add a new file (e.g. `CV.pdf`) and update `cvPath` in `src/content/data/profile.yaml`.

### 4. Replacing Placeholder Photos
Replace the files in `src/assets/images/` (`portrait-eulises.svg`, `hero-library.svg`, etc.) with `.jpg` or `.png` photos, and update the import extensions in `src/assets/images/index.ts`. Astro automatically converts them into fast, responsive WebP/AVIF images at build time.

### 5. Activating the Live Contact Form
1. Create a free form endpoint at [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).
2. Copy `.env.example` to `.env` (or add the variable in your hosting dashboard on Vercel, Netlify, or Cloudflare Pages):
   ```env
   PUBLIC_SITE_URL=https://your-domain.edu
   PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
   ```
3. Rebuild and deploy (`npm run build` outputs the static site to `dist/`).

---

## Viewing Live Updates on Vercel (GitHub Auto-Deploy)

This project is pre-configured (`vercel.json` + automatic domain detection in `astro.config.mjs`) for **Vercel's Free Hobby Plan** connected to GitHub:

1. **One-Time Vercel Link:**
   - Sign in at [vercel.com/new](https://vercel.com/new) with GitHub (Free Hobby plan).
   - Click **Import** next to the `Eulises_Portfolio` repository and click **Deploy** (Vercel automatically detects Astro, `npm run build`, and `dist`).
   - Share the resulting `https://<your-project>.vercel.app` URL with the professor.
2. **How Changes Appear Live (~15–20 seconds):**
   - **From your computer:** Run `git add .`, `git commit -m "Update content"`, and `git push`. Vercel automatically builds and updates the live link within ~20 seconds.
   - **Directly in a web browser (no code tools needed):** Open any file under `src/content/` on GitHub, click the pencil icon (**Edit this file**), make your text change, and click **Commit changes**. Vercel automatically publishes the update.
   - **Draft branches & visual comments:** Pushing to a branch (e.g. `draft-bio`) generates a separate Preview URL with Vercel's comment toolbar enabled, allowing the professor to click directly on any heading or card to pin feedback before merging to `main`.
3. **Optional Sub-Second Live Screen Session:**
   - If you are on a live call with the professor and want keystrokes to appear immediately without waiting 15 seconds for a build, run `npm run dev` in one terminal and `npx cloudflared tunnel --url http://localhost:4321` in another to share a temporary live dev URL.

---

## Previewing & Publishing Locally

```bash
npm run dev            # Live local preview
npm run check          # Type and content schema check
npm test               # Run automated tests
npm run build          # Generate production static site in dist/
npm run preview        # Preview the built production site
npm run deploy:preview # Optional: push an instant preview via Vercel CLI
npm run deploy:prod    # Optional: push directly to production via Vercel CLI
```
