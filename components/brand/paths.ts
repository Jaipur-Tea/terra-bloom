/**
 * ┌──────────────────────────────────────────────────────────────────────┐
 * │ PAIRED FILE: /public/brand/cup.svg                                   │
 * │ When the real ink cup mark arrives it must be pasted into BOTH this  │
 * │ file and that one. Updating only one leaves the site half-swapped.   │
 * └──────────────────────────────────────────────────────────────────────┘
 *
 * The cup mark's path data, mirroring /public/brand/cup.svg exactly.
 *
 * The SVG file stays the canonical asset — it is what non-React consumers and
 * logo.svg use. React needs the same geometry inline so the strokes can be
 * measured with getTotalLength() and inherit `currentColor`; an <img> is an
 * opaque box that can do neither.
 *
 * When the final ink asset lands, replace /public/brand/cup.svg and paste its
 * paths here. Same viewBox, no component changes.
 */

export const CUP_VIEWBOX = "0 0 200 200";

/** The cup itself: rim, bowl, handle, stem, foot, base line. */
export const CUP_BODY_PATHS = [
  "M60 108C60 103.6 77.9 100 100 100C122.1 100 140 103.6 140 108C140 112.4 122.1 116 100 116C77.9 116 60 112.4 60 108Z",
  "M60 108C60 136 77 152 100 152C123 152 140 136 140 108",
  "M140 116C158 113 168 124 164 134C160 144 149 147 137 143",
  "M100 152L100 166",
  "M74 178C74 170 85 166 100 166C115 166 126 170 126 178",
  "M68 180L132 180",
];

/** Botanical sprigs rising from the cup. */
export const CUP_SPRIG_PATHS = [
  "M100 100C100 80 100 64 100 48",
  "M88 102C80 86 74 72 72 56",
  "M112 102C120 88 128 76 132 62",
  "M81 86C72 79 62 80 58 88C66 95 76 94 81 86Z",
  "M76 68C82 58 92 56 97 60C93 70 83 74 76 68Z",
  "M119 90C128 82 138 83 142 91C134 98 124 97 119 90Z",
  "M126 72C120 62 110 59 105 63C109 73 119 78 126 72Z",
];

const PETAL = "M100 44C96 34 96 26 100 22C104 26 104 34 100 44Z";

/** The bloom at the top of the centre sprig: five petals and a centre. */
export const CUP_BLOOM = {
  petal: PETAL,
  rotations: [0, 72, 144, 216, 288],
  centre: "M95.5 44A4.5 4.5 0 1 0 104.5 44A4.5 4.5 0 1 0 95.5 44Z",
};

/** Gold filigree divider, viewBox "0 0 400 24". */
export const FILIGREE_VIEWBOX = "0 0 400 24";
export const FILIGREE_PATHS = [
  "M0 12H166",
  "M234 12H400",
  "M200 3C203 8 207 11 213 12C207 13 203 16 200 21C197 16 193 13 187 12C193 11 197 8 200 3Z",
  "M172 12A3 3 0 1 0 178 12A3 3 0 1 0 172 12Z",
  "M222 12A3 3 0 1 0 228 12A3 3 0 1 0 222 12Z",
];
