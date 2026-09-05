/**
 * Herbarium-plate callouts.
 *
 * Coordinates are in the plate's own 700x440 space. The specimen occupies the
 * 400x400 block at x 150-550, y 20-420, so a point at specimen-local (sx, sy)
 * is (150 + sx, 20 + sy) here. The margins either side are what the callout
 * lines run out into.
 *
 * Three or four maximum. The drawing is the subject; these are annotation.
 */

export type Callout = {
  label: string;
  /** Line start, on the drawing. */
  from: [number, number];
  /** Line end, out in the margin. */
  to: [number, number];
  /** Which side the label sits on. */
  side: "left" | "right";
};

export const PLATE_VIEWBOX = "0 0 700 440";
export const PLATE_WIDTH = 700;
export const PLATE_HEIGHT = 440;

export const CALLOUTS: Record<string, Callout[]> = {
  // Realigned to the traced drawings in Stage 3B. The old coordinates pointed
  // at features the placeholder had and these do not.
  "butterfly-pea": [
    { label: "Standard petal", from: [280, 118], to: [96, 96], side: "left" },
    { label: "Keel", from: [366, 228], to: [608, 220], side: "right" },
    { label: "Stem", from: [336, 330], to: [100, 352], side: "left" },
  ],
  chamomile: [
    { label: "Ray floret", from: [304, 89], to: [96, 70], side: "left" },
    { label: "Domed disc", from: [368, 128], to: [608, 112], side: "right" },
    { label: "Feathery leaf", from: [390, 290], to: [608, 306], side: "right" },
    { label: "Stem", from: [336, 320], to: [100, 342], side: "left" },
  ],
};
