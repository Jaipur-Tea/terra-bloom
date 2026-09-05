/**
 * The interior contour of /public/botanical/objects/glass.svg, in the same
 * 0 0 400 400 viewBox.
 *
 * This duplicates geometry that lives in the SVG file, which is the one place
 * in the project where art and code are coupled. It is unavoidable: the liquid
 * has to be clipped to the inside of the glass, and a clip path cannot be
 * derived from stroked outlines. When the traced glass lands, re-cut this path
 * to match it — the file carries a comment pointing back here.
 */

export const LIQUID_CLIP_PATH =
  "M124 108L142 330C142 342 166 350 200 350C234 350 258 342 258 330L276 108Z";

/** Centre and radii of the liquid surface, for the meniscus ellipse. */
export const LIQUID_SURFACE = { cx: 200, cy: 108, rx: 76, ry: 11 };
