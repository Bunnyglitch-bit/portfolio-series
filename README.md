# SHIKHAR — Automotive & EV Engineering Portfolio

A cinematic, responsive engineering portfolio built with React, Vite, TypeScript, Three.js, React Three Fiber, React Three Postprocessing, GSAP ScrollTrigger, Lenis, Framer Motion, and Lucide React. The modular real-time 3D scene includes a spline road, instanced scenery, garage/tunnel/bridge/city/mountain environments, a procedural black performance-car assembly, and a multi-joint animated driver. Six scroll checkpoints, project workflows, an illustrative BMS telemetry simulator, education and experience, resume preview, and contact links remain readable without WebGL.

## Run locally

```bash
npm ci
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Edit portfolio content

Update `src/config/portfolioConfig.ts` to edit the name, introduction, career objective, interests, projects, technologies, skills, timeline, contact links, vehicle/character model paths and scales, and resume PDF path.

The 4S2P BMS panel is an illustrative interaction. Its values are demo inputs and do not claim measured battery or vehicle performance. Timeline entries reflect details currently listed in the profile; hackathons and workshops are not shown without verified entries.

The supplied resume is stored at `public/assets/ML_Shikhar_Resume.pdf` and configured with Vite's base URL so it works on GitHub Pages subpaths and local deployments. Replace the file and update `resumePdfPath` in the config when using a different document.

## Optional licensed 3D models

The procedural car and articulated character are the defaults, so the scene runs without downloaded assets. To use licensed GLBs, add `mustang-gt.glb` and `driver.glb` under `public/models/`, then set `vehicleModelPath` and `characterModelPath` in the config to `${import.meta.env.BASE_URL}models/<file>.glb`. Set their scales to match the model units. Driver animation clips should include names matching states such as `walk_approach`, `enter_car`, `driving`, and `final_pose` for crossfading; otherwise the articulated procedural driver remains the fallback.

Draco, Meshopt, and KTX2 decoding are configured using base-aware paths. If a model uses compressed geometry or KTX2 textures, place the official decoder files under `public/draco/` and `public/basis/` respectively. The procedural scene is used if an optional GLB fails to load. Do not publish models unless their licenses permit redistribution.

## Accessibility and performance

The opening controls can pause, skip, and toggle synthesized wind, engine, and ignition sounds. Track/Eco themes and seven camera presets are available in the driving controls. Use the navigation menu or Left/Right Arrow and Page Up/Page Down to move between checkpoints. The site honors `prefers-reduced-motion`, reduces DPR on mobile, and switches to a readable CSS fallback for reduced-motion preferences, low-power devices, or WebGL context loss.

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the `main` branch to GitHub Pages. In **Settings → Pages**, choose **GitHub Actions** as the deployment source. The Vite base path is set for the repository during Actions builds and remains `/` during local development. Push to `main` or run the workflow manually to publish.
