# Source drawings

The raster originals the SVGs in `/public/botanical` were traced from.

Kept out of `/public` deliberately: they are never served, never referenced by
a component, and no raster image ships on this site (CLAUDE.md §1.1, and the
Stage 3 brief). They are here so a later pass can re-trace against the same
source rather than guessing.

| File | Traced to |
| --- | --- |
| `butterfly-pea-source.jpeg` | `public/botanical/specimens/butterfly-pea.svg`, `glyphs/butterfly-pea.svg` |
| `chamomile-source.jpeg` | `public/botanical/specimens/chamomile.svg`, `glyphs/chamomile.svg` |
| `glass-source.jpeg` | `public/botanical/objects/glass.svg` |

Traced by hand as centrelines. Edge tracing (potrace and friends) turns each
drawn line into a thin filled outline — two paths where one is wanted, and
nothing `<DrawSVG>` can animate.
