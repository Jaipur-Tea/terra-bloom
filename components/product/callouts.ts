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
    { label: "Standard petal", from: [298, 132], to: [96, 100], side: "left" },
    { label: "Keel", from: [364, 240], to: [608, 232], side: "right" },
    { label: "Tendril", from: [324, 380], to: [100, 400], side: "left" },
  ],
  chamomile: [
    { label: "Ray floret", from: [330, 92], to: [96, 74], side: "left" },
    { label: "Disc floret", from: [378, 168], to: [608, 152], side: "right" },
    { label: "Hollow receptacle", from: [350, 196], to: [608, 232], side: "right" },
    { label: "Feathered leaf", from: [318, 282], to: [100, 306], side: "left" },
  ],
};
