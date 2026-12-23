# Website 1 — Mukesh Kumar S Data Science Portfolio

- **Type:** Static Website (zero-build HTML5 + CSS3 + ES Modules)
- **Hosting Platform:** **Cloudflare Pages** (Free Tier)
- **Visual Identity:** *Precision Observatory* — photo-free animated MK monogram, dark/light theme toggle, interactive hero data-lattice canvas, `Space Grotesk` + `Inter` + `JetBrains Mono`

## Sections Included
1. **Hero** — MK Monogram panel, availability badge, editable GitHub/LinkedIn pills, Download Resume modal, interactive canvas background
2. **About Me** — Resume-grounded narrative, languages (`English`, `Tamil`, `Hindi (Basic)`), quick-facts ledger
3. **Technical Skills** — Filterable categories (`Programming`, `Data Science`, `Tools`, `Development`, `Academic Core`) with honest proficiency tags
4. **Projects** — *Smart Campus Hub* (GENIS Hackathon, `mukesh1726/Genesis_Project`), *Epidemic Data Management & Analysis System*, and *Employee Management System* with SVG architecture diagrams and Case Study modals
5. **Certifications** — *Python for Everybody Specialization* (Univ. of Michigan) + all **5 verified Coursera Python course certificates** (clickable official verification links), plus a clearly separated **Recommended Certifications** roadmap (not yet earned)
6. **Hackathons & Activities** — Participation timeline covering GENIS Hackathon (Smart Campus Hub), Hacktide, 24-Hour Hackathon, Physical Sciences Department Hackathon, and Anokha 2026
7. **Education** — Integrated MSc Data Science (8th Semester), Amrita Vishwa Vidyapeetham, Coimbatore
8. **Contact** — Copy-to-clipboard email & phone, editable social URLs, client-side `mailto:` composer

## Customizing Placeholders
Everything editable lives in one file: **`src/data/profile.js`**
- `PROFILE.education.currentSemester`
- `PROFILE.social.github.url` and `PROFILE.social.linkedin.url`
- `PROFILE.resume.publicPdfUrl`
- `PROFILE.projects[].githubUrl` and `PROFILE.projects[].demoUrl`
- `PROFILE.certificates[]` (exact Coursera Python titles, dates, and URLs)
- `PROFILE.hackathons[]` (GENIS Hackathon date/track details)

## Local Preview
```bash
python -m http.server 4173
# Open http://localhost:4173
```

## Deploy to Cloudflare Pages (Free)
### Option A — Drag-and-Drop Direct Upload (Fastest, 2 minutes)
1. Sign in to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Name your project (e.g., `mukesh-kumar-portfolio`).
3. Upload the contents of `website-1-portfolio/` (zipped or folder).
4. Click **Deploy site** → live HTTPS URL: `https://mukesh-kumar-portfolio.pages.dev`!

### Option B — Connect GitHub Repository
1. Push `website-1-portfolio/` to a GitHub repository.
2. In Cloudflare Pages → **Connect to Git** → select the repo.
3. Build settings: **Framework preset:** `None`, **Build command:** *(empty)*, **Build output directory:** `/`.
4. After deployment, update `og:image` in `index.html` to the full absolute URL (`https://<your-site>.pages.dev/assets/og-image.png`) so WhatsApp shows the full rich preview card!

## Open Graph / WhatsApp Preview
- Title: `Mukesh Kumar S — Data Science & Web Portfolio`
- Preview image: `assets/og-image.png` (`1200×630`)
- Favicon: `assets/favicon.svg`
