# ML Shikhar — Portfolio

A cinematic, streaming-inspired portfolio for **ML Shikhar**, a final-year Electrical & Electronics Engineering student at Nitte Meenakshi Institute of Technology (NMIT), Bengaluru. Areas of focus include AI-driven Battery Management Systems, EV power electronics, and autonomous systems.

## Profile

- **Headline:** Electrical & Electronics Engineering | Final Year (7th Semester)
- **Education:** B.Tech, NMIT (expected 2027); Class XII — PCMP, Sri Chaitanya PU College; Class X — CBSE, Sri Chaitanya Techno School
- **Location:** Bengaluru, India
- **Email:** [Shikharm2115@gmail.com](mailto:Shikharm2115@gmail.com)
- **LinkedIn:** [linkedin.com/in/shikky](https://linkedin.com/in/shikky)
- **GitHub:** [github.com/Shikky-bit](https://github.com/Shikky-bit)

The portfolio content is centralized in `src/data/portfolio.ts` and consumed by the sections, project cards, intro sequence, and resume preview.

## Run locally

```bash
npm ci
npm run images
npm run dev
```

Create and verify a production build with:

```bash
npm run build
npm run preview
```

## Images and resume

The personal portrait is stored as `public/assets/ml-shikhar-source.jpeg`. `npm run images` creates optimized 420px, 720px, and 1100px WebP variants plus the social preview in `public/assets/`. Replace the source image and rerun the script to update the portrait assets.

A PDF resume can be added when available and linked from the resume UI.

## GitHub Pages deployment

The included `.github/workflows/deploy.yml` builds and deploys the `main` branch to GitHub Pages. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source.

The Vite base path is `/portfolio-series/` in GitHub Actions and `/` for local development. Push changes with:

```bash
git add .
git commit -m "Customize portfolio for ML Shikhar"
git push origin main
```
