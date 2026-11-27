/**
 * The interior contour of /public/botanical/objects/glass.svg, in the same
 * 0 0 400 400 viewBox.
 *
 * This duplicates geometry that lives in the SVG file, which is the one place
 * in the project where art and code are coupled. It is unavoidable: the liquid
 * has to be clipped to the inside of the glass, and a clip path cannot be
 * derived from stroked outlines. The SVG file mirrors these exact curves.
 *
 * Derived from the tapered glass walls (dx/dy = +-0.10): left wall runs from
 * (116, 92) to (138, 312); right wall runs from (284, 92) to (262, 312). At
 * the liquid meniscus (y = 122) the walls sit at x = 119.0 and x = 281.0, and
 * at the interior glass floor (y = 298) they sit at x = 136.6 and x = 263.4.
 * Each side is inset by 0.5 units into the 3.2-unit stroke band so the ink
 * contour covers the fill perimeter with zero outer bleed and zero inner gap,
 * while stopping cleanly above the solid glass base curve.
 */

export const LIQUID_CLIP_PATH =
  "M119.5 122C142 115 258 115 280.5 122L262.9 298C248 304 152 304 137.1 298Z";

/** Top of the liquid clip bounding box (upper meniscus arc peak). */
export const LIQUID_TOP = 115;

/** Bottom of the liquid clip bounding box (lower floor arc curve). */
export const LIQUID_BOTTOM = 305;
