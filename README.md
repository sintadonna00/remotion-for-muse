# Remotion for Muse

Remotion video projects for Muse — dibuat untuk Donna Sinta, proyek video
Remotion bersama Muse.

A starter [Remotion](https://www.remotion.dev) project (Remotion 4.0.547,
React 19, TypeScript) with two ready-to-render compositions:

| Composition | Size      | Duration |
| ----------- | --------- | -------- |
| `MuseIntro` | 1920×1080 | 5 s      |
| `MuseShort` | 1080×1920 | 5 s      |

Both render the same animated title card (`src/MuseIntro.tsx`) — title and
subtitle are props, so new videos can reuse it or add their own compositions
in `src/Root.tsx`.

## Commands

```bash
npm install        # install dependencies
npm run dev        # open Remotion Studio
npm run render     # render MuseIntro to out/muse-intro.mp4
npm run render:short
npm run typecheck  # tsc --noEmit
```

## Structure

```
src/
  index.ts       # registerRoot entry point
  Root.tsx       # composition registry
  MuseIntro.tsx # animated title card component
remotion.config.ts
```

## License

MIT — see [LICENSE](LICENSE). Fork it, adapt the compositions, and use them
in your own video projects.
