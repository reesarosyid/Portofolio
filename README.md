# Portofolio

Next.js (App Router) + Tailwind CSS 3.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the build
```

- `src/app` - layout and page
- `src/components` - page pieces
- `src/lib` - sorting and the black hole renderer; the resume PDF is built from the data by `scripts/build-resume.mjs` (`npm test`)
- `src/data` - all page content (JSON)
- `public` - images (and `resume.pdf`, generated at build time)

## Editing content

Content is edited at https://app.pagescms.org (configured by `.pages.yml`). Each save is a commit to this repository, and Vercel rebuilds the site. Run `git pull` before editing locally.

After changing `.pages.yml` or the data shape: `python3 scripts/check-cms.py` (needs PyYAML).
