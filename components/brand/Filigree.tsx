import {
  FILIGREE_DETAIL_PATHS,
  FILIGREE_PATHS,
  FILIGREE_VIEWBOX,
} from "./paths";

/** Gold ornamental divider. Decorative only, so it is hidden from assistive
 *  technology. Gold never carries text — CLAUDE.md §3. */
export default function Filigree({ className }: { className?: string }) {
  return (
    <svg
      viewBox={FILIGREE_VIEWBOX}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <g>
        {FILIGREE_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g strokeWidth={0.85} strokeOpacity={0.75}>
        {FILIGREE_DETAIL_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
