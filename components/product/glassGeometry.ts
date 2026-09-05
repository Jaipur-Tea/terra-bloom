/**
 * The interior contour of /public/botanical/objects/glass.svg, in the same
 * 0 0 400 400 viewBox.
 *
 * This duplicates geometry that lives in the SVG file, which is the one place
 * in the project where art and code are coupled. It is unavoidable: the liquid
 * has to be clipped to the inside of the glass, and a clip path cannot be
 * derived from stroked outlines. The file carries a comment pointing back here.
 *
 * Derived from the current glass as follows. The walls run from (119, 98) and
 * (280, 98) at the rim down to (141, 312) and (258, 312) at the base. At the
 * liquid surface (y = 108) that puts them at x = 120.0 and x = 279.0; at the
 * base band (y = 302) at x = 140.0 and x = 260.0. Each is then inset by 2, which
 * puts the fill edge inside the 7-unit stroke band (116.5-123.5 at the rim) so
 * the stroke covers it. Inset 3 left a visible hairline of paper between fill
 * and outline.
 *
 * The bottom edge is the TOP of the base band, not the outer base at y = 323.
 * The band is the thickness of the glass bottom, and liquid does not fill it.
 */

export const LIQUID_CLIP_PATH = "M122 108L142 300L258 300L277 108Z";

/** Top of the liquid, in viewBox units. The surface is a straight edge — this
 *  tumbler is drawn flat-on, so a meniscus ellipse would read as a mistake. */
export const LIQUID_TOP = 108;

/** Bottom of the fill: the upper line of the base band, less a hair. */
export const LIQUID_BOTTOM = 300;
