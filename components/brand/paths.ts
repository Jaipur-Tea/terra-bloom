/**
 * Brand mark and filigree geometry mirroring `/public/brand/cup.svg`.
 * React renders these paths inline so DrawSVG can measure `getTotalLength()`,
 * inherit `currentColor`, and sequence stroke-weights smoothly, while OG image
 * routes consume the canonical exports without duplicating geometry.
 */

export const CUP_VIEWBOX = "0 0 200 200";

/** Primary cup mark contours in DrawSVG sequence: rim, bowl, handle, foot, saucer. */
export const CUP_BODY_PATHS = [
  "M50 104C50 98 70.6 93 96 93C121.4 93 142 98 142 104C142 110 121.4 115 96 115C70.6 115 50 110 50 104Z",
  "M50 104C51 134 68 152 96 152C124 152 141 134 142 104",
  "M141 111C160 105 170 116 164 130C159 141 143 145 131 141",
  "M83 151C82 158 79 162 72 164H120C113 162 110 158 109 151",
  "M34 166C52 175 140 175 158 166",
  "M60 176C78 180 114 180 132 176",
];

/** Fine secondary porcelain strokes: handle scroll, brew meniscus, belly reflection. */
export const CUP_DETAIL_PATHS = [
  "M144 118C153 116 157 123 153 130C149 135 142 135 137 132",
  "M59 106C74 111 118 111 133 106",
  "M61 119C63 131 69 140 78 145",
  "M85 157C91 159 101 159 107 157",
];

/** Organic floating blossom, flanking rim leaves, stem, and curling steam wisps. */
export const CUP_SPRIG_PATHS = [
  "M96 86C96 93 96 100 96 107",
  "M82 90C73 87 65 89 62 93C69 96 77 95 82 90",
  "M110 90C119 87 127 89 130 93C123 96 115 95 110 90",
  "M96 78C92 70 93 62 96 60C99 62 100 70 96 78Z",
  "M99 80C106 74 112 72 115 75C114 79 107 82 99 80Z",
  "M99 84C106 86 111 91 109 94C105 95 100 90 99 84Z",
  "M93 84C86 86 81 91 83 94C87 95 92 90 93 84Z",
  "M93 80C86 74 80 72 77 75C78 79 85 82 93 80Z",
  "M88 58C83 48 92 40 87 28C85 24 88 20 92 18",
  "M108 62C113 52 104 44 109 34C111 30 109 26 106 24",
];

/** Stamen centre ring preserved with the canonical CUP_BLOOM export signature. */
export const CUP_BLOOM = {
  petal: "",
  rotations: [] as number[],
  centre: "M93.5 81.5A2.5 2.5 0 1 0 98.5 81.5A2.5 2.5 0 1 0 93.5 81.5Z",
};

/** Gold filigree divider, viewBox "0 0 400 24". */
export const FILIGREE_VIEWBOX = "0 0 400 24";
export const FILIGREE_PATHS = [
  "M10 12H164",
  "M236 12H390",
  "M200 3.5C203.5 8.5 207.5 11 214 12C207.5 13 203.5 15.5 200 20.5C196.5 15.5 192.5 13 186 12C192.5 11 196.5 8.5 200 3.5Z",
  "M184 12C180 8.5 174 8.5 172 12C174 15.5 180 15.5 184 12Z",
  "M216 12C220 8.5 226 8.5 228 12C226 15.5 220 15.5 216 12Z",
];

/** Secondary diamond eye and micro-bead accents for Filigree. */
export const FILIGREE_DETAIL_PATHS = [
  "M200 8.5L203.5 12L200 15.5L196.5 12Z",
  "M167 12l0.2 0.2",
  "M233 12l0.2 0.2",
  "M5 12l0.2 0.2",
  "M395 12l0.2 0.2",
];
