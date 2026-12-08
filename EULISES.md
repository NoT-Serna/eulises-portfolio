# Professor Personal Website

A personal academic website that works as the professor's portfolio and contact point. It presents his bio, teaching, service and research in a clean, multilingual, easy-to-maintain site.

---

## 1. Goals

- Present the professor's academic identity in one place.
- Make teaching, service and research easy to browse.
- Provide a simple way for students, colleagues and press to get in touch.
- Be available in **English, Spanish, Italian and French**.
- Be fast, accessible, mobile-friendly and easy for the professor to update.

## 2. Site Structure

| Page | Route | Purpose |
|------|-------|---------|
| Home | `/` | Hero/slider + summary of Teaching, Service and Research |
| Bio | `/bio` | Biography, education, positions, CV download |
| Teaching | `/teaching` | Courses, syllabi, supervision, materials |
| Service | `/service` | Committees, reviewing, outreach, community work |
| Research | `/research` | Publications, projects, grants, collaborators |
| Contact | `/contact` | Contact form, email, office, social/academic profiles |

## 3. Layout Requirements

### 3.1 Top bar (navigation)
- Persistent header on every page (sticky on scroll).
- Links, in order: **Bio**, **Teaching**, **Service**, **Research**, **Contact**.
- Highlights the active page.
- Collapses into a hamburger menu on mobile.
- Includes the **language selector** (see 3.2).

### 3.2 Language selector
- Languages: **English (EN)**, **Spanish (ES)**, **Italian (IT)**, **French (FR)**.
- Placed in the top bar (dropdown or compact EN | ES | IT | FR toggle).
- Persists the choice (URL prefix such as `/es/...`, plus a stored preference).
- Default language: English, or the browser language if supported.
- Sets the `<html lang>` attribute and uses `hreflang` tags for SEO.
- All UI text, navigation, headings and footer are translated. Long-form content (bio, research descriptions) should be translated by the professor or marked as available only in some languages, with a clear fallback to English.

### 3.3 Hero / Slider
- Placed directly under the top bar, full width.
- 3 to 5 slides, each with: image, title, short subtitle and an optional call to action (e.g. "View publications", "Contact me").
- Autoplay with pause on hover, plus arrows, dots and swipe support.
- Respects `prefers-reduced-motion`, with alt text on every image.
- Suggested slide ideas: welcome and professor's name, latest publication or research highlight, current courses, upcoming talk or event.

### 3.4 Content sections (Heading 2)
Below the hero, three `<h2>` sections, each a short summary with a link to the full page:

1. **Teaching**: current courses, a short description, "See all teaching" link.
2. **Service**: key roles and committees, "See all service" link.
3. **Research**: research areas, selected or latest publications, "See all research" link.

Displayed as three cards or columns on desktop and stacked on mobile.

### 3.5 Footer
- Professor's name and affiliation (department, university).
- Quick links to the five main pages.
- Contact email and office address.
- Links to academic profiles (Google Scholar, ORCID, LinkedIn, GitHub, etc.).
- Language selector (optional repeat).
- Copyright line and last-updated date.

## 4. Page Content Outline

- **Bio**: photo, short and long bio, education, appointments, awards, downloadable CV (PDF).
- **Teaching**: courses by term, level, syllabus links, student supervision, teaching philosophy.
- **Service**: department and university committees, journal and conference reviewing, editorial roles, public outreach.
- **Research**: research interests, publications list (filter by year/type), projects, grants, collaborators, preprint and DOI links.
- **Contact**: form (name, email, subject, message, anti-spam), email, office hours, map or address.

## 5. Non-Functional Requirements

- **Responsive**: mobile first, tested on common breakpoints.
- **Accessibility**: WCAG 2.1 AA (contrast, keyboard navigation, ARIA labels, alt text).
- **Performance**: Lighthouse score above 90, optimized images, lazy loading.
- **SEO**: meta tags, Open Graph, sitemap, `hreflang`, structured data (`Person`, `ScholarlyArticle`).
- **Privacy**: contact form handled securely, with a cookie/privacy notice only if analytics are used.
- **Maintainability**: content separated from code so the professor can edit it without developers.

## 6. Suggested Tech Stack

Pick one approach depending on how often the professor will update the site.

| Option | Stack | Best for |
|--------|-------|----------|
| A (recommended) | Next.js or Astro + Markdown/MDX content + `next-intl` / i18n routing | Fast static site, easy multilingual content |
| B | Hugo or Jekyll + Markdown | Very simple, low maintenance |
| C | Headless CMS (Sanity, Contentful, Decap) + Next.js | Professor edits content through a UI |

- **Styling**: Tailwind CSS or CSS Modules.
- **Slider**: Swiper.js or a lightweight custom carousel.
- **Contact form**: Formspree, Netlify Forms or a serverless function.
- **Hosting**: Vercel, Netlify or GitHub Pages, with a custom domain.

## 7. Suggested Folder Structure

```
professor-site/
├── content/
│   ├── en/ (bio.md, teaching.md, service.md, research.md)
│   ├── es/
│   ├── it/
│   └── fr/
├── src/
│   ├── components/ (Header, LanguageSelector, Hero, SectionCard, Footer)
│   ├── pages/ (index, bio, teaching, service, research, contact)
│   ├── i18n/ (en.json, es.json, it.json, fr.json)
│   └── styles/
├── public/ (images, cv.pdf, favicon)
└── PROJECT.md
```

## 8. Milestones

1. **Discovery**: gather content, photos, CV, preferred colors and references from the professor.
2. **Design**: wireframes and visual style (typography, palette) for desktop and mobile.
3. **Setup**: repository, framework, i18n routing, base layout (header, footer).
4. **Build**: hero/slider, home sections, and the five pages.
5. **Content and translations**: load content in all four languages.
6. **QA**: accessibility, performance, cross-browser and mobile testing.
7. **Launch**: domain, hosting, analytics (optional), handoff and documentation.

## 9. Open Questions

- Who provides translations (professor, a translator, machine translation reviewed by him)?
- Should publications be pulled automatically from Google Scholar/ORCID or managed manually?
- Preferred visual style, colors and logo?
- Domain name and hosting already decided?
- Will the professor edit content himself? If so, Markdown files or a CMS?

## 10. Definition of Done

- All five pages and the home page are live and linked from the top bar.
- The language selector works in EN, ES, IT and FR.
- The hero/slider and the three H2 summary sections work on desktop and mobile.
- The footer is present on every page.
- Accessibility, performance and SEO checks pass.
- The professor has a short guide to update his content.
