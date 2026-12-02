# Optional licensed 3D models

The real-time scene uses a procedural vehicle and articulated driver by default.
To replace them with licensed models, place the authorized files here:

- `public/models/mustang-gt.glb`
- `public/models/driver.glb`

Set `vehicleModelPath` and `characterModelPath` in `src/config/portfolioConfig.ts`
to `${import.meta.env.BASE_URL}models/<file>.glb` and adjust their scale values.
The driver model should contain animation clips named after the states documented
in the README so the `AnimationMixer` can crossfade between them.

Draco, Meshopt, and KTX2 loaders are enabled. If the GLB uses Draco geometry,
copy the official decoder files into `public/draco/`. If it uses KTX2 textures,
copy the official Basis transcoder files into `public/basis/`. The loader uses
base-aware paths for GitHub Pages subdirectories. Keep the procedural models as
fallbacks and only publish assets whose licenses allow redistribution.
