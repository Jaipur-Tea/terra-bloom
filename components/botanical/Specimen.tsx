import fs from "node:fs";
import path from "node:path";
import DrawSVG from "@/components/motion/DrawSVG";
import { escapeXml } from "@/lib/xml";

/**
 * Every illustration on the site goes through this one interface.
 *
 *   <Specimen name="butterfly-pea" />
 *   <Specimen kind="glyph" name="chamomile" />
 *   <Specimen kind="object" name="glass" draw />
 *
 * The SVG file is read on the server and inlined, rather than referenced with
 * <img>. Inlining is what makes the art strokeable by DrawSVG and lets it
 * inherit `currentColor`; an <img> is an opaque box that can do neither.
 *
 * Final traced art drops in at the same paths with the same viewBoxes and no
 * component changes. The viewBox is read from the file itself, so art that
 * arrives at a different aspect still renders correctly.
 */

export type SpecimenKind = "specimen" | "glyph" | "object";

const DIRECTORIES: Record<SpecimenKind, string> = {
  specimen: "specimens",
  glyph: "glyphs",
  object: "objects",
};

/** Used only if a file somehow omits its own viewBox. */
const FALLBACK_VIEWBOX: Record<SpecimenKind, string> = {
  specimen: "0 0 400 400",
  glyph: "0 0 200 200",
  object: "0 0 400 400",
};

const DEFAULT_STROKE: Record<SpecimenKind, number> = {
  specimen: 2.5,
  glyph: 3,
  object: 2.5,
};

type Art = { viewBox: string; inner: string };

const cache = new Map<string, Art>();

/** Caching in development would hold a stale drawing across reloads: the
 *  module survives HMR but the file on disk has changed underneath it. */
const shouldCache = process.env.NODE_ENV === "production";

const SAFE_NAME = /^[a-z0-9-]+$/;

function readArt(kind: SpecimenKind, name: string): Art {
  if (!SAFE_NAME.test(name)) {
    throw new Error(`Specimen: invalid asset name "${name}".`);
  }

  const key = `${kind}/${name}`;
  const cached = shouldCache ? cache.get(key) : undefined;
  if (cached) return cached;

  const file = path.join(
    process.cwd(),
    "public",
    "botanical",
    DIRECTORIES[kind],
    `${name}.svg`,
  );

  const raw = fs.readFileSync(file, "utf8");
  const open = /<svg\b[^>]*>/i.exec(raw);
  if (!open) {
    throw new Error(`Specimen: ${key}.svg has no <svg> element.`);
  }

  const close = raw.lastIndexOf("</svg>");
  const art: Art = {
    viewBox:
      /viewBox="([^"]+)"/i.exec(open[0])?.[1] ?? FALLBACK_VIEWBOX[kind],
    inner: raw
      .slice(open.index + open[0].length, close)
      .replace(/<!--[\s\S]*?-->/g, "")
      .trim(),
  };

  if (shouldCache) cache.set(key, art);
  return art;
}

type SpecimenProps = {
  name: string;
  kind?: SpecimenKind;
  className?: string;
  /** Stroke-draw on mount, or on scroll entry with `startOnView`. */
  draw?: boolean;
  startOnView?: boolean;
  duration?: number;
  delay?: number;
  strokeWidth?: number;
  /** Accessible name. Omitted means decorative, and the SVG is hidden from
   *  assistive technology — which is right for nearly all of these. */
  title?: string;
};

export default function Specimen({
  name,
  kind = "specimen",
  className,
  draw = false,
  startOnView = false,
  duration = 1600,
  delay = 0,
  strokeWidth,
  title,
}: SpecimenProps) {
  const { viewBox, inner } = readArt(kind, name);
  const width = strokeWidth ?? DEFAULT_STROKE[kind];

  if (draw) {
    return (
      <DrawSVG
        html={inner}
        viewBox={viewBox}
        className={className}
        duration={duration}
        delay={delay}
        startOnView={startOnView}
        strokeWidth={width}
        title={title}
      />
    );
  }

  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      dangerouslySetInnerHTML={{
        __html: title ? `<title>${escapeXml(title)}</title>${inner}` : inner,
      }}
    />
  );
}
