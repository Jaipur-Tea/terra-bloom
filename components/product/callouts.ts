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
  "butterfly-pea": [
    { label: "Standard petal", from: [282, 124], to: [96, 102], side: "left" },
    { label: "Keel", from: [362, 224], to: [608, 220], side: "right" },
    { label: "Stem", from: [333, 330], to: [100, 344], side: "left" },
  ],
  chamomile: [
    { label: "Ray floret", from: [306, 98], to: [96, 78], side: "left" },
    { label: "Domed disc", from: [357, 129], to: [608, 94], side: "right" },
    { label: "Feathery leaf", from: [394, 285], to: [608, 298], side: "right" },
    { label: "Stem", from: [341, 255], to: [100, 264], side: "left" },
  ],
};
